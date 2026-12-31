import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import { faqCategories, legacyFaqHashes, replacementSupportHref } from "@/app/data/faq";
import FaqContent from "./FaqContent";

export default function FAQPage() {
  return <>
    <Header />
    <FaqContent faqCategories={faqCategories} legacyFaqHashes={legacyFaqHashes} replacementSupportHref={replacementSupportHref} />
    <Footer />
  </>;
}
