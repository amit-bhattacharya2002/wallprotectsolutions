import { pageMetadata } from "@/app/lib/metadata";
import { PageHero, Footer, Header } from "@/app/components";
import Link from "next/link";
import type { Metadata } from "next";
import { sitePhotos } from "@/app/data/site-photos";
import { service } from "@/app/data/services";

// Copy: reviews/services.md §6 (verbatim) and reviews/search.md §8 (warranty).
const intro =
  "We support general contractors, architects, consultants and facility owners throughout the construction process, from early product selection and tender pricing to technical approvals, project coordination and long-term facility maintenance.";

export const metadata: Metadata = pageMetadata("/services/frp-service", {
  title: "Technical & Project Support",
  description: intro,
});

const supportServices = [
  {
    title: "Preconstruction & Specification Support",
    description: "Early collaboration to align product choices with project specifications, performance requirements and budgets.",
    features: ["Product selection", "Specification review", "Preliminary budgeting", "Value engineering"],
    link: { label: "Preconstruction Support", href: "/pre-construction" },
  },
  {
    title: "Estimating & Bidding",
    description: "Detailed scope development and pricing to help construction teams prepare tenders and evaluate alternatives.",
    features: ["Quantity takeoffs", "Tender submissions", "Scope clarification", "Alternative pricing"],
  },
  {
    title: "Technical Submittals",
    description: "Coordinate the technical information and samples required for project approvals.",
    features: ["Shop drawings", "Product documentation", "Samples", "Approval coordination"],
  },
  {
    title: "Project Coordination",
    description: "Coordinate our contracted scope with site conditions, construction schedules and other trades.",
    features: ["Site assessments", "Procurement planning", "Trade coordination", "Phased installations"],
  },
  {
    title: "Material Sourcing & Availability",
    description: "Supporting project teams and facility operators through established manufacturer relationships, regional inventory and reliable procurement channels.",
    features: ["Product sourcing", "Lead-time assessments", "Regional material availability", "Alternative product options"],
  },
  {
    title: "Long-Term Facility Support",
    description: "Support facility owners, operators and maintenance teams with practical maintenance and replacement solutions.",
    features: ["Replacement materials", "Product compatibility", "Repairs and renovations", "Regional material sourcing"],
    link: { label: "Request Material or Repair Support", href: "/contact?inquiry=replacement-materials" },
  },
];

export default function FRPServicePage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          visual="photo"
          backgroundPhoto={sitePhotos.services.service}
          title="Technical & Project Support"
          subtitle={service("support").summary}
          breadcrumb="Services / Technical & Project Support"
        />

        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl mb-16">
              <h2 className="text-3xl md:text-4xl font-semibold text-[#0f172a] tracking-tight mb-6">
                Comprehensive Support Services
              </h2>
              <p className="text-gray-600 leading-relaxed font-normal">{intro}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {supportServices.map((item, index) => (
                <div key={item.title} className="flex flex-col p-8 border border-gray-200 rounded-xl hover:border-[#005EB8] transition-colors">
                  <div className="text-sm text-[#64A70B] font-medium mb-4">0{index + 1}</div>
                  <h3 className="text-xl font-semibold text-[#0f172a] mb-3">{item.title}</h3>
                  <p className="text-gray-600 font-normal mb-6 leading-relaxed">{item.description}</p>
                  <ul className="space-y-2">
                    {item.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-gray-700 text-sm">
                        <svg className="w-4 h-4 text-[#64A70B]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  {item.link && (
                    <Link href={item.link.href} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#64A70B] hover:gap-3 transition-all">
                      {item.link.label}
                      <span aria-hidden>→</span>
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell bg-[#f8fafc]">
          <div className="mx-auto max-w-4xl px-6">
            <h2 className="section-title">Workmanship &amp; Manufacturer Warranties</h2>
            <p className="section-lead">We stand behind the quality of our installation work. Workmanship warranty terms vary according to the project and contract requirements. Manufacturer warranties are separate and may provide longer coverage, depending on the product selected. Applicable warranty information can be confirmed as part of the project scope.</p>
            <Link href="/faq" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#64A70B] hover:gap-3 transition-all">
              Frequently asked questions <span aria-hidden>→</span>
            </Link>
          </div>
        </section>

        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl font-semibold text-[#0f172a] mb-8">Related Services</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[service("installation"), service("supply")].map((item) => (
                <Link key={item.href} href={item.href} className="group p-8 bg-[#f8fafc] rounded-xl border border-gray-200 hover:border-[#005EB8] transition-colors">
                  <h3 className="text-xl font-semibold text-[#0f172a] mb-2 group-hover:text-[#005EB8] transition-colors">{item.name}</h3>
                  <p className="text-gray-600 font-normal">{item.summary}</p>
                </Link>
              ))}
              <Link href="/services" className="group p-8 bg-[#f8fafc] rounded-xl border border-gray-200 hover:border-[#005EB8] transition-colors">
                <h3 className="text-xl font-semibold text-[#0f172a] mb-2 group-hover:text-[#005EB8] transition-colors">Services Overview</h3>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
