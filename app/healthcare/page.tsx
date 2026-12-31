import PreviewBadge from "@/app/components/PreviewBadge";
import { pageMetadata } from "@/app/lib/metadata";
import type { Metadata } from "next";
import { product, type ProductId } from "@/app/data/products";
import { Footer, Header, PageHero, RelatedHealthcareResources, SitePhoto } from "@/app/components";
import Credentials from "@/app/components/Credentials";
import Link from "next/link";
import { sitePhotos } from "@/app/data/site-photos";
import { getStats } from "@/app/data/stats";
import { facilities, primaryCarePortfolio } from "@/app/data/facilities";
import { isVisible } from "@/app/lib/visibility";

// Copy: reviews/healthcare.md (verbatim where supplied) + sitewide-issues.csv issue 09.
const heroIntro =
  "Healthcare construction is at the core of our business. We specialize in architectural wall protection, hygienic wall cladding and specialty products for hospitals, urgent and primary care centres, long-term care facilities and clinical environments across British Columbia.";

export const metadata: Metadata = pageMetadata("/healthcare", {
  title: "Healthcare Experience | FRP Installations Inc. | Wall Protection Solutions",
  description: heroIntro,
});

const primaryCare = getStats("primary-care")[0];
const constructionYears = getStats("construction-years")[0];

const lilysScope = {
  // Review: confirm product scope before publishing (do not imply wet wall systems unless verified).
  confirmed: false,
  text: "We supplied and installed Acrovyn in woodgrain and solid colours, handrails, corner guards, stainless steel corner protection, Inpro Continuum and Ricochet wall protection, and FRP wall panels.",
};

const lilysDetails = [
  { label: "Client", value: "Vancouver Coastal Health" },
  { label: "Location", value: "Vancouver, BC" },
  { label: "Facility type", value: "Community healthcare" },
  { label: "Scope", value: "Comprehensive architectural wall protection" },
];

const lilysBuilding = { confirmed: false, metrics: [
  { label: "Floors", value: "2" },
  { label: "Facility area (not installed area)", value: "Approximately 50,000 sq. ft." },
  { label: "Rooms", value: "100+" },
  { label: "Washrooms", value: "Approximately 20–30" },
  { label: "Corridors", value: "Approximately 1,000–1,500 linear ft." },
] };

const healthcareProducts: { id: ProductId; name: string; detail: string; confirmed: boolean }[] = [
  { id: "wall-protection", name: "Wall Protection Products", detail: "Acrovyn, Inpro and Ricochet. Decorative wall protection, crash rails, handrails, corner guards and door protection.", confirmed: true },
  { id: "hygienic-cladding", name: "Hygienic Wall Cladding", detail: "Altro Whiterock, Puraguard, Tegulis and True North for demanding clinical environments.", confirmed: true },
  { id: "frl-decorative", name: "FRL & Decorative Wall Panels", detail: "Panolam FRL and Formica HardStop for decorative and durable interior finishes.", confirmed: true },
  { id: "stainless", name: "Stainless Steel Protection", detail: "Custom cladding, corner guards, wall end caps, bumpers and specialty protection.", confirmed: true },
  { id: "frp", name: "FRP Wall & Ceiling Panels", detail: "Durable, washable finishes for clinical support spaces, utility rooms and kitchens.", confirmed: true },
  { id: "wet-wall", name: "Wet Wall Systems", detail: "Avonite solid surface products for healthcare washrooms, showers and bathing areas.", confirmed: true },
  { id: "architectural-specialties", name: "Architectural Specialties", detail: "Expansion joint covers, entrance mats, cubicle curtain tracks and curtains.", confirmed: true },
  // Review: confirm availability before publication.
  { id: "washroom", name: "Washroom Accessories & Partitions", detail: "Toilet partitions, grab bars, dispensers, mirrors and other washroom accessories.", confirmed: false },
];

const preconstructionCards = [
  { title: "Product Selection & Specification Support", text: "We help general contractors and design teams review product suitability, application requirements and material transitions in relation to the project specifications." },
  { title: "Value Engineering", text: "We identify practical manufacturer-neutral alternatives that respect design intent, performance requirements and project budgets, subject to project team approval." },
  { title: "Budget Pricing & Estimating Support", text: "We provide preliminary pricing, quantity reviews and scope clarification to support project budgeting and tender preparation." },
  { title: "Procurement & Lead Time Planning", text: "We identify material availability, custom finish requirements and procurement considerations early to help coordinate installation schedules." },
  { title: "Submittals & Shop Drawings", text: "We coordinate product data, samples, shop drawings and technical documentation as required by the project." },
  { title: "Scope Review & Trade Coordination", text: "We identify scope gaps, substrate requirements, installation sequencing and interfaces with adjacent trades." },
];

const credibilityPoints = [
  "Extensive experience in active healthcare facilities and phased renovations.",
  "Manufacturer-trained and approved Altro Whiterock installers.",
  "Familiarity with healthcare infection prevention and control requirements.",
  "Experience coordinating multiple architectural protection products under one contract.",
  "Product submittals, samples and shop drawing capabilities.",
  "Dedicated project management and installation teams.",
  "Established bonding facility.",
  "30 years of commercial construction experience, including general contracting (leadership experience).",
];

const Arrow = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);

export default function HealthcarePage() {
  return (
    <>
      <Header />
      <main className="healthcare-page">
        <PageHero
          visual="photo"
          backgroundPhoto={sitePhotos.healthcare.featured}
          title="Architectural wall protection specialists for healthcare environments"
          subtitle={heroIntro}
          subtitleClassName="text-lg md:text-xl"
          breadcrumb="Healthcare Experience"
          quickLinksTitle="On this page"
          quickLinks={[
            { label: "Urgent & Primary Care Portfolio", href: "/healthcare#upcc" },
            { label: "Hospital Experience", href: "/healthcare#hospitals" },
            { label: "Healthcare Products", href: "/healthcare#systems" },
            { label: "Preconstruction Support", href: "/healthcare#preconstruction" },
            { label: "Healthcare Resources", href: "/healthcare#healthcare-resources" },
            { label: "Get a Quote", href: "/quote" },
          ]}
        />

        {/* Shared statistics (app/data/stats.ts) */}
        <section className="bg-[#10233F] py-8" aria-label="Healthcare credentials">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <Credentials ids={["health-regions", "primary-care", "hospitals", "healthcare-share"]} />
          </div>
        </section>

        {/* Featured Project */}
        <section className="section-shell-lg bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div className="sticky-side">
                <span className="text-sm font-medium text-[#64A70B] tracking-wider uppercase mb-4 block">
                  Featured Project
                </span>
                <h2 className="text-3xl md:text-4xl font-semibold text-[#0f172a] tracking-tight mb-6">
                  Lily’s Community Health Centre / VCH DTES — Vancouver
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed font-normal mb-6">
                  Lily’s Community Health Centre serves Vancouver’s Downtown Eastside community. Our architectural wall protection package extended throughout the facility. The installation combined decorative finishes, impact protection and hygienic wall cladding.
                </p>
                {isVisible(lilysScope) && (
                  <p className="text-gray-600 leading-relaxed font-normal mb-8">{lilysScope.text} <PreviewBadge /></p>
                )}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/projects/dtes"
                    className="inline-flex items-center gap-2 border border-[#005EB8] text-[#005EB8] px-6 py-3 rounded-full font-medium hover:bg-[#005EB8] hover:text-white transition-colors"
                  >
                    View Project
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-[#005EB8] text-white px-6 py-3 rounded-full font-medium hover:bg-[#2B7DCE] transition-colors"
                  >
                    Discuss a Similar Project
                    <Arrow />
                  </Link>
                </div>
              </div>
              <div className="surface-card-muted p-8 lg:p-10">
                <SitePhoto photo={sitePhotos.healthcare.featured} rounded="xl" className="mb-8 shadow-[0_16px_40px_-28px_rgba(15,23,42,0.25)]" />
                <div className="text-xs text-gray-500 uppercase tracking-widest mb-6">Project Details</div>
                <dl className="space-y-5">
                  {lilysDetails.map((item) => (
                    <div key={item.label} className="border-b border-gray-100 pb-5">
                      <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">{item.label}</dt>
                      <dd className="text-[#0f172a] font-medium text-sm">{item.value}</dd>
                    </div>
                  ))}
                </dl>
                {isVisible(lilysBuilding) && <>
                <div className="mt-8 text-xs text-gray-500 uppercase tracking-widest mb-4">Building Statistics <PreviewBadge /></div>
                <dl className="grid gap-4 sm:grid-cols-2">
                  {lilysBuilding.metrics.map((item) => (
                    <div key={item.label}>
                      <dt className="text-xs text-gray-500">{item.label}</dt>
                      <dd className="text-[#0f172a] font-semibold text-sm">{item.value}</dd>
                    </div>
                  ))}
                </dl>
                </>}
              </div>
            </div>
          </div>
        </section>

        {/* Urgent & Primary Care Portfolio */}
        <section id="upcc" className="section-shell-lg bg-[#f8fafc] scroll-mt-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-[1fr_340px] gap-12 lg:gap-16 items-start mb-14">
              <div className="max-w-2xl">
                <span className="text-sm font-medium text-[#64A70B] tracking-wider uppercase mb-4 block">
                  URGENT &amp; PRIMARY CARE PORTFOLIO
                </span>
                <h2 className="text-3xl md:text-4xl font-semibold text-[#0f172a] tracking-tight mb-6">
                  {primaryCare ? `${primaryCare.display} ` : ""}Urgent &amp; Primary Care Projects Across BC {primaryCare && <PreviewBadge />}
                </h2>
                <p className="text-gray-600 leading-relaxed font-normal">
                  Our extensive experience in urgent and primary care facilities spans British Columbia, delivering architectural wall protection, hygienic cladding and specialty products in collaboration with multiple general contractors.
                </p>
              </div>
              {/* TODO(photo): Replace the Breathe Medical Manufacturing image with a real UPCC/primary care project photograph (Beau to provide). */}
              <SitePhoto photo={sitePhotos.healthcare.upcc} overlay="gradient" className="shadow-[0_22px_60px_-36px_rgba(15,23,42,0.3)]" />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b-2 border-slate-300">
                    <th scope="col" className="py-3 pr-6 font-semibold text-[#0f172a]">General contractor</th>
                    <th scope="col" className="py-3 font-semibold text-[#0f172a]">Project packages / locations</th>
                  </tr>
                </thead>
                <tbody>
                  {primaryCarePortfolio.map((row) => (
                    <tr key={row.gc} className="border-b border-slate-200 align-top">
                      <th scope="row" className="py-4 pr-6 font-medium text-[#0f172a]">{row.gc}</th>
                      <td className="py-4 text-slate-600">
                        {row.confirmed === false && <PreviewBadge />}{" "}
                        {row.packages.map((pkg, i) => (
                          <span key={pkg.name}>
                            {i > 0 ? ", " : ""}
                            {pkg.projectSlug ? (
                              <Link href={`/projects/${pkg.projectSlug}`} className="font-medium text-[#005EB8] hover:underline">{pkg.name}</Link>
                            ) : (
                              pkg.name
                            )} {pkg.confirmed === false && <PreviewBadge />}
                          </span>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Hospital Experience */}
        <section id="hospitals" className="section-shell-lg section-shell-dark brand-blue-surface scroll-mt-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="mb-12 grid items-start gap-12 lg:mb-14 lg:grid-cols-2 lg:gap-16">
              <div>
                <span className="text-sm font-medium text-[#9BCB4A] tracking-wider uppercase mb-4 block">
                  Hospital Experience
                </span>
                <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight mb-6">
                  Hospital experience across British Columbia
                </h2>
                <p className="text-white/70 leading-relaxed font-normal mb-8">
                  Our hospital portfolio encompasses acute care, specialized clinical departments and healthcare facility renovations across British Columbia. We deliver architectural wall protection, hygienic wall cladding and specialty products in both new construction and operational hospital environments.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-[#005EB8] text-white px-6 py-3 rounded-full font-medium hover:bg-[#64A70B] transition-colors"
                >
                  Discuss a Healthcare Project
                  <Arrow />
                </Link>
              </div>
              {/* TODO(photo): Replace Breathe photo with a significant wide-angle hospital installation (Lions Gate Angio, Peace Arch Telemetry, Vernon Autopsy or VGH Endoscopy, if suitable). */}
              <SitePhoto photo={sitePhotos.healthcare.hospital} overlay="gradient" className="shadow-[0_22px_60px_-36px_rgba(15,23,42,0.45)]" />
            </div>
            <ul className="grid border-y border-white/15 sm:grid-cols-2 lg:grid-cols-3">
              {facilities.map((f) => (
                <li key={f.name} className="flex items-start gap-3 border-b border-white/12 py-3.5 text-sm text-white/78 sm:px-4">
                  <span className="mt-2 h-px w-4 shrink-0 bg-[#9BCB4A]/70" aria-hidden="true" />
                  {f.projectSlug ? (
                    <Link href={`/projects/${f.projectSlug}`} className="hover:text-white hover:underline">{f.name}</Link>
                  ) : (
                    <span>{f.name} {!f.confirmed && <PreviewBadge />}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Healthcare Products — anchor #systems kept for existing links */}
        <section id="systems" className="section-shell-lg bg-white scroll-mt-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-2xl mb-14">
              <span className="text-sm font-medium text-[#64A70B] tracking-wider uppercase mb-4 block">
                PRODUCTS WE SUPPLY &amp; INSTALL
              </span>
              <h2 className="text-3xl md:text-4xl font-semibold text-[#0f172a] tracking-tight mb-6">
                Architectural protection products for healthcare environments
              </h2>
              <p className="text-gray-600 leading-relaxed font-normal">
                We deliver comprehensive architectural wall protection, hygienic wall cladding and specialty products selected to meet the functional, architectural and maintenance requirements of healthcare facilities.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {healthcareProducts.filter(isVisible).map((item) => (
                <Link
                  key={item.id}
                  href={product(item.id).route}
                  className="group flex flex-col p-6 border border-gray-200 rounded-xl hover:border-[#64A70B] transition-colors"
                >
                  <h3 className="text-lg font-semibold text-[#0f172a] mb-3 group-hover:text-[#64A70B] transition-colors">
                    {item.name} {!item.confirmed && <PreviewBadge />}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed font-normal mb-4">{item.detail}</p>
                  <div className="mt-auto flex items-center gap-2 text-[#64A70B] text-sm font-medium">
                    Learn More
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Preconstruction & Specification Support */}
        <section id="preconstruction" className="section-shell-lg bg-[#f8fafc] scroll-mt-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-[1fr_340px] gap-12 lg:gap-16 items-start mb-12">
              <div className="max-w-2xl">
                <h2 className="text-3xl md:text-4xl font-semibold text-[#0f172a] tracking-tight mb-6">
                  Preconstruction &amp; Specification Support
                </h2>
                <p className="text-gray-600 leading-relaxed font-normal">
                  With {constructionYears?.display ?? "30"} years of commercial construction experience, we understand how architectural wall protection integrates into the broader construction process. We work with general contractors, architects and project teams to support product selection, budgeting, procurement and installation planning.
                </p>
              </div>
              {/* TODO(photo): Replace 101–6470 201 Street photograph with drawings, samples, site walkthrough or healthcare work under construction (Beau to provide). */}
              <SitePhoto photo={sitePhotos.preConstruction} overlay="gradient" className="shadow-[0_22px_60px_-36px_rgba(15,23,42,0.3)]" />
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {preconstructionCards.map((card, index) => (
                <div key={card.title} className="rounded-xl border border-gray-200 bg-white p-6">
                  <div className="text-sm text-[#64A70B] font-medium mb-3">0{index + 1}</div>
                  <h3 className="text-lg font-semibold text-[#0f172a] mb-2">{card.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{card.text}</p>
                </div>
              ))}
            </div>
            <Link href="/pre-construction" className="mt-10 inline-flex items-center gap-2 text-[#64A70B] font-medium hover:gap-3 transition-all">
              Explore Preconstruction Support
              <Arrow />
            </Link>
          </div>
        </section>

        {/* Healthcare Knowledge Centre */}
        <section id="healthcare-resources" className="section-shell-lg bg-white border-t border-slate-100 scroll-mt-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="mb-10 max-w-3xl">
              <span className="text-sm font-medium text-[#64A70B] tracking-wider uppercase mb-4 block">
                HEALTHCARE KNOWLEDGE CENTRE
              </span>
              <h2 className="text-3xl md:text-4xl font-semibold text-[#0f172a] tracking-tight mb-5">
                Practical guidance for healthcare environments
              </h2>
              <p className="text-gray-600 leading-relaxed font-normal">
                Selecting the right wall protection product requires an understanding of room function, cleaning protocols, moisture exposure, impact resistance and architectural detailing. Our resources draw on practical experience across a wide range of healthcare projects.
              </p>
            </div>
            <RelatedHealthcareResources
              slugs={[
                "healthcare-sink-splash-zones",
                "clean-utility-vs-soiled-utility-surface-considerations",
                "operating-room-surface-considerations",
                "healthcare-wall-finish-selection-guide",
              ]}
              title="Featured healthcare resources"
              intro=""
              eyebrow={null}
            />
            <Link href="/resources" className="mt-8 inline-flex items-center gap-2 text-[#64A70B] font-medium hover:gap-3 transition-all">
              Explore the Knowledge Centre
              <Arrow />
            </Link>
          </div>
        </section>

        {/* Why Healthcare Contractors Trust Us */}
        <section className="section-shell-lg bg-[#f8fafc]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div>
                <span className="text-sm font-medium text-[#64A70B] tracking-wider uppercase mb-4 block">
                  WHY HEALTHCARE CONTRACTORS TRUST US
                </span>
                <h2 className="text-3xl md:text-4xl font-semibold text-[#0f172a] tracking-tight mb-6">
                  Healthcare experience that goes beyond the product
                </h2>
                <p className="text-gray-600 leading-relaxed font-normal mb-8">
                  Healthcare construction demands careful coordination, attention to detail and an understanding of operational clinical environments. Our experience enables us to deliver complex architectural wall protection packages while working within the requirements of healthcare facilities and construction teams.
                </p>
                <ul className="space-y-4">
                  {credibilityPoints.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-[#64A70B] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-600">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-6 sticky-side">
                {/* TODO(photo): Replace CSN Pharma photograph with a real completed clinical environment showing multiple architectural protection products (Beau to provide). */}
                <SitePhoto photo={sitePhotos.healthcare.trust} overlay="gradient" className="shadow-[0_22px_60px_-36px_rgba(15,23,42,0.25)]" />
                <div className="surface-card-muted p-10 lg:p-12">
                  <h3 className="text-2xl font-semibold text-[#0f172a] mb-4">
                    Involved early. Engaged throughout.
                  </h3>
                  <p className="text-slate-600 leading-relaxed mb-8">
                    We work with general contractors and design teams from early budgeting and product selection through procurement, coordination and installation. Our construction experience helps identify potential challenges and practical solutions before they become site issues.
                  </p>
                  <Link
                    href="/pre-construction"
                    className="inline-flex items-center gap-2 text-[#64A70B] font-medium hover:gap-3 transition-all"
                  >
                    Preconstruction &amp; Specification Support
                    <Arrow />
                  </Link>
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
