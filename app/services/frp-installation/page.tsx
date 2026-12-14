import { pageMetadata } from "@/app/lib/metadata";
import { PageHero, Footer, Header, SitePhoto } from "@/app/components";
import Link from "next/link";
import type { Metadata } from "next";
import { sitePhotos } from "@/app/data/site-photos";
import { service } from "@/app/data/services";

// Copy: reviews/services.md §4 and reviews/search.md §7–8 (search.md is newer).
const intro =
  "We supply and install architectural wall protection, hygienic wall cladding and specialty products for healthcare, institutional, commercial and industrial construction. We coordinate our scope with project teams, schedules and site conditions to deliver quality workmanship.";

export const metadata: Metadata = pageMetadata("/services/frp-installation", {
  title: "Specialty Contracting & Installation",
  description: intro,
});

const benefits = [
  {
    title: "Experienced Installation Team",
    description: "Our experienced installation team delivers the agreed scope with attention to quality and site coordination.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    title: "Collaboration",
    description: "We work with project teams through the installation process, from procurement and scheduling to completion.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
  {
    title: "Project Coordination",
    description: "We coordinate our scope with project teams, schedules and site conditions.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Clean & Professional",
    description: "Clean, professional work practices.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
  },
];

const process = [
  { step: "01", title: "Project Inquiry & Scope Review", description: "Review available drawings, specifications, photos and project requirements." },
  { step: "02", title: "Quantity & Site Review", description: "Review takeoffs and existing conditions; arrange field measurements or a site visit if required." },
  { step: "03", title: "Pricing & Proposal", description: "Prepare pricing based on the agreed scope, available information and project requirements." },
  { step: "04", title: "Procurement & Scheduling", description: "Coordinate material lead times, approvals and installation timing with the project team." },
  { step: "05", title: "Professional Installation", description: "Deliver the agreed installation scope with attention to quality and site coordination." },
  { step: "06", title: "Completion & Handover", description: "Review completed work and coordinate applicable deficiencies and warranty documentation." },
];

// Four installation focus cards (search.md §7). Descriptions kept only where existing copy applies.
const installationTypes = [
  {
    title: "Wall Installations",
    description: "Complete wall coverage for kitchens, bathrooms, corridors, and more.",
    applications: ["Healthcare Facilities", "Commercial Kitchens", "Food Processing", "Utility Rooms"],
  },
  {
    title: "Ceiling Installations",
    description: "Durable ceiling coverage for areas requiring easy cleaning and maintenance.",
    applications: ["Laboratories", "Commercial Kitchens", "Manufacturing", "Utility Rooms"],
  },
  {
    title: "Healthcare & Institutional Installations",
    description: "",
    applications: ["Healthcare Facilities", "Laboratories", "Utility Rooms", "Washrooms"],
  },
  {
    title: "Commercial Kitchens & Service Areas",
    description: "",
    applications: ["Commercial Kitchens", "Food Processing", "Manufacturing"],
  },
];

const clientTypes = [
  "General contractors",
  "Architects and consultants",
  "Interior designers",
  "Facility owners and operators",
  "Property and facility managers",
  "Construction and project managers",
];

export default function FRPInstallationPage() {
  return (
    <>
      <Header />
      <main>
        {/* TODO(photo): Owner Action Required — replace Breathe Medical Manufacturing photo with a representative actual healthcare installation; Beau to provide completed and in-progress installation photographs with accurate captions. */}
        <PageHero
          visual="photo"
          backgroundPhoto={sitePhotos.services.installation}
          title="Specialty Contracting & Installation"
          subtitle={intro}
          breadcrumb="Services / Specialty Contracting & Installation"
        />

        {/* Overview Section */}
        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div>
                <h2 className="text-3xl md:text-4xl font-semibold text-[#0f172a] tracking-tight mb-6">
                  Professional Installation Services
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed font-normal mb-8">
                  <p>
                    We specialize in the delivery of wall protection, hygienic wall cladding and architectural specialty packages for healthcare, institutional and commercial construction.
                  </p>
                  <p>
                    Our construction experience allows us to coordinate material procurement, installation schedules, trade interfaces and phased construction within both new and operational facilities.
                  </p>
                </div>

                <div className="mb-8 grid border-y border-slate-200 sm:grid-cols-2">
                  {clientTypes.map((type) => (
                    <div key={type} className="border-b border-slate-200 py-3 text-sm font-medium text-slate-700 even:sm:pl-5 sm:[&:nth-last-child(-n+2)]:border-b-0">
                      {type}
                    </div>
                  ))}
                </div>

                <Link
                  href="/quote"
                  className="btn-primary"
                >
                  Get a Quote
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>

              <div className="relative sticky-side">
                <SitePhoto photo={sitePhotos.services.installation} overlay="gradient" className="shadow-[0_24px_60px_-34px_rgba(15,23,42,0.45)]" />
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 lg:py-28 bg-[#f8fafc]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-semibold text-[#0f172a] tracking-tight mb-4">
                Why Choose Our Installation Team
              </h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="p-8 bg-white rounded-xl border border-gray-200 hover:border-[#005EB8] transition-colors">
                  <div className="w-12 h-12 bg-[#005EB8] rounded-lg flex items-center justify-center text-white mb-6">
                    {benefit.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-[#0f172a] mb-2">{benefit.title}</h3>
                  <p className="text-gray-600 text-sm font-normal leading-relaxed">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Installation Types Section */}
        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-2xl mb-16">
              <h2 className="text-3xl md:text-4xl font-semibold text-[#0f172a] tracking-tight mb-6">
                Installation Types
              </h2>
              <p className="text-gray-600 leading-relaxed font-normal">
                Installation scopes for healthcare, institutional, commercial and industrial projects.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {installationTypes.map((type) => (
                <div key={type.title} className="p-8 border border-gray-200 rounded-xl">
                  <h3 className="text-xl font-semibold text-[#0f172a] mb-3">{type.title}</h3>
                  {type.description && <p className="text-gray-600 font-normal mb-4">{type.description}</p>}
                  <div className="border-t border-slate-200">
                    {type.applications.map((app) => (
                      <div key={app} className="flex items-start gap-2 border-b border-slate-200 py-2.5 text-sm text-slate-600 last:border-b-0">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#005EB8]" aria-hidden="true" />
                        {app}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="brand-blue-surface py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight mb-4">
                Our Installation Process
              </h2>
              <p className="text-white/80 font-normal max-w-2xl mx-auto">
                From inquiry and scope review through completion and handover.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {process.map((item) => (
                <div key={item.step} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8">
                  <div className="text-[#64A70B] text-sm font-medium mb-4">{item.step}</div>
                  <h3 className="text-xl font-semibold text-white mb-3">{item.title}</h3>
                  <p className="text-white/80 font-normal leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="installation-warranty" className="bg-white py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid gap-6 rounded-3xl bg-[#f8fafc] p-6 sm:p-8 lg:grid-cols-[2fr_3fr] lg:gap-12 lg:p-12">
              <h2 id="installation-warranty" className="text-balance lg:self-center text-3xl font-semibold tracking-tight text-[#0f172a] md:text-4xl">
                Workmanship &amp; Manufacturer Warranties
              </h2>
              <div className="border-t border-slate-200 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                <div className="max-w-prose space-y-3 leading-relaxed text-gray-600">
                  <p>We stand behind the quality of our installation work. Workmanship warranty terms vary according to the project and contract requirements.</p>
                  <p>Manufacturer warranties are separate and may provide longer coverage, depending on the product selected. Applicable warranty information can be confirmed as part of the project scope.</p>
                </div>
                <Link href="/quote" className="btn-primary mt-6">
                  Request Installation Quote
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Related services — never links back to this page */}
        <section className="py-20 lg:py-28 bg-[#f8fafc]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl font-semibold text-[#0f172a] mb-8">Related Services</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: service("supply").name, href: service("supply").href, text: service("supply").summary },
                { title: service("support").name, href: service("support").href, text: service("support").summary },
                { title: "Preconstruction Support", href: "/pre-construction", text: "" },
                { title: "Services Overview", href: "/services", text: "" },
              ].map((item) => (
                <Link key={item.href} href={item.href} className="group p-8 bg-white rounded-xl border border-gray-200 hover:border-[#005EB8] transition-colors">
                  <h3 className="text-xl font-semibold text-[#0f172a] mb-2 group-hover:text-[#005EB8] transition-colors">{item.title}</h3>
                  {item.text && <p className="text-gray-600 font-normal">{item.text}</p>}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
