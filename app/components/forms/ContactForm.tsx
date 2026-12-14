"use client";

// Contact form — contact.md §2. Preselects ?inquiry=<type>; a project quotation can continue on
// /quote with the entered values carried over (sessionStorage, same tab only).
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import SmartForm from "./SmartForm";
import { contactInquiryOptions, type Values } from "@/app/lib/forms/definitions";
import { QUOTE_PREFILL_KEY } from "./QuoteForm";

export default function ContactForm() {
  const router = useRouter();
  const [prefill, setPrefill] = useState<Values | undefined>();
  const latest = useRef<Values>({});
  const onValuesChange = useCallback((values: Values) => {
    latest.current = values;
  }, []);

  useEffect(() => {
    const inquiry = new URLSearchParams(window.location.search).get("inquiry");
    if (!inquiry || !contactInquiryOptions.some((option) => option.value === inquiry)) return;
    // Deferred: reading the URL is an external sync, not render state.
    const frame = requestAnimationFrame(() => setPrefill({ inquiryType: inquiry }));
    return () => cancelAnimationFrame(frame);
  }, []);

  const continueToQuote = () => {
    const v = latest.current;
    const text = (name: string) => (typeof v[name] === "string" ? (v[name] as string) : "");
    sessionStorage.setItem(
      QUOTE_PREFILL_KEY,
      JSON.stringify({
        fullName: text("fullName"),
        company: text("organization"),
        email: text("email"),
        phone: text("phone"),
        postalCode: text("postalCode"),
        projectName: text("projectNameLocation"),
        description: text("message"),
      }),
    );
    router.push("/quote?from=contact#quote-form");
  };

  return (
    <SmartForm
      formId="contact"
      prefill={prefill}
      onValuesChange={onValuesChange}
      slot={(values) =>
        values.inquiryType === "project-quotation" ? (
          <div className="border border-[#005EB8]/30 bg-[#eef5fc] p-4 text-sm text-slate-700">
            <p>Our quote form accepts drawings, tender closing dates and product lists for estimating.</p>
            <button type="button" onClick={continueToQuote} className="mt-3 inline-flex bg-[#005EB8] px-4 py-2 text-sm font-semibold text-white hover:bg-[#004A91]">
              Continue on the Quote Form
            </button>
            <p className="mt-2 text-xs text-slate-500">The details you have entered will be carried over.</p>
          </div>
        ) : null
      }
    />
  );
}
