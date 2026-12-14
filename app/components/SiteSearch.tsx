"use client";

import Link from "next/link";
import { useDeferredValue, useEffect, useEffectEvent, useId, useMemo, useRef, useState } from "react";
import { popularDocs, searchIndex } from "@/app/lib/search/engine";
import { searchRotationSeed, useSearchIndex } from "@/app/lib/search/useSearchIndex";
import SearchResultsList from "./SearchResultsList";

interface SiteSearchProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SiteSearch({ isOpen, onClose }: SiteSearchProps) {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const trimmedQuery = deferredQuery.trim();
  const { index, error } = useSearchIndex(isOpen);
  const hits = useMemo(() => (index && trimmedQuery ? searchIndex(index, trimmedQuery) : []), [index, trimmedQuery]);
  const results = useMemo(() => {
    if (!index) return [];
    return trimmedQuery ? hits.slice(0, 10).map((hit) => hit.doc) : popularDocs(index, searchRotationSeed);
  }, [hits, index, trimmedQuery]);
  const titleId = useId();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  function handleClose() {
    setQuery("");
    onClose();
  }

  const onEscape = useEffectEvent(handleClose);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    previouslyFocused.current = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = originalOverflow;
      previouslyFocused.current?.focus?.();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onEscape();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) {
        return;
      }

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[70]" role="presentation">
      <button
        type="button"
        className="absolute inset-0 bg-[#004A91]/70 backdrop-blur-sm"
        onClick={handleClose}
        aria-label="Close search"
        tabIndex={-1}
      />
      <div className="relative flex min-h-full items-start justify-center px-4 py-4 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="flex max-h-[calc(100dvh-2rem)] w-full max-w-4xl flex-col overflow-hidden rounded-[1.75rem] border border-white/10 shadow-[0_40px_120px_-48px_rgba(2,6,23,0.95)] sm:max-h-[calc(100dvh-4rem)]"
        >
          <div className="brand-blue-surface shrink-0 border-b border-white/10 px-5 py-5 sm:px-7 sm:py-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#64A70B]">
                  Search
                </p>
                <h2 id={titleId} className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-3xl">
                  Find the products, expertise and information you need.
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/68 sm:text-[0.95rem]">
                  Search our architectural products, manufacturers, services, completed projects and technical resources.
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Close search"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="mt-5 rounded-[1.35rem] border border-white/10 bg-white/6 p-2">
              <div className="flex flex-col gap-3 rounded-[1.1rem] bg-white px-4 py-3 shadow-[0_16px_44px_-32px_rgba(15,23,42,0.6)] sm:flex-row sm:items-center">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                <svg className="h-5 w-5 shrink-0 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="m21 21-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0Z" />
                </svg>
                <label htmlFor="site-search-input" className="sr-only">
                  Search the site
                </label>
                <input
                  id="site-search-input"
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search products, manufacturers, services, projects or resources"
                  className="w-full bg-transparent text-base text-[#0f172a] placeholder:text-slate-400 focus:outline-none sm:text-lg"
                />
                </div>
                <Link
                  href={trimmedQuery ? `/search?q=${encodeURIComponent(trimmedQuery)}` : "/search"}
                  onClick={handleClose}
                  className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#005EB8] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2B7DCE] sm:px-5"
                >
                  Full results
                </Link>
              </div>
            </div>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto bg-[#f8fafc] px-5 py-5 sm:px-7 sm:py-6">
            {!index ? (
              <p className="text-sm text-slate-600" role="status">
                {error ? (
                  <>
                    Search is unavailable right now.{" "}
                    <Link href="/contact" onClick={handleClose} className="font-semibold text-[#005EB8] hover:text-[#64A70B]">
                      Contact our team
                    </Link>
                    .
                  </>
                ) : (
                  "Loading search…"
                )}
              </p>
            ) : results.length > 0 ? (
              <>
                <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500" role="status">
                  {trimmedQuery
                    ? `${hits.length} ${hits.length === 1 ? "result" : "results"}${hits.length > results.length ? ` · showing top ${results.length}` : ""}`
                    : "Popular Products & Services"}
                </p>
                <SearchResultsList results={results} compact onResultClick={handleClose} />
              </>
            ) : (
              <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center" role="status">
                <p className="text-lg font-semibold tracking-tight text-[#0f172a]">
                  No results for &ldquo;{trimmedQuery}&rdquo;
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Try a product, manufacturer, project or city name, or contact our team for help.
                </p>
                <Link
                  href="/contact"
                  onClick={handleClose}
                  className="mt-5 inline-flex items-center justify-center rounded-full bg-[#005EB8] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2B7DCE]"
                >
                  Contact Us
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
