import { pageMetadata } from "@/app/lib/metadata";
import type { Metadata } from "next";
import { products, type ProductId } from "@/app/data/products";
import { Footer, Header, PageHero } from "@/app/components";
import Link from "next/link";
import { sitePhotos } from "@/app/data/site-photos";

// Copy: reviews/products.md §7 (verbatim). Directory rows read from app/data/products.ts.
const heroIntro =
  "We provide interior protection products, hygienic wall cladding and architectural specialties for healthcare, institutional and commercial environments across British Columbia and beyond.";

export const metadata: Metadata = pageMetadata("/systems", {
  title: "Architectural Wall Protection & Specialty Products | FRP Installations Inc. | Wall Protection Solutions",
  description: heroIntro,
});

const tags: Record<ProductId, string[]> = {
  "wall-protection": ["Acrovyn", "Inpro", "Ricochet"],
  "hygienic-cladding": ["Altro Whiterock", "Puraguard", "True North"],
  "frl-decorative": ["Panolam FRL", "HardStop", "400+ Colours"],
  stainless: ["Custom Fabrication", "Corner Guards", "Wall End Caps"],
  frp: ["Glasbord", "Exceliner", "Glasliner"],
  "wet-wall": ["Avonite", "Solid Surface"],
  "architectural-specialties": ["Expansion Joints", "Entrance Mats", "Cubicle Tracks"],
  washroom: ["Toilet Partitions", "Grab Bars", "Dispensers"],
  "pvc-liner": ["Octaform", "Clean 16", "Agricultural"],
};

const systems = products.map((p, i) => ({
  number: String(i + 1).padStart(2, "0"),
  name: p.name,
  href: p.route,
  description: p.description,
  tags: tags[p.id],
}));

export default function SystemsPage() {
  return (
    <>
      <Header />
      <main>
        {/* TODO(photo): Owner Action Required — replace the hero with a representative healthcare project. */}
        <PageHero
          visual="photo"
          backgroundPhoto={sitePhotos.systems.wallProtectionProducts}
          eyebrow="OUR PRODUCTS"
          title="Architectural Wall Protection & Specialty Products"
          subtitle={heroIntro}
          subtitleClassName="text-lg md:text-xl"
          breadcrumb="Products Overview"
          quickLinksTitle="Products"
          quickLinks={products.map((p) => ({ label: p.shortName, href: p.route }))}
        />

        {/* Systems list */}
        <section className="section-shell bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <p className="text-gray-500 leading-relaxed font-normal text-base md:text-lg">
                We select products based on application, architectural intent, performance, budget and long-term maintenance requirements. Our established manufacturer relationships allow us to recommend solutions suited to each facility.
              </p>
            </div>
            <div className="border-t border-gray-200">
              {systems.map((system) => (
                <Link
                  key={system.number}
                  href={system.href}
                  className="group relative block px-4 py-10 md:py-12 border-b border-gray-200 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-[#005EB8] -translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-out" />
                  <div className="relative z-10 grid gap-4 md:grid-cols-12 md:gap-8 items-start">
                    <div className="md:col-span-1">
                      <span className="text-sm text-gray-400 group-hover:text-white/60 font-medium transition-colors duration-300">
                        {system.number}
                      </span>
                    </div>
                    <div className="md:col-span-3">
                      <h3 className="text-xl md:text-2xl font-semibold text-[#0f172a] group-hover:text-white transition-colors duration-300 tracking-tight">
                        {system.name}
                      </h3>
                    </div>
                    <div className="md:col-span-5">
                      <p className="text-gray-600 group-hover:text-white/70 leading-relaxed font-normal transition-colors duration-300 text-sm md:text-base">
                        {system.description}
                      </p>
                    </div>
                    <div className="md:col-span-2">
                      <div className="flex flex-wrap gap-1.5">
                        {system.tags.slice(0, 3).map((tag) => (
                          <span key={tag} className="px-2 py-1 bg-gray-100 group-hover:bg-white/10 text-gray-500 group-hover:text-white/60 rounded text-xs transition-colors duration-300">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="md:col-span-1 flex justify-end">
                      <div className="w-10 h-10 rounded-full border border-gray-200 group-hover:border-white/30 flex items-center justify-center transition-all duration-300">
                        <svg className="w-4 h-4 text-gray-500 group-hover:text-white group-hover:translate-x-1 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </div>
                    </div>
                  </div>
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
