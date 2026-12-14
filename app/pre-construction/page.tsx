import { pageMetadata } from "@/app/lib/metadata";
import type { Metadata } from "next";
import { Header, Footer, PageHero, SitePhoto } from "@/app/components";
import { sitePhotos } from "@/app/data/site-photos";

// Copy: reviews/pre-construction.md (verbatim).
const heroIntro =
  "We engage early to help general contractors, project managers and design teams identify suitable wall protection products, establish realistic budgets and coordinate material and installation requirements before work begins on site.";

export const metadata: Metadata = pageMetadata("/pre-construction", {
  title: "Preconstruction & Specification Support | FRP Installations Inc. | Wall Protection Solutions",
  description: heroIntro,
});

const services = [
  {
    id: "product-selection",
    menu: "Product Selection",
    title: "Product Selection & Specification Support",
    description: "We help project teams identify appropriate wall protection, hygienic cladding, wet wall and specialty products for each space. We consider room use, impact exposure, moisture, cleaning requirements, finish transitions and project budgets, working with the design team to confirm the required performance.",
  },
  {
    id: "value-engineering",
    menu: "Value Engineering",
    title: "Value Engineering",
    description: "We assist general contractors, architects and project teams in identifying alternative products and systems that meet project objectives. We consider material and installation costs, performance and durability, availability and lead times, installation efficiencies, long-term maintenance and architectural appearance. Our experience across multiple manufacturers helps us identify practical alternatives for project-team review and approval.",
  },
  {
    id: "budget-pricing",
    menu: "Budget Pricing",
    title: "Budget Pricing & Estimating",
    description: "We provide preliminary budgets, detailed quantity takeoffs and scope reviews to help project teams estimate the wall protection package, identify scope requirements and develop competitive pricing as drawings and specifications evolve.",
  },
  {
    id: "material-procurement",
    menu: "Material Procurement Planning",
    title: "Material Procurement Planning",
    description: "We review product availability, custom finishes, manufacturing lead times and delivery requirements early. We coordinate procurement and installation milestones with the project schedule to help reduce avoidable delays.",
  },
  {
    id: "submittals",
    menu: "Submittals & Shop Drawings",
    title: "Submittals & Shop Drawings",
    description: "When engaged, we prepare and coordinate product data, samples, applicable shop drawings and technical details required for the specified scope. We work with the project team through the review and approval process.",
  },
  {
    id: "closeout",
    menu: "Closeout Documentation",
    title: "Closeout Documentation",
    description: "We coordinate applicable warranties, maintenance instructions, product information and other required closeout documentation for our contracted scope.",
  },
];

const whenToInvolveUs = [
  { stage: "Schematic Design", value: "Identify room-specific protection requirements, suitable product categories and preliminary budgets. Flag potential long-lead products." },
  { stage: "Design Development", value: "Assist with product and finish selections, transitions, sample review and value-engineering options." },
  { stage: "Construction Documents", value: "Review drawings and specifications for the wall protection scope, identify discrepancies and clarify details and coordination with adjacent trades." },
  { stage: "Tender / Bid Stage", value: "Prepare detailed takeoffs, competitive pricing, scope clarifications and proposed alternatives where appropriate." },
  { stage: "Pre-Construction", value: "Coordinate submittals, samples, applicable shop drawings, material procurement, installation sequencing and site readiness." },
];

export default function PreConstructionPage() {
  return (
    <>
      <Header />
      <main>
        {/* TODO(photo): Replace the repeated 101–6470 201 Street image with an authentic pre-construction process image (drawings, marked-up elevations, samples, shop drawings or a digital takeoff; redact confidential details). Beau to provide. */}
        <PageHero
          visual="photo"
          backgroundPhoto={sitePhotos.preConstruction}
          eyebrow="Preconstruction Support"
          title="Pre-construction and specification support"
          subtitle={heroIntro}
          quickLinksTitle="ON THIS PAGE"
          quickLinks={[
            ...services.map((s) => ({ label: s.menu, href: `/pre-construction#${s.id}` })),
            { label: "Contact Us", href: "/contact" },
          ]}
        />

        {/* Services */}
        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-[1fr_340px] gap-12 lg:gap-16 items-start mb-14">
              <div className="max-w-2xl">
                <span className="text-sm font-medium text-[#64A70B] tracking-wider uppercase mb-4 block">WHAT WE PROVIDE</span>
                <h2 className="text-3xl md:text-4xl font-semibold text-[#0f172a] tracking-tight mb-4">Pre-construction &amp; project support</h2>
                <p className="text-gray-600 leading-relaxed font-normal">Our commercial construction background helps us understand how wall protection fits into the broader project. When engaged as a specialist supply-and-install contractor, we support project teams with product selection, estimating, coordination, procurement and project documentation.</p>
              </div>
              <SitePhoto photo={sitePhotos.preConstruction} overlay="gradient" className="shadow-[0_22px_60px_-36px_rgba(15,23,42,0.3)]" />
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <div key={service.id} id={service.id} className="scroll-mt-40 p-8 border border-gray-200 rounded-xl hover:border-[#64A70B] transition-colors">
                  <div className="text-sm text-[#64A70B] font-medium mb-3">0{index + 1}</div>
                  <h2 className="text-lg font-semibold text-[#0f172a] mb-3">{service.title}</h2>
                  <p className="text-gray-600 font-normal leading-relaxed text-sm">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* When to involve us */}
        <section className="py-20 lg:py-28 bg-[#f8fafc]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="mx-auto mb-14 max-w-3xl text-center">
              <span className="text-sm font-medium text-[#64A70B] tracking-wider uppercase mb-4 block">Project Stages</span>
              <h2 className="text-3xl md:text-4xl font-semibold text-[#0f172a] tracking-tight mb-4">When to involve us — and why</h2>
              <p className="text-gray-600 leading-relaxed font-normal">Early involvement allows us to help project teams identify suitable wall protection products, establish realistic budgets, coordinate specifications and anticipate procurement and installation requirements.</p>
            </div>
            <div className="space-y-4">
              {whenToInvolveUs.map((stage, index) => (
                <div key={stage.stage} className="grid md:grid-cols-4 gap-6 bg-white border border-gray-200 rounded-xl p-6 md:p-8 items-start">
                  <div className="border-l-[3px] border-[#64A70B] pl-4">
                    <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#64A70B]">
                      Stage {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-base font-semibold tracking-tight text-[#0f172a] md:text-lg leading-snug">
                      {stage.stage}
                    </h3>
                  </div>
                  <div className="md:col-span-3">
                    <p className="text-gray-600 text-sm leading-relaxed md:text-base">{stage.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
