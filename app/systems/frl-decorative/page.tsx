import PreviewBadge from "@/app/components/PreviewBadge";
import { pageMetadata } from "@/app/lib/metadata";
import type { Metadata } from "next";
import { product } from "@/app/data/products";
import Link from "next/link";
import { Header, Footer, PageHero, RelatedHealthcareResources, SystemOverview, SystemProjectsList } from "@/app/components";
import { sitePhotos } from "@/app/data/site-photos";
import { systemOverviews } from "@/app/data/system-overviews";
import { systemProjects } from "@/app/data/system-projects";
import { isVisible } from "@/app/lib/visibility";

const frlProjects = systemProjects["frl-decorative"];

// Copy: reviews/products.md §11 — proposed; detailed page not yet reviewed by Beau.
const proposal = {
  confirmed: false,
  description: "Decorative wall panels combining architectural design flexibility with durable, easily maintained interior finishes for healthcare, institutional and commercial environments.",
};
const heroIntro = isVisible(proposal) ? proposal.description : product("frl-decorative").description;

export const metadata: Metadata = pageMetadata("/systems/frl-decorative", {
  title: "FRL & Decorative Wall Panels | FRP Installations Inc. | Wall Protection Solutions",
  description: heroIntro,
});

// Relationship badges and product lines: confirm with Beau (BEAU_CONFIRMATIONS §C).
const systems = [
  {
    name: "Panolam Surface Systems — FRL",
    href: "/wall-protection/manufacturers/panolam",
    relationship: "Distributor",
    description: "FRL (Fiber Reinforced Laminate) wall panels. Panolam FRL offers 400+ colour and pattern options.",
    highlights: [] as string[],
    confirmed: true,
  },
  {
    name: "Formica HardStop",
    href: "/wall-protection/manufacturers/formica",
    relationship: "Supplier",
    description: "HardStop wall panels from Formica.",
    highlights: [] as string[],
    confirmed: true,
  },
  {
    name: "Marlite Decorative Lines",
    href: "/wall-protection/manufacturers/marlite",
    relationship: "Supplier",
    description: "Marlite Induro, Symmetrix and Artizan Max decorative panels.",
    highlights: [] as string[],
    confirmed: false,
  },
  {
    name: "Graphic / Custom Wall Products",
    href: product("wall-protection").route,
    relationship: "Multiple manufacturers",
    description: "Custom imagery or patterns for public-facing spaces.",
    highlights: ["Acrovyn by Design (Construction Specialties)", "Inpro Aspex custom graphics", "Valto Varietex decorative FRP"],
    confirmed: true,
  },
].filter(isVisible);

export default function FRLDecorativePage() {
  return (
    <>
      <Header />
      <main>
        {/* TODO(photo): Owner action — choose confirmed FRL installations and relevant decorative finishes (manufacturer-approved images where needed); verify project names and captions. */}
        <PageHero
          awaitingConfirmation={isVisible(proposal)}
          visual="photo"
          backgroundPhoto={sitePhotos.systems.frl}
          eyebrow="FRL & DECORATIVE WALL PANELS"
          title="FRL & Decorative Wall Panels"
          subtitle={heroIntro}
          quickLinksTitle="Related Products"
          quickLinks={[
            { label: product("frp").shortName, href: product("frp").route },
            { label: product("wall-protection").shortName, href: product("wall-protection").route },
            { label: product("hygienic-cladding").shortName, href: product("hygienic-cladding").route },
            { label: "Explore All Products", href: "/systems" },
          ]}
        />

        <SystemOverview overview={systemOverviews["frl-decorative"]} />

        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="mb-14 max-w-3xl">
              <h2 className="text-3xl md:text-4xl font-semibold text-[#0f172a] tracking-tight">Products we supply &amp; install</h2>
            </div>
            <div className="space-y-12">
              {systems.map((system, index) => (
                <div key={system.name} className={`grid lg:grid-cols-2 gap-10 items-start ${index > 0 ? "pt-12 border-t border-gray-200" : ""}`}>
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <h3 className="text-xl font-semibold text-[#0f172a]">
                        <Link href={system.href} className="transition-colors hover:text-[#64A70B]">
                          {system.name} {!system.confirmed && <PreviewBadge />}
                        </Link>
                      </h3>
                      <span className="px-3 py-1 bg-[#005EB8]/10 text-[#64A70B] text-xs font-medium rounded-full">{system.relationship}</span>
                    </div>
                    <p className="text-gray-600 leading-relaxed font-normal">{system.description}</p>
                  </div>
                  {system.highlights.length > 0 && <div className="rounded-xl border border-gray-100 bg-[#f8fafc] p-6">
                    <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-4">Includes</div>
                    <ul className="space-y-3">
                      {system.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-3">
                          <svg className="w-5 h-5 text-[#64A70B] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <span className="text-gray-600 text-sm">{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>}
                </div>
              ))}
            </div>
            <SystemProjectsList
                  productId="frl-decorative"
              systemName={frlProjects.name}
              projectSlugs={frlProjects.slugs}
              className="mt-12"
            />
            <RelatedHealthcareResources
              slugs={[
                "decorative-vs-hygienic-wall-systems",
                "frp-vs-frl",
                "healthcare-wall-finish-selection-guide",
                "wall-protection-transitions-adjacent-finishes",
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
