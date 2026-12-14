// Copy: reviews/quote.md §1, 2, 5 (Dec 10, 2026). Form: quote.md §3 via the shared form system.
// Removed: free/no-obligation and turnaround promises, the blanket warranty band and
// required square footage. Bid-board integration (§4) is deferred; submissions carry a structured
// JSON record and an intake ID so it can be connected later.
import Link from "next/link";
import { Footer, Header, PageHero } from "@/app/components";
import QuoteForm from "@/app/components/forms/QuoteForm";
import { site } from "@/app/data/site";
import { sitePhotos } from "@/app/data/site-photos";

const whatToInclude = [
  "Project name and location",
  "Drawings, elevations, specifications and finish schedules",
  "Specified products or manufacturers",
  "Scope and bid package",
  "Tender closing date and anticipated construction or delivery schedule",
  "Photos, supporting documents or secure download links",
];

export default function QuotePage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          visual="photo"
          backgroundPhoto={sitePhotos.preConstruction}
          title="Get a Quote"
          subtitle="Submit your project information, drawings and specifications to our estimating team. We provide detailed quotations for architectural wall protection, hygienic wall cladding and architectural specialty products across British Columbia and beyond."
          breadcrumb="Quote"
          quickLinksTitle="Actions"
          quickLinks={[
            { label: "Submit Quote Request", href: "#quote-form" },
            { label: "Contact Our Team", href: "/contact" },
            { label: "Preconstruction Support", href: "/pre-construction" },
            { label: "Explore Products & Systems", href: "/systems" },
          ]}
        />

        <section className="section-shell-lg bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-3 lg:gap-16">
              <div className="lg:col-span-1">
                <div className="lg:sticky lg:top-32">
                  <h2 className="mb-6 text-2xl font-semibold tracking-tight text-[#0f172a]">Project Estimating &amp; Quotations</h2>
                  <p className="mb-8 font-normal leading-relaxed text-gray-600">
                    We work with general contractors, architects, consultants, facility owners and project managers to price architectural protection and specialty packages. Send your drawings, specifications and scope for preliminary budgets, competitive tenders, construction pricing, product selection or value-engineering assistance. Site visits can be coordinated where required.
                  </p>

                  <div className="surface-card-muted mb-8 p-6">
                    <h3 className="mb-4 font-semibold text-[#0f172a]">What to Include</h3>
                    <ul className="space-y-2 text-sm text-gray-600">
                      {whatToInclude.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <svg className="mt-0.5 h-4 w-4 shrink-0 text-[#64A70B]" fill="currentColor" viewBox="0 0 20 20" aria-hidden>
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 text-sm leading-relaxed text-gray-600">
                      Submit the information you have available now; our team can request clarification as needed.
                    </p>
                  </div>

                  <div className="border-t border-gray-200 pt-6">
                    <h3 className="mb-3 font-semibold text-[#0f172a]">Need assistance preparing your quotation request?</h3>
                    <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                      <a href={`tel:${site.phone}`} className="inline-flex items-center justify-center border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#0f172a] transition-colors hover:border-[#64A70B] hover:text-[#64A70B]">
                        Call Our Team — {site.phone}
                      </a>
                      {/* "Email Estimating" waits for a confirmed estimating mailbox (quote.md §5; DECISIONS.md §8). */}
                      <Link href="/contact" className="inline-flex items-center justify-center border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#0f172a] transition-colors hover:border-[#64A70B] hover:text-[#64A70B]">
                        Contact Our Team
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <div id="quote-form" className="scroll-mt-32 lg:col-span-2">
                <div className="surface-card-muted p-6 sm:p-8 lg:p-10">
                  <h2 className="mb-6 text-xl font-semibold text-[#0f172a]">Quote request</h2>
                  <QuoteForm />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
