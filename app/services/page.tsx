import { pageMetadata } from "@/app/lib/metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header, PageHero, SitePhoto } from "@/app/components";
import { sitePhotos } from "@/app/data/site-photos";
import { site } from "@/app/data/site";
import InquiryForm from "@/app/components/forms/InquiryForm";
import { services } from "@/app/data/services";

const heroIntro =
  "From preconstruction and product procurement through installation and long-term facility support, we deliver coordinated services for healthcare, institutional and commercial construction across British Columbia and beyond.";

export const metadata: Metadata = pageMetadata("/services", {
  title: "Services | Specialty Contracting, Product Supply & Project Support | FRP Installations Inc.",
  description: heroIntro,
});

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        {/* TODO(photo): Owner Action Required — replace hero manufacturing photo with a more relevant healthcare project. Update caption. */}
        <PageHero
          visual="photo"
          backgroundPhoto={sitePhotos.services.installation}
          eyebrow="OUR SERVICES"
          title="Specialized contracting. Comprehensive wall protection solutions."
          subtitle={heroIntro}
          quickLinksTitle="OUR SERVICES"
          quickLinks={[
            ...services.map((s) => ({ label: s.name, href: s.href })),
            { label: "Get a Quote", href: "/quote" },
          ]}
        />

        <section className="border-b border-slate-200 bg-[#f8fafc] py-12 lg:py-16">
          <div className="mx-auto grid max-w-7xl items-start gap-10 px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
            {/* TODO(photo): Owner Action Required — replace the hand-hygiene sink photo with a stronger actual project or installation-in-progress photo. Update caption. */}
            <SitePhoto
              photo={sitePhotos.services.sales}
              overlay="gradient"
              className="shadow-[0_22px_60px_-36px_rgba(15,23,42,0.28)]"
            />
            <div className="sticky-side">
              <span className="mb-3 block text-sm font-medium uppercase tracking-[0.16em] text-[#64A70B]">
                CONSTRUCTION PARTNER
              </span>
              <h2 className="mb-4 text-2xl font-semibold tracking-tight text-[#0f172a] md:text-3xl">
                Coordinated services from specification to completion
              </h2>
              <p className="text-base leading-relaxed text-gray-600">
                We work with general contractors, architects, consultants and facility operators to identify appropriate products, coordinate material procurement and deliver professional installations. Our approach considers architectural intent, construction schedules, budgets and long-term facility maintenance.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-12 max-w-3xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#64A70B]">
                OUR SERVICES
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-[#0f172a] md:text-4xl">
                Supporting your project at every stage
              </h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {services.map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  className="group flex h-full flex-col border border-slate-200 bg-white p-7 transition-colors hover:border-[#64A70B]"
                >
                  <h3 className="mb-3 text-xl font-semibold tracking-tight text-[#0f172a] group-hover:text-[#64A70B]">
                    {service.name}
                  </h3>
                  <p className="mb-6 text-sm leading-relaxed text-slate-600">{service.summary}</p>
                  <div className="mt-auto border-t border-slate-200 pt-4">
                    {service.details.map((detail) => (
                      <div key={detail} className="border-b border-slate-200 py-2 text-sm text-slate-700 last:border-b-0">
                        {detail}
                      </div>
                    ))}
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#64A70B] transition-all group-hover:gap-3">
                    View service
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* reviews/services.md §7 — shared inquiry form (homepage.md §17 standard). */}
        <section id="project-inquiries" className="scroll-mt-32 border-t border-slate-200 bg-[#f8fafc] py-16 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-[#0f172a] md:text-4xl">Project Inquiries &amp; Tender Submissions</h2>
              <p className="mt-5 text-base leading-8 text-slate-600">
                Send us your drawings, specifications or project details. We work with general contractors, architects, consultants and facility owners to review requirements, coordinate pricing and identify suitable products.
              </p>
              <h3 className="mt-8 text-sm font-semibold uppercase tracking-[0.14em] text-[#0f172a]">What to include</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {["Project name and location", "Application or scope", "Tender deadline or anticipated timing", "Drawings, specifications or photos where available"].map((item) => (
                  <li key={item} className="border-l-2 border-[#64A70B] pl-3">{item}</li>
                ))}
              </ul>
              <div className="mt-8 space-y-1 text-sm">
                <a href={`tel:${site.phone}`} className="block font-semibold text-[#005EB8] hover:text-[#64A70B]">{site.phone}</a>
                <a href={`mailto:${site.email}`} className="block font-semibold text-[#005EB8] hover:text-[#64A70B]">{site.email}</a>
              </div>
            </div>
            <div className="border border-slate-200 bg-white p-6 sm:p-8">
              <InquiryForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
