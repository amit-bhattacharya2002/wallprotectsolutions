import { pageMetadata } from "@/app/lib/metadata";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata("/quote", {
  title: "Get a Quote",
  description:
    "Submit your project information, drawings and specifications to our estimating team for quotations on architectural wall protection, hygienic wall cladding and architectural specialty products across British Columbia and beyond.",
});

export default function QuoteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
