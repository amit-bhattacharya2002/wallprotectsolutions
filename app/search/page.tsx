import { pageMetadata } from "@/app/lib/metadata";
import type { Metadata } from "next";
import { Footer, Header } from "@/app/components";
import SearchPageClient from "./SearchPageClient";

export const metadata: Metadata = pageMetadata("/search", {
  title: "Search",
  description: "Search our architectural products, manufacturers, services, completed projects and technical resources.",
  robots: { index: false, follow: true },
});

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  const initialQuery = typeof params.q === "string" ? params.q : "";

  return (
    <>
      <Header />
      <SearchPageClient initialQuery={initialQuery} />
      <Footer />
    </>
  );
}
