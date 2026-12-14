"use client";

// Quote request form — quote.md §3. Accepts values carried over from the Contact form.
import { useEffect, useState } from "react";
import SmartForm from "./SmartForm";
import type { Values } from "@/app/lib/forms/definitions";

export const QUOTE_PREFILL_KEY = "frp-quote-prefill";

export default function QuoteForm() {
  const [prefill, setPrefill] = useState<Values | undefined>();

  useEffect(() => {
    const stored = sessionStorage.getItem(QUOTE_PREFILL_KEY);
    if (!stored) return;
    sessionStorage.removeItem(QUOTE_PREFILL_KEY);
    try {
      const parsed = JSON.parse(stored) as Record<string, unknown>;
      const values: Values = {};
      for (const [key, value] of Object.entries(parsed)) if (typeof value === "string" && value) values[key] = value;
      requestAnimationFrame(() => setPrefill(values));
    } catch {
      // Ignore malformed data.
    }
  }, []);

  return <SmartForm formId="quote" prefill={prefill} />;
}
