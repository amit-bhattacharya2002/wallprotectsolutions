// Shared intake endpoint for all site forms: POST /api/forms/{inquiry|contact|quote|careers} (multipart).
import { NextResponse } from "next/server";
import { definitionFor, routeFor, validate, type FileInfo, type FormId, type Values } from "@/app/lib/forms/definitions";
import { buildMessage, deliver, deliveryMode, newIntakeId, previousIntake, rateLimited, rememberIntake, type Attachment } from "@/app/lib/forms/server";
import { jobs } from "@/app/data/jobs";

export const runtime = "nodejs";

const FORM_IDS: FormId[] = ["inquiry", "contact", "quote", "careers"];
const MIN_FILL_MS = 3000;

export async function POST(request: Request, { params }: { params: Promise<{ form: string }> }) {
  const { form } = await params;
  if (!FORM_IDS.includes(form as FormId)) {
    return NextResponse.json({ error: "Unknown form." }, { status: 404 });
  }
  const mode = deliveryMode();
  const definition = definitionFor(form as FormId, jobs.map((job) => job.title));

  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > 4.4 * 1024 * 1024) {
    return NextResponse.json(
      { error: "Attachments are larger than 4 MB in total. Please remove some files or paste a download link." },
      { status: 413 },
    );
  }

  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return NextResponse.json({ error: "The form could not be read. Please try again." }, { status: 400 });
  }

  // Spam protection: honeypot + minimum fill time. Bots get a generic success and nothing is delivered.
  const startedAt = Number(data.get("_startedAt") ?? 0);
  if (String(data.get("website") ?? "") !== "" || !startedAt || Date.now() - startedAt < MIN_FILL_MS) {
    return NextResponse.json({ ok: true, receipt: "ignored" });
  }

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "local";
  const key = String(data.get("_submissionKey") ?? "").slice(0, 64);
  const submissionKey = key ? `${mode}:${form}:${key}` : "";

  const repeat = previousIntake(submissionKey);
  if (repeat) return NextResponse.json({ ok: true, intakeId: repeat, receipt: mode, repeat: true });

  if (rateLimited(`${form}:${ip}`)) {
    return NextResponse.json(
      { error: "Too many submissions from this connection. Please wait a few minutes or contact us by phone." },
      { status: 429 },
    );
  }

  const values: Values = {};
  const files: Attachment[] = [];
  for (const field of definition.fields) {
    if (field.type === "file") {
      for (const entry of data.getAll(field.name)) {
        if (typeof entry === "string" || entry.size === 0) continue;
        files.push({
          field: field.name,
          name: entry.name.slice(0, 200),
          size: entry.size,
          type: entry.type,
          content: Buffer.from(await entry.arrayBuffer()),
        });
      }
    } else if (field.type === "multiselect") {
      values[field.name] = data.getAll(field.name).map(String).filter(Boolean);
    } else {
      values[field.name] = String(data.get(field.name) ?? "").trim();
    }
  }

  const fileInfo: FileInfo[] = files.map(({ field, name, size }) => ({ field, name, size }));
  const errors = validate(definition, values, fileInfo);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: "Please correct the highlighted fields.", fieldErrors: errors }, { status: 422 });
  }

  const intakeId = newIntakeId();
  const message = buildMessage(definition, values, files, intakeId, routeFor(definition, values));

  try {
    const result = await deliver(message, files, String(values.email ?? ""));
    if (!result.delivered) {
      return NextResponse.json(
        { error: "Online submissions are not active yet.", code: "delivery-inactive" },
        { status: 503 },
      );
    }
  } catch {
    return NextResponse.json(
      { error: "Your submission could not be sent. Please try again or contact us by phone or email.", code: "delivery-failed" },
      { status: 502 },
    );
  }

  rememberIntake(submissionKey, intakeId);
  return NextResponse.json({ ok: true, intakeId, receipt: mode });
}
