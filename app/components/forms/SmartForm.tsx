"use client";

// Shared, spec-driven form renderer (app/lib/forms/definitions.ts). Accessible labels and errors,
// conditional fields, honeypot, client-side type/size checks, and a confirmation without any
// response-time promise.
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  definitionFor,
  isRequired,
  isShown,
  MAX_TOTAL_UPLOAD_BYTES,
  UPLOAD_ACCEPT,
  validate,
  type FieldSpec,
  type FileInfo,
  type FormId,
  type Values,
} from "@/app/lib/forms/definitions";
import { useFormAvailability } from "./FormAvailability";
import { site } from "@/app/data/site-public";

type Status = "idle" | "submitting" | "success" | "mock" | "ignored" | "inactive" | "error";

export interface SmartFormProps {
  formId: FormId;
  /** Careers only: published job titles to add to the position list. */
  positionTitles?: string[];
  /** Values applied after mount (query-string preselection or carried-over values). */
  prefill?: Values;
  /** Extra content rendered directly after the routing field (notes, hand-offs). */
  slot?: (values: Values) => ReactNode;
  /** Exposes current values to the wrapper. */
  onValuesChange?: (values: Values) => void;
  tone?: "plain" | "glass";
}

const fieldClass = (tone: SmartFormProps["tone"], invalid: boolean) =>
  `field-input ${tone === "glass" ? "bg-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]" : ""} ${
    invalid ? "border-red-600 focus:border-red-600" : ""
  }`;

const formatSize = (bytes: number) => (bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`);

const newKey = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

export default function SmartForm({ formId, positionTitles = [], prefill, slot, onValuesChange, tone = "plain" }: SmartFormProps) {
  const positionsKey = positionTitles.join("|");
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const definition = useMemo(() => definitionFor(formId, positionTitles), [formId, positionsKey]);
  const [values, setValues] = useState<Values>({});
  const [files, setFiles] = useState<Record<string, File[]>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const active = useFormAvailability();
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [intakeId, setIntakeId] = useState("");
  const [multiOpen, setMultiOpen] = useState(false);
  const startedAt = useRef(0);
  const submissionKey = useRef("");
  const summaryRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const idPrefix = `form-${formId}`;

  useEffect(() => {
    startedAt.current = Date.now();
    submissionKey.current = newKey();
    setMultiOpen(window.matchMedia("(min-width: 768px)").matches);
  }, []);

  useEffect(() => {
    if (prefill && Object.keys(prefill).length) setValues((current) => ({ ...current, ...prefill }));
  }, [prefill]);

  useEffect(() => {
    onValuesChange?.(values);
  }, [values, onValuesChange]);

  const set = (name: string, value: string | string[]) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  };

  const fileInfo: FileInfo[] = Object.entries(files).flatMap(([field, list]) =>
    list.map((file) => ({ field, name: file.name, size: file.size })),
  );
  const totalBytes = fileInfo.reduce((sum, file) => sum + file.size, 0);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const visibleFiles = fileInfo.filter((file) => {
      const field = definition.fields.find((f) => f.name === file.field);
      return field && isShown(field, values);
    });
    const found = validate(definition, values, visibleFiles);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus("error");
      setMessage("Please correct the highlighted fields.");
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    const body = new FormData();
    for (const field of definition.fields) {
      if (!isShown(field, values)) continue;
      if (field.type === "file") {
        for (const file of files[field.name] ?? []) body.append(field.name, file, file.name);
        continue;
      }
      const v = values[field.name];
      if (Array.isArray(v)) v.forEach((item) => body.append(field.name, item));
      else if (v) body.append(field.name, v);
    }
    body.append("website", String(new FormData(event.currentTarget).get("website") ?? ""));
    body.append("_startedAt", String(startedAt.current));
    body.append("_submissionKey", submissionKey.current);

    setStatus("submitting");
    setMessage("");
    try {
      const response = await fetch(`/api/forms/${formId}`, { method: "POST", body });
      const result = (await response.json().catch(() => ({}))) as {
        receipt?: "resend" | "mock" | "ignored";
        ok?: boolean;
        intakeId?: string;
        error?: string;
        code?: string;
        fieldErrors?: Record<string, string>;
      };
      if (response.ok && result.ok) {
        setIntakeId(result.intakeId ?? "");
        setStatus(result.receipt === "resend" ? "success" : result.receipt === "mock" ? "mock" : "ignored");
      } else if (result.code === "delivery-inactive") {
        setStatus("inactive");
      } else {
        setErrors(result.fieldErrors ?? {});
        setStatus("error");
        setMessage(result.error ?? "Your submission could not be sent. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Your submission could not be sent. Please check your connection and try again.");
    }
    requestAnimationFrame(() => resultRef.current?.focus());
  };

  if (status === "mock" || status === "ignored") {
    return <div ref={resultRef} tabIndex={-1} role="status">
      {status === "mock" ? `Test submission saved locally. Reference: ${intakeId}. No email was sent.` : "Submission could not be processed. Please contact us directly."}
    </div>;
  }

  if (status === "success") {
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className="border-l-4 border-[#64A70B] bg-[#f4f9ec] p-6 outline-none">
        <h3 className="text-lg font-semibold text-[#0f172a]">Thank you. Your submission was sent to our team.</h3>
        {intakeId ? (
          <p className="mt-2 text-sm text-slate-700">
            Your reference number is <strong>{intakeId}</strong>.
          </p>
        ) : null}
        <p className="mt-2 text-sm text-slate-700">
          Our team will review the information and contact you if anything else is needed. You can also reach us at{" "}
          <a href={`tel:${site.phone}`} className="font-semibold text-[#005EB8] underline underline-offset-2">{site.phone}</a>.
        </p>
      </div>
    );
  }

  const renderField = (field: FieldSpec) => {
    if (!isShown(field, values)) return null;
    const id = `${idPrefix}-${field.name}`;
    const error = errors[field.name];
    const required = isRequired(field, values);
    const describedBy = [field.help ? `${id}-help` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ") || undefined;
    const label = (
      <>
        {field.label}
        {required ? <span aria-hidden="true"> *</span> : <span className="font-normal text-slate-400"> (optional)</span>}
      </>
    );
    const help = field.help ? (
      <p id={`${id}-help`} className="mt-1.5 text-xs leading-5 text-slate-500">{field.help}</p>
    ) : null;
    const errorText = error ? (
      <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-red-700">{error}</p>
    ) : null;
    const wrapperClass = field.wide || field.type === "textarea" || field.type === "multiselect" || field.type === "file" ? "md:col-span-2" : "";
    const current = values[field.name];

    if (field.type === "multiselect") {
      const selected = Array.isArray(current) ? current : [];
      return (
        <div key={field.name} className={wrapperClass}>
          <details open={multiOpen} onToggle={(e) => setMultiOpen((e.target as HTMLDetailsElement).open)} className="border border-slate-200 bg-white/70">
            <summary className="flex cursor-pointer items-center justify-between px-4 py-3 text-sm font-medium text-slate-700">
              <span>
                {label}
                {selected.length ? <span className="ml-2 text-[#005EB8]">({selected.length} selected)</span> : null}
              </span>
              <span aria-hidden className="text-slate-400">▾</span>
            </summary>
            <fieldset aria-describedby={describedBy} className="grid gap-2 border-t border-slate-200 px-4 py-3 sm:grid-cols-2">
              <legend className="sr-only">{field.label}</legend>
              {field.options?.map((option) => {
                const checked = selected.includes(option.value);
                return (
                  <label key={option.value} className="flex items-start gap-2 text-sm text-slate-700">
                    <input
                      type="checkbox"
                      name={field.name}
                      value={option.value}
                      checked={checked}
                      onChange={() => set(field.name, checked ? selected.filter((v) => v !== option.value) : [...selected, option.value])}
                      className="mt-0.5 h-4 w-4 accent-[#005EB8]"
                    />
                    {option.label}
                  </label>
                );
              })}
            </fieldset>
          </details>
          {help}
          {errorText}
        </div>
      );
    }

    if (field.type === "file") {
      const list = files[field.name] ?? [];
      return (
        <div key={field.name} className={wrapperClass}>
          <label htmlFor={id} className="mb-2 block text-sm font-medium text-slate-600">{label}</label>
          <input
            id={id}
            type="file"
            name={field.name}
            multiple={field.multiple}
            accept={UPLOAD_ACCEPT}
            aria-invalid={Boolean(error)}
            aria-describedby={describedBy}
            onChange={(e) => {
              const picked = Array.from(e.target.files ?? []);
              setFiles((cur) => ({ ...cur, [field.name]: field.multiple ? [...(cur[field.name] ?? []), ...picked] : picked }));
              setErrors((cur) => {
                const next = { ...cur };
                delete next[field.name];
                return next;
              });
              e.target.value = "";
            }}
            className="block w-full text-sm text-slate-600 file:mr-4 file:border-0 file:bg-[#005EB8] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-[#004A91]"
          />
          {list.length ? (
            <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
              {list.map((file, index) => (
                <li key={`${file.name}-${index}`} className="flex items-center justify-between gap-3 border border-slate-200 bg-white px-3 py-2">
                  <span className="truncate">{file.name} <span className="text-slate-400">({formatSize(file.size)})</span></span>
                  <button
                    type="button"
                    onClick={() => setFiles((cur) => ({ ...cur, [field.name]: (cur[field.name] ?? []).filter((_, i) => i !== index) }))}
                    className="shrink-0 text-xs font-semibold text-[#005EB8] hover:underline"
                    aria-label={`Remove ${file.name}`}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
          {totalBytes > 0 ? (
            <p className={`mt-1.5 text-xs ${totalBytes > MAX_TOTAL_UPLOAD_BYTES ? "font-semibold text-red-700" : "text-slate-500"}`}>
              Total attached: {formatSize(totalBytes)} of 4 MB
            </p>
          ) : null}
          {help}
          {errorText}
        </div>
      );
    }

    const common = {
      id,
      name: field.name,
      required,
      autoComplete: field.autoComplete,
      placeholder: field.placeholder,
      "aria-invalid": Boolean(error),
      "aria-describedby": describedBy,
      className: fieldClass(tone, Boolean(error)),
    };
    const text = typeof current === "string" ? current : "";
    let control: ReactNode;
    if (field.type === "textarea") {
      control = <textarea {...common} rows={6} value={text} onChange={(e) => set(field.name, e.target.value)} className={`${common.className} resize-y`} />;
    } else if (field.type === "select") {
      const selectedOption = field.options?.find((o) => o.value === text);
      control = (
        <>
          <select {...common} value={text} onChange={(e) => set(field.name, e.target.value)}>
            <option value="">Select…</option>
            {field.options?.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
          {selectedOption?.note ? <p className="mt-2 border-l-2 border-[#64A70B] pl-3 text-sm leading-6 text-slate-600">{selectedOption.note}</p> : null}
        </>
      );
    } else {
      control = (
        <input
          {...common}
          type={field.type}
          inputMode={field.type === "tel" ? "tel" : field.type === "email" ? "email" : undefined}
          value={text}
          onChange={(e) => set(field.name, e.target.value)}
        />
      );
    }

    return (
      <div key={field.name} className={wrapperClass}>
        <label htmlFor={id} className="mb-2 block text-sm font-medium text-slate-600">{label}</label>
        {control}
        {help}
        {errorText}
        {slot && definition.routeField === field.name ? <div className="mt-3">{slot(values)}</div> : null}
      </div>
    );
  };

  const errorCount = Object.keys(errors).length;

  return (
    <form noValidate onSubmit={onSubmit} aria-describedby={`${idPrefix}-required-note`}>
      {!active || status === "inactive" ? (
        <div ref={resultRef} tabIndex={-1} role="status" className="mt-6 border-l-4 border-[#005EB8] bg-[#eef5fc] p-4 text-sm text-slate-700 outline-none">
          <p className="font-semibold text-[#0f172a]">Online submissions aren’t active yet.</p>
          <p className="mt-1">
            Please call{" "}
            <a href={`tel:${site.phone}`} className="font-semibold text-[#005EB8] underline underline-offset-2">{site.phone}</a> or email{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-[#005EB8] underline underline-offset-2">{site.email}</a>.
          </p>
        </div>
      ) : null}
      <p id={`${idPrefix}-required-note`} className="mb-5 text-xs text-slate-500">Fields marked * are required.</p>

      {status === "error" && message ? (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="mb-6 border-l-4 border-red-600 bg-red-50 p-4 text-sm text-red-800 outline-none">
          <p className="font-semibold">{message}</p>
          {errorCount > 0 ? (
            <ul className="mt-2 list-disc pl-5">
              {Object.entries(errors).map(([name, text]) => (
                <li key={name}>
                  <a href={`#${idPrefix}-${name}`} className="underline">{text}</a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}

      {/* Honeypot: hidden from people and assistive technology. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${idPrefix}-website`}>Website</label>
        <input id={`${idPrefix}-website`} type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div className="grid gap-5 md:grid-cols-2">{definition.fields.map(renderField)}</div>



      <div className="mt-6 flex flex-col gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-end">
        <button
          type="submit"
          disabled={!active || status === "inactive" || status === "submitting"}
          className="inline-flex items-center justify-center gap-3 bg-[#005EB8] px-8 py-4 font-semibold text-white transition-colors hover:bg-[#004A91] disabled:cursor-wait disabled:opacity-70"
        >
          {status === "submitting" ? "Sending…" : definition.submitLabel}
        </button>
      </div>
    </form>
  );
}
