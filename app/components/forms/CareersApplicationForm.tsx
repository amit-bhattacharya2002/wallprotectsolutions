"use client";

// Careers application / expression of interest — careers.md §4. Routed to FORM_TO_CAREERS only.
import SmartForm from "./SmartForm";

export default function CareersApplicationForm({ positions = [] }: { positions?: string[] }) {
  return <SmartForm formId="careers" positionTitles={positions} />;
}
