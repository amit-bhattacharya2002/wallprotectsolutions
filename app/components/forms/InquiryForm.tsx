"use client";

// Homepage and Services inquiry form — homepage.md §17, services.md §7.
import SmartForm from "./SmartForm";

export default function InquiryForm({ tone = "plain" }: { tone?: "plain" | "glass" }) {
  return <SmartForm formId="inquiry" tone={tone} />;
}
