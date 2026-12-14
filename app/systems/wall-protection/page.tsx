import { pageMetadata } from "@/app/lib/metadata";
import type { Metadata } from "next";
import { product } from "@/app/data/products";
import Image from "next/image";
import { Header, Footer, PageHero, RelatedHealthcareResources, SitePhoto, SystemOverview, SystemProjectsList } from "@/app/components";
import Link from "next/link";
import { sitePhotos } from "@/app/data/site-photos";
import { systemOverviews } from "@/app/data/system-overviews";
import { systemProjects } from "@/app/data/system-projects";

const wallProtectionProjects = systemProjects["wall-protection"];

// Copy: reviews/search.md §4 (hero, overview; newer) and reviews/products.md §8.
const heroIntro =
  "We supply and install wall protection sheets, crash rails, corner guards, handrails, door and frame protection, and related architectural products for healthcare, institutional and commercial environments.";

export const metadata: Metadata = pageMetadata("/systems/wall-protection", {
  title: "Wall Protection Products | FRP Installations Inc. | Wall Protection Solutions",
  description: heroIntro,
});

// Relationship badges: confirm before publication (search.md §4).
const products = [
  {
    manufacturer: "Construction Specialties (C/S)",
    href: "/wall-protection/manufacturers/construction-specialties",
    logoSrc: "/cs.png",
    relationship: "BC Distributor",
    items: [
      "Acrovyn PETG rigid sheets",
      "Woodgrains",
      "Acrovyn by Design",
      "Wall panels",
      "Crash rails and wall guards",
      "Handrails and combination rails",
      "Corner and column protection",
      "Door and frame protection",
    ],
  },
  {
    manufacturer: "Inpro",
    href: "/wall-protection/manufacturers/inpro",
    logoSrc: "/inpro.jpg",
    relationship: "Product Partner",
    items: [
      "Rigid vinyl (PVC) wall protection",
      "Aspex custom graphics",
      "Ricochet flexible wall protection",
      "Crash rails and wall guards",
      "Handrails and combination rails",
      "Corner and column protection",
      "Door and frame protection",
    ],
  },
];

const applications = [
  "Corridors and circulation",
  "Patient and treatment rooms",
  "Nursing stations",
  "Diagnostic and critical spaces",
  "Reception and waiting areas",
  "Long-term care",
  "Behavioural health",
  "Education and institutional interiors",
  "Commercial public spaces",
  "High-traffic service areas",
];

export default function WallProtectionSystemsPage() {
  return (
    <>
      <Header />
      <main>
        {/* TODO(photo): Beau to supply an actual architectural wall protection corridor/installation photo (rails, guards, sheets, decorative protection) to replace the CSN Pharma hero. */}
        <PageHero
          visual="photo"
          backgroundPhoto={sitePhotos.systems.wallProtection}
          eyebrow="ARCHITECTURAL WALL PROTECTION"
          title="Architectural wall protection for demanding environments"
          subtitle={heroIntro}
          compact
          quickLinksTitle="Related Products"
          quickLinks={[
            { label: product("hygienic-cladding").shortName, href: product("hygienic-cladding").route },
            { label: product("architectural-specialties").shortName, href: product("architectural-specialties").route },
            { label: product("frl-decorative").shortName, href: product("frl-decorative").route },
            { label: "Explore All Products", href: "/systems" },
          ]}
        />

        <SystemOverview overview={systemOverviews["wall-protection"]} />

        {/* Products */}
        <section className="scroll-mt-28 bg-white py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-[1fr_340px] gap-12 lg:gap-16 items-start mb-14">
              <div className="max-w-2xl">
                <span className="text-sm font-medium text-[#64A70B] tracking-wider uppercase mb-4 block">Manufacturer Partners</span>
                <h2 className="text-3xl md:text-4xl font-semibold text-[#0f172a] tracking-tight mb-4">Established manufacturers. Expanded product possibilities.</h2>
                <p className="text-gray-600 leading-relaxed font-normal">
                  We work with Construction Specialties and Inpro, selecting products to suit the specification, architectural design, budget and maintenance needs of each project.
                </p>
                <p className="mt-4 text-sm text-gray-600">
                  Expansion joint covers, entrance mats and cubicle curtain tracks are listed under{" "}
                  <Link href={product("architectural-specialties").route} className="font-medium text-[#005EB8] hover:underline">Architectural Specialties</Link>.
                </p>
              </div>
              {/* TODO(photo): Replace CSN Pharma image with a relevant C/S or Inpro installation. */}
              <SitePhoto
                photo={sitePhotos.systems.wallProtectionProducts}
                overlay="gradient"
                className="shadow-[0_22px_60px_-36px_rgba(15,23,42,0.28)]"
              />
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              {products.map((product) => (
                <div
                  key={product.manufacturer}
                  className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_22px_70px_-50px_rgba(15,23,42,0.34)] md:p-7"
                >
                  <div className="mb-6 grid gap-5">
                    <div className="flex flex-wrap items-center gap-4">
                      {product.logoSrc ? (
                        <div className="relative h-20 w-32 shrink-0 rounded-xl border border-slate-100 bg-white p-3 shadow-[0_12px_34px_-28px_rgba(15,23,42,0.45)]">
                          <Image
                            src={product.logoSrc}
                            alt={`${product.manufacturer} logo`}
                            fill
                            sizes="128px"
                            className="object-contain object-center p-3"
                          />
                        </div>
                      ) : null}
                      <div>
                        <h3 className="text-2xl font-semibold tracking-tight text-[#0f172a]">
                          <Link href={product.href} className="transition-colors hover:text-[#64A70B]">
                            {product.manufacturer}
                          </Link>
                        </h3>
                        <span className="mt-2 inline-flex rounded-full bg-[#005EB8] px-3 py-1 text-xs font-semibold text-white">{product.relationship}</span>
                      </div>
                    </div>
                  </div>

                  <ul className="border-y border-slate-200/80">
                    {product.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 border-b border-slate-200/70 py-3.5 last:border-b-0">
                        <svg className="mt-1 h-4 w-4 shrink-0 text-[#64A70B]" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 20 20" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="m5 10 3 3 7-7" />
                        </svg>
                        <span className="text-sm leading-relaxed text-slate-700">{item}</span>
                      </li>
                    ))}
                  </ul>

                </div>
              ))}
            </div>
            <SystemProjectsList
                  productId="wall-protection"
              systemName={wallProtectionProjects.name}
              projectSlugs={wallProtectionProjects.slugs}
              className="mt-12"
            />
          </div>
        </section>

        {/* Applications */}
        <section className="scroll-mt-28 bg-[#f8fafc] py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div>
                <span className="text-sm font-medium text-[#64A70B] tracking-wider uppercase mb-4 block">Applications</span>
                <h2 className="text-3xl md:text-4xl font-semibold text-[#0f172a] tracking-tight mb-6">Where architectural wall protection is used</h2>
                <ul className="space-y-4">
                  {applications.map((app) => (
                    <li key={app} className="flex items-baseline gap-3">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#005EB8]" aria-hidden="true" />
                      <span className="text-base font-medium leading-relaxed text-[#0f172a] md:text-lg">{app}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="brand-blue-surface rounded-2xl p-10">
                <h3 className="text-xl font-semibold text-white mb-4">Selecting the right wall protection product</h3>
                <p className="text-white/70 leading-relaxed text-sm mb-6">
                  Product selection extends beyond appearance and initial cost. Impact resistance, material compatibility, specification requirements, regional availability and long-term maintenance all play an important role. We work with project teams and facility operators to evaluate these considerations and identify suitable products for each environment.
                </p>
                <Link href="/resources" className="inline-flex items-center gap-2 text-[#9BCB4A] text-sm font-medium hover:gap-3 transition-all">
                  Explore the Knowledge Centre
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
            <RelatedHealthcareResources
              slugs={[
                "impact-protection-healthcare-corridors",
                "crash-rails-corner-guards-corridor-protection",
                "healthcare-wall-finish-selection-guide",
                "acrovyn-vs-inpro",
              ]}
              className="mt-12"
            />
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
