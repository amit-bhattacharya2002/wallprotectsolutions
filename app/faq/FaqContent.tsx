"use client";

// Copy and structure: reviews/faq.md (Dec 9, 2026).
import PreviewBadge from "@/app/components/PreviewBadge";

import PageHero from "@/app/components/PageHero";
import SitePhoto from "@/app/components/SitePhoto";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { FAQCategory } from "@/app/data/faq";
import { sitePhotos } from "@/app/data/site-photos";

const intro =
  "Find practical answers about wall protection products, project planning, installation, maintenance, repairs and replacement materials. Whether you are planning a new project or maintaining an existing facility, we can help.";

function normalize(value: string) {
  return value.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "");
}

export default function FaqContent({ faqCategories, legacyFaqHashes, replacementSupportHref }: { faqCategories: FAQCategory[]; legacyFaqHashes: Record<string, string>; replacementSupportHref: string }) {
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());
  const [query, setQuery] = useState("");

  // Deep links: /faq#<question-id> opens and scrolls to the question; /faq#<category> scrolls to the section.
  useEffect(() => {
    const applyHash = () => {
      const raw = decodeURIComponent(window.location.hash.replace("#", ""));
      if (!raw) return;
      const hash = legacyFaqHashes[raw] ?? raw;
      const isQuestion = faqCategories.some((category) => category.items.some((item) => item.id === hash));
      if (isQuestion) {
        setQuery("");
        setOpenItems((current) => new Set(current).add(hash));
      }
      requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView({ block: "start" }));
    };

    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, [faqCategories, legacyFaqHashes]);

  const filteredCategories = useMemo(() => {
    const terms = normalize(query).split(/\s+/).filter(Boolean);
    if (terms.length === 0) return faqCategories;
    return faqCategories
      .map((category) => ({
        ...category,
        items: category.items.filter((item) => {
          const haystack = normalize(`${item.question} ${item.answer} ${category.title}`);
          return terms.every((term) => haystack.includes(term));
        }),
      }))
      .filter((category) => category.items.length > 0);
  }, [faqCategories, query]);

  const resultCount = filteredCategories.reduce((total, category) => total + category.items.length, 0);

  const toggle = (id: string) => {
    setOpenItems((current) => {
      const next = new Set(current);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
        window.history.replaceState(null, "", `/faq#${id}`);
      }
      return next;
    });
  };

  const goToCategory = (slug: string) => {
    setQuery("");
    window.history.replaceState(null, "", `/faq#${slug}`);
    requestAnimationFrame(() => document.getElementById(slug)?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  return (
    <>
      <main>
        <PageHero
          visual="editorial"
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          subtitle={intro}
          quickLinksTitle="Categories"
          quickLinks={faqCategories.map((category) => ({ label: category.title, href: `/faq#${category.slug}` }))}
        />

        <section className="bg-white py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid items-start gap-10 lg:grid-cols-[300px_1fr] lg:gap-14">
              <aside className="lg:sticky lg:top-28">
                <SitePhoto
                  photo={sitePhotos.pages.faq}
                  overlay="gradient"
                  className="mb-5 shadow-[0_22px_60px_-36px_rgba(15,23,42,0.28)]"
                />
                <div className="border-l-2 border-[#64A70B] bg-[#f8fafc] px-5 py-4">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#64A70B]">
                    Existing installations
                  </p>
                  <p className="text-sm leading-relaxed text-gray-600">
                    Need replacement materials or help with damaged wall protection? Send photos, measurements and any known product details.
                  </p>
                  <Link href={replacementSupportHref} className="mt-4 inline-flex items-center justify-center bg-[#005EB8] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#004A91]">
                    Request Material or Repair Support
                  </Link>
                </div>
              </aside>

              <div className="max-w-3xl">
                <div className="mb-8 border-b border-gray-200 pb-5">
                  <label htmlFor="faq-search" className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">
                    Search questions
                  </label>
                  <input
                    id="faq-search"
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search by product, room type or topic"
                    className="w-full border border-slate-300 px-4 py-3 text-sm text-[#0f172a] outline-none focus:border-[#005EB8]"
                  />
                  <p className="mt-2 text-xs text-gray-500" aria-live="polite">
                    {query ? `${resultCount} matching ${resultCount === 1 ? "question" : "questions"}` : " "}
                  </p>

                  <p className="mb-3 mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">Categories</p>
                  <div className="flex flex-wrap gap-2">
                    {faqCategories.map((category) => (
                      <button
                        key={category.slug}
                        type="button"
                        onClick={() => goToCategory(category.slug)}
                        className="border border-slate-200 px-3 py-1.5 text-sm font-medium text-gray-700 transition-colors hover:border-[#005EB8] hover:text-[#005EB8]"
                      >
                        {category.title}
                      </button>
                    ))}
                  </div>
                </div>

                {resultCount === 0 ? (
                  <p className="text-gray-600">
                    No questions match your search.{" "}
                    <Link href="/contact" className="font-semibold text-[#005EB8] underline underline-offset-2">
                      Contact us
                    </Link>{" "}
                    and we will help.
                  </p>
                ) : null}

                <div className="space-y-10">
                  {filteredCategories.map((category) => (
                    <div key={category.slug} id={category.slug} className="scroll-mt-32">
                      <h2 className="mb-4 text-xl font-semibold text-[#0f172a]">{category.title}</h2>
                      <div className="divide-y divide-gray-200 border-y border-gray-200">
                        {category.items.map((item) => {
                          const isOpen = openItems.has(item.id) || query.trim().length > 0;
                          const panelId = `${item.id}-panel`;
                          const buttonId = `${item.id}-button`;
                          return (
                            <div key={item.id} id={item.id} className="scroll-mt-32">
                              <h3>
                                <button
                                  id={buttonId}
                                  type="button"
                                  aria-expanded={isOpen}
                                  aria-controls={panelId}
                                  onClick={() => toggle(item.id)}
                                  className="flex w-full items-center justify-between px-0 py-5 text-left transition-colors hover:text-[#64A70B]"
                                >
                                  <span className="pr-4 font-medium text-[#0f172a]">{item.question} {item.confirmed === false && <PreviewBadge />}</span>
                                  <svg
                                    className={`h-5 w-5 flex-shrink-0 text-gray-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                  >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                  </svg>
                                </button>
                              </h3>
                              <div
                                id={panelId}
                                role="region"
                                aria-labelledby={buttonId}
                                hidden={!isOpen}
                                className="pb-6 pr-6"
                              >
                                <p className="font-normal leading-relaxed text-gray-600">{item.answer}</p>
                                {item.links?.length ? (
                                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                                    {item.links.map((link) => (
                                      <Link key={link.href} href={link.href} className="text-sm font-semibold text-[#64A70B] hover:text-[#4E8A0A]">
                                        {link.label} →
                                      </Link>
                                    ))}
                                  </div>
                                ) : null}
                                {item.sources?.length ? (
                                  <div className="mt-4">
                                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-500">Sources</p>
                                    <ul className="mt-2 space-y-1.5">
                                      {item.sources.map((source) => (
                                        <li key={source.href} className="text-sm leading-6">
                                          <a href={source.href} target="_blank" rel="noopener noreferrer" className="text-[#005EB8] underline underline-offset-2 hover:text-[#64A70B]">
                                            {source.label}
                                          </a>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                ) : null}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      {category.slug === "maintenance" ? (
                        <Link href={replacementSupportHref} className="mt-6 inline-flex items-center justify-center bg-[#005EB8] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#004A91]">
                          Request Material or Repair Support
                        </Link>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-gray-100 bg-[#f8fafc] py-14 lg:py-16">
          <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
            <h2 className="mb-4 text-2xl font-semibold tracking-tight text-[#0f172a] md:text-3xl">Have a question that isn&apos;t answered here?</h2>
            <p className="mx-auto mb-8 max-w-xl font-normal text-gray-600">Contact us to discuss your project or existing installation.</p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/contact" className="btn-primary rounded-none">Contact Us</Link>
              <Link href="/pre-construction" className="inline-flex items-center gap-2 font-medium text-[#64A70B] transition-all hover:gap-3">
                Preconstruction Support
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
