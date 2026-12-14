"use client";

import Link from "next/link";
import { useState } from "react";
import { groupDocs } from "@/app/lib/search/engine";
import { searchTypeBadges, type SearchDoc, type SearchType } from "@/app/lib/search/types";

interface SearchResultsListProps {
  results: SearchDoc[];
  compact?: boolean;
  /** Show the number of matches beside each group heading. */
  showCounts?: boolean;
  /** Items shown per group before a "Show all" button (0 = no limit). */
  perGroupLimit?: number;
  onResultClick?: () => void;
}

const badgeStyles: Record<SearchType, string> = {
  product: "bg-[#005EB8]/10 text-[#005EB8]",
  service: "bg-[#64A70B]/10 text-[#3f6b06]",
  manufacturer: "bg-slate-100 text-slate-700",
  project: "bg-amber-50 text-amber-700",
  resource: "bg-sky-50 text-sky-800",
  faq: "bg-slate-100 text-slate-700",
  area: "bg-slate-100 text-slate-600",
  page: "bg-slate-100 text-slate-600",
};

export default function SearchResultsList({
  results,
  compact = false,
  showCounts = false,
  perGroupLimit = 0,
  onResultClick,
}: SearchResultsListProps) {
  const [expanded, setExpanded] = useState<Set<SearchType>>(new Set());
  const groupedResults = groupDocs(results);

  return (
    <div className={compact ? "space-y-5 pb-4" : "space-y-10"}>
      {groupedResults.map((section) => {
        const limited = perGroupLimit > 0 && !expanded.has(section.type) && section.items.length > perGroupLimit;
        const items = limited ? section.items.slice(0, perGroupLimit) : section.items;
        const headingId = `search-group-${section.type}${compact ? "-compact" : ""}`;

        return (
          <section key={section.type} aria-labelledby={headingId} className={compact ? "space-y-2.5" : "space-y-3"}>
            <div className="flex items-center gap-3">
              <div className="h-px w-8 bg-[#005EB8]" />
              <h3 id={headingId} className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                {section.label}
                {showCounts ? <span className="ml-2 font-medium text-slate-400">({section.items.length})</span> : null}
              </h3>
            </div>
            <div className={compact ? "space-y-2.5" : "grid gap-3 md:grid-cols-2"}>
              {items.map((result) => (
                <Link
                  key={`${result.type}-${result.url}`}
                  href={result.url}
                  onClick={onResultClick}
                  className={`group block w-full rounded-2xl border border-slate-200/80 bg-white transition-all hover:border-[#64A70B]/30 hover:shadow-[0_18px_42px_-28px_rgba(15,23,42,0.34)] ${
                    compact ? "p-3.5 sm:p-4" : "p-5"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-medium ${badgeStyles[result.type]}`}>
                        {searchTypeBadges[result.type]}
                      </span>
                      <p className={`mt-3 font-semibold tracking-tight text-slate-700 group-hover:text-[#64A70B] ${
                        compact ? "text-[0.95rem] sm:text-base" : "text-lg"
                      }`}>
                        {result.title}
                      </p>
                      <p className={`mt-2 text-slate-600 leading-relaxed ${
                        compact ? "text-[0.9rem]" : "text-[0.95rem]"
                      }`}>
                        {result.summary}
                      </p>
                    </div>
                    <svg
                      className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-[#64A70B]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </Link>
              ))}
            </div>
            {limited ? (
              <button
                type="button"
                onClick={() => setExpanded((prev) => new Set(prev).add(section.type))}
                className="text-sm font-semibold text-[#005EB8] transition-colors hover:text-[#64A70B]"
              >
                Show all {section.items.length} in {section.label}
              </button>
            ) : null}
          </section>
        );
      })}
    </div>
  );
}
