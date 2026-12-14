import { pageMetadata } from "@/app/lib/metadata";
import type { Metadata } from "next";
import { faqCategories } from "@/app/data/faq";

export const metadata: Metadata = pageMetadata("/faq", {
  title: "Frequently Asked Questions",
  description:
    "Practical answers about wall protection products, project planning, installation, maintenance, repairs and replacement materials across British Columbia.",
});

// FAQPage structured data — eligible for FAQ rich results in Google.
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqCategories.flatMap((category) =>
    category.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  ),
};

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {children}
    </>
  );
}
