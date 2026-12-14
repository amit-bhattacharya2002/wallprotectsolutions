"use client";

import Link from "next/link";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import SearchResultsList from "@/app/components/SearchResultsList";
import { popularDocs, searchDocs } from "@/app/lib/search/engine";
import { searchRotationSeed, useSearchIndex } from "@/app/lib/search/useSearchIndex";

const suggestedSearches = ["Acrovyn", "Altro Whiterock", "FRP panels", "Crash rails", "Toilet partitions", "PVC liner"];

interface SearchPageClientProps {
  initialQuery: string;
}

export default function SearchPageClient({ initialQuery }: SearchPageClientProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const deferredQuery = useDeferredValue(query);
  const trimmedQuery = deferredQuery.trim();

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    const nextHref = trimmedQuery ? `/search?q=${encodeURIComponent(trimmedQuery)}` : "/search";
    router.replace(nextHref, { scroll: false });
  }, [trimmedQuery, router]);

  const { index, error } = useSearchIndex();
  const results = useMemo(() => {
    if (!index) return [];
    return trimmedQuery ? searchDocs(index, trimmedQuery) : popularDocs(index, searchRotationSeed);
  }, [index, trimmedQuery]);

  return (
    <main>
      <section className="brand-blue-surface relative overflow-hidden pt-6 pb-8 md:pt-8 md:pb-10">
        <div className="relative">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.03]"
            style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "40px 40px" }}
          />
          <div className="pointer-events-none absolute top-0 right-0 h-[220px] w-[220px] rounded-full bg-[#005EB8]/10 blur-[100px]" />

          <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-4xl">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#64A70B]">Search</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white md:text-4xl lg:text-5xl">
              Find the products, expertise and information you need.
            </h1>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-white/74 md:text-lg">
              Search our architectural products, manufacturers, services, completed projects and technical resources.
            </p>
          </div>

          <div className="mt-6 max-w-4xl rounded-[1.75rem] border border-white/10 bg-white/6 p-2.5 backdrop-blur-sm sm:p-3">
            <div className="flex flex-col gap-3 rounded-[1.25rem] bg-white p-3 shadow-[0_24px_80px_-48px_rgba(2,6,23,0.7)] sm:flex-row sm:items-center sm:p-4">
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <svg className="h-5 w-5 shrink-0 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="m21 21-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0Z" />
                </svg>
                <input
                  type="text"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search products, manufacturers, services, projects or resources"
                  aria-label="Search products, manufacturers, services, projects or resources"
                  className="w-full bg-transparent text-base text-[#0f172a] placeholder:text-slate-400 focus:outline-none sm:text-lg"
                />
              </div>
            </div>
          </div>

          <div className="mt-4 flex max-w-4xl flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-white/60">Try</span>
            {suggestedSearches.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="rounded-full border border-white/16 bg-white/6 px-3 py-1.5 text-xs font-semibold text-white/85 transition-colors hover:border-[#9BCB4A]/60 hover:text-white"
              >
                {term}
              </button>
            ))}
          </div>
          </div>
        </div>
      </section>

      <section className="section-shell bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 border-b border-slate-200 pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                {trimmedQuery ? "Search results" : "Start here"}
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0f172a] md:text-4xl">
                {trimmedQuery ? `Results for "${trimmedQuery}"` : "Popular Products & Services"}
              </h2>
            </div>
            {index && trimmedQuery ? (
              <p className="text-sm text-slate-500" role="status">
                {results.length} {results.length === 1 ? "result" : "results"}
              </p>
            ) : null}
          </div>

          {!index ? (
            <p className="text-slate-600" role="status">
              {error ? (
                <>
                  Search is unavailable right now. Please <Link href="/contact" className="font-semibold text-[#005EB8] hover:text-[#64A70B]">contact our team</Link> and we will point you to the right information.
                </>
              ) : (
                "Loading search…"
              )}
            </p>
          ) : results.length > 0 ? (
            <SearchResultsList key={trimmedQuery} results={results} showCounts={Boolean(trimmedQuery)} perGroupLimit={trimmedQuery ? 6 : 0} />
          ) : (
            <div className="surface-card mx-auto max-w-3xl p-10 text-center">
              <h3 className="text-2xl font-semibold tracking-tight text-[#0f172a]">
                No results for &ldquo;{trimmedQuery}&rdquo;
              </h3>
              <p className="mt-4 text-slate-600 leading-relaxed">
                Try a product, manufacturer, project or city name, or contact our team and we will help you find what you need.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center justify-center rounded-full bg-[#005EB8] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2B7DCE]"
              >
                Contact Us
              </Link>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
