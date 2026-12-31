// Server-side only. Mock stores an intake locally; Resend sends it to the routed mailbox.
import { Resend } from "resend";
import { createHash, randomBytes } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import type { FormDefinition, RouteKey, Values } from "./definitions";

export type DeliveryMode = "off" | "mock" | "resend";

export function deliveryMode(): DeliveryMode {
  const mode = process.env.FORM_DELIVERY;
  return mode === "mock" || mode === "resend" ? mode : "off";
}

const envKeyFor = (route: RouteKey) => `FORM_TO_${route.toUpperCase()}`;

/** Resolve the recipient for a group from env. Returns the env key used and the address (if set). */
export function resolveRecipient(route: RouteKey): { envKey: string; address?: string } {
  const specific = process.env[envKeyFor(route)]?.trim();
  if (specific) return { envKey: envKeyFor(route), address: specific };
  const fallback = process.env.FORM_TO_DEFAULT?.trim();
  return { envKey: "FORM_TO_DEFAULT", address: fallback || undefined };
}

// --- Intake IDs --------------------------------------------------------------------------------

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function newIntakeId(now = new Date()) {
  const date = now.toISOString().slice(0, 10).replace(/-/g, "");
  const bytes = randomBytes(6);
  const suffix = Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join("");
  return `FRP-${date}-${suffix}`;
}

// --- Rate limit and retry de-duplication (best effort; per server instance) --------------------

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();
const recentKeys = new Map<string, { intakeId: string; at: number }>();

export function rateLimited(key: string, now = Date.now()) {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}

/** Same submission key within the window → same intake ID, no second delivery. */
export function previousIntake(submissionKey: string, now = Date.now()) {
  for (const [key, entry] of recentKeys) if (now - entry.at > WINDOW_MS) recentKeys.delete(key);
  return submissionKey ? recentKeys.get(submissionKey)?.intakeId : undefined;
}

export function rememberIntake(submissionKey: string, intakeId: string, now = Date.now()) {
  if (submissionKey) recentKeys.set(submissionKey, { intakeId, at: now });
}

// --- Message -----------------------------------------------------------------------------------

export interface Attachment {
  field: string;
  name: string;
  size: number;
  type: string;
  content: Buffer;
}

export interface IntakeMessage {
  intakeId: string;
  form: FormDefinition["id"];
  route: RouteKey;
  recipientEnvKey: string;
  recipientConfigured: boolean;
  subject: string;
  text: string;
  payload: Record<string, unknown>;
  attachments: { field: string; name: string; size: number; type: string; sha256: string }[];
}

const labelOf = (definition: FormDefinition, name: string, value: string) =>
  definition.fields.find((f) => f.name === name)?.options?.find((o) => o.value === value)?.label ?? value;

function readable(definition: FormDefinition, values: Values) {
  const out: Record<string, string> = {};
  for (const field of definition.fields) {
    if (field.type === "file") continue;
    const raw = values[field.name];
    if (raw === undefined || raw === "" || (Array.isArray(raw) && raw.length === 0)) continue;
    out[field.label] = Array.isArray(raw)
      ? raw.map((v) => labelOf(definition, field.name, v)).join("; ")
      : labelOf(definition, field.name, raw);
  }
  return out;
}

/** Structured record for a future bid-board integration (quote.md §4). Not sent anywhere yet. */
function bidBoardRecord(values: Values, intakeId: string, submittedAt: string, definition: FormDefinition) {
  const s = (name: string) => (typeof values[name] === "string" ? (values[name] as string) : "");
  const list = (name: string) => (Array.isArray(values[name]) ? (values[name] as string[]) : s(name) ? [s(name)] : []);
  return {
    intakeId,
    requestType: s("requestType"),
    projectName: s("projectName"),
    projectLocation: [s("streetAddress"), s("city"), labelOf(definition, "province", s("province")), s("postalCode")]
      .filter(Boolean)
      .join(", "),
    company: s("company"),
    contactName: s("fullName"),
    email: s("email"),
    phone: s("phone"),
    bidClosing: s("tenderClosingDate")
      ? { date: s("tenderClosingDate"), time: s("tenderClosingTime") || null, timeZone: labelOf(definition, "tenderTimeZone", s("tenderTimeZone")) || null }
      : null,
    productCategories: list("products").map((v) => labelOf(definition, "products", v)),
    industry: s("industry") ? labelOf(definition, "industry", s("industry")) : null,
    scope: s("description"),
    documentLinks: s("downloadLink") ? [s("downloadLink")] : [],
    submittedAt,
    leadSource: "Website",
  };
}

export function buildMessage(
  definition: FormDefinition,
  values: Values,
  files: Attachment[],
  intakeId: string,
  route: RouteKey,
): IntakeMessage {
  const submittedAt = new Date().toISOString();
  const recipient = resolveRecipient(route);
  const fields = readable(definition, values);
  const routeLabel = definition.routeField ? labelOf(definition, definition.routeField, String(values[definition.routeField] ?? "")) : "";
  const subject = `[Website ${definition.id}] ${routeLabel || definition.id} — ${String(values.fullName ?? "").slice(0, 80)} (${intakeId})`;
  const attachments = files.map((file) => ({
    field: file.field,
    name: file.name,
    size: file.size,
    type: file.type,
    sha256: createHash("sha256").update(file.content).digest("hex"),
  }));
  const payload: Record<string, unknown> = {
    intakeId,
    form: definition.id,
    route,
    submittedAt,
    leadSource: "Website",
    fields: values,
    attachments: attachments.map(({ field, name, size, type }) => ({ field, name, size, type })),
    ...(definition.id === "quote" ? { bidBoard: bidBoardRecord(values, intakeId, submittedAt, definition) } : {}),
  };
  const text = [
    `Intake ID: ${intakeId}`,
    `Form: ${definition.id}`,
    `Submitted: ${submittedAt}`,
    "",
    ...Object.entries(fields).map(([label, v]) => `${label}: ${v}`),
    "",
    attachments.length ? `Attachments: ${attachments.map((a) => `${a.name} (${Math.round(a.size / 1024)} KB)`).join(", ")}` : "Attachments: none",
    "",

  ].join("\n");

  return {
    intakeId,
    form: definition.id,
    route,
    recipientEnvKey: recipient.envKey,
    recipientConfigured: Boolean(recipient.address),
    subject,
    text,
    payload,
    attachments,
  };
}

export async function deliver(message: IntakeMessage, files: Attachment[], replyTo: string): Promise<{ delivered: boolean; mode: DeliveryMode }> {
  const mode = deliveryMode();
  if (mode === "off") return { delivered: false, mode };

  if (mode === "resend") {
    const to = resolveRecipient(message.route).address;
    const from = process.env.FORM_FROM?.trim();
    const apiKey = process.env.RESEND_API_KEY?.trim();
    if (!to || !from || !apiKey) throw new Error("Incomplete form delivery configuration");
    const escaped = message.text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
    const { data, error } = await new Resend(apiKey).emails.send({
      from, to, replyTo, subject: message.subject, text: message.text,
      html: `<pre style="font-family: sans-serif; white-space: pre-wrap">${escaped}</pre>`,
      attachments: files.map(file => ({ filename: file.name, content: file.content, contentType: file.type })),
    });
    if (error || !data?.id) throw new Error("Form email was not accepted");
    return { delivered: true, mode };
  }

  const dir = process.env.FORM_MOCK_DIR || path.join(tmpdir(), "frp-form-mock");
  await mkdir(dir, { recursive: true });
  // The recipient address itself is not written, only which env key would be used.
  await writeFile(path.join(dir, `${message.intakeId}.json`), JSON.stringify(message, null, 2), "utf8");
  return { delivered: true, mode };
}
