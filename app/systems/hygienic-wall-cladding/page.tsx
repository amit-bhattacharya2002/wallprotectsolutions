import { pageMetadata } from "@/app/lib/metadata";
import type { Metadata } from "next";
import { product } from "@/app/data/products";
import Link from "next/link";
import { Header, Footer, PageHero, RelatedHealthcareResources, SystemOverview, SystemProjectsList } from "@/app/components";
import { sitePhotos } from "@/app/data/site-photos";
import { systemOverviews } from "@/app/data/system-overviews";
import { systemProjects } from "@/app/data/system-projects";

const hygienicProjects = systemProjects["hygienic-wall-cladding"];

// Copy: reviews/search.md §6 (newer) and reviews/products.md §9.
const heroIntro =
  "We supply and install hygienic wall cladding products designed for environments requiring durable, cleanable and moisture-resistant surfaces. Applications include healthcare facilities, commercial kitchens, pharmaceutical manufacturing, laboratories and food processing facilities.";

export const metadata: Metadata = pageMetadata("/systems/hygienic-wall-cladding", {
  title: "Hygienic Wall Cladding | FRP Installations Inc. | Wall Protection Solutions",
  description: heroIntro,
});

// Relationship badges: confirm training, approved installer and supplier status before publication.
const systems = [
  {
    name: "Altro Whiterock",
    href: "/wall-protection/manufacturers/altro",
    relationship: "Altro-trained and approved installer",
    description: "Hygienic cladding with weldable joints and thermoformable corners. Applications may include procedure rooms, endoscopy, sterile processing, clinical support spaces, hand hygiene locations, washrooms and showers, where specified.",
  },
  {
    name: "Altro Puraguard",
    href: "/wall-protection/manufacturers/altro",
    relationship: "",
    description: "Trim-finished PVC wall cladding. It is not weldable. Use in suitable applications where a trim-finished, cleanable surface meets the project requirements.",
  },
  {
    name: "Altro Tegulis",
    href: "/wall-protection/manufacturers/altro",
    relationship: "",
    description: "Tile-inspired decorative hygienic wall cladding. Include suitable washroom, bathing and long-term care applications; verify specific product variants and installation requirements.",
  },
  {
    name: "True North",
    href: "/wall-protection/manufacturers/true-north",
    relationship: "",
    description: "Weldable and thermoformable hygienic cladding. Present as another option for suitable applications, including value engineering when engaged and where project requirements and approvals permit.",
  },
];

export default function HygienicWallCladdingPage() {
  return (
    <>
      <Header />
      <main>
        {/* TODO(photo): Owner action — clinical hero photo; individual product/installation photographs. */}
        <PageHero
          visual="photo"
          backgroundPhoto={sitePhotos.systems.hygienic}
          eyebrow="HYGIENIC WALL CLADDING"
          title="Hygienic wall cladding for demanding environments"
          subtitle={heroIntro}
          quickLinksTitle="Related Products"
          quickLinks={[
            { label: product("wall-protection").shortName, href: product("wall-protection").route },
            { label: product("wet-wall").shortName, href: product("wet-wall").route },
            { label: product("frp").shortName, href: product("frp").route },
            { label: "Explore All Products", href: "/systems" },
          ]}
        />

        <SystemOverview overview={systemOverviews["hygienic-wall-cladding"]} />

        {/* Systems */}
        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="mb-14 max-w-2xl">
              <span className="text-sm font-medium text-[#64A70B] tracking-wider uppercase mb-4 block">Products We Supply &amp; Install</span>
              <h2 className="text-3xl md:text-4xl font-semibold text-[#0f172a] tracking-tight mb-4">The right product for the clinical environment</h2>
              <p className="text-gray-500 leading-relaxed font-normal text-base md:text-lg">
                Hygienic cladding can be suitable for shower wet walls when specified and installed as an appropriate complete wet-area assembly; solid surface is another option.{" "}
                <Link href={product("wet-wall").route} className="font-medium text-[#005EB8] hover:underline">Wet Wall Systems</Link>
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {systems.map((system) => (
                <div key={system.name} className="rounded-2xl border border-gray-200 p-7">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <h3 className="text-2xl font-semibold text-[#0f172a]">
                      <Link href={system.href} className="transition-colors hover:text-[#64A70B]">
                        {system.name}
                      </Link>
                    </h3>
                    {system.relationship && (
                      <span className="px-3 py-1 bg-[#005EB8]/10 text-[#64A70B] text-xs font-medium rounded-full">{system.relationship}</span>
                    )}
                  </div>
                  <p className="text-gray-600 leading-relaxed font-normal">{system.description}</p>
                </div>
              ))}
            </div>
            <SystemProjectsList
                  productId="hygienic-cladding"
              systemName={hygienicProjects.name}
              projectSlugs={hygienicProjects.slugs}
              className="mt-12"
            />
            <RelatedHealthcareResources
              slugs={[
                "healthcare-sink-splash-zones",
                "operating-room-surface-considerations",
                "clean-utility-vs-soiled-utility-surface-considerations",
                "welded-hygienic-wall-systems-worth-cost",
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
