import { pageMetadata } from "@/app/lib/metadata";
import type { Metadata } from "next";
import { product } from "@/app/data/products";
import Link from "next/link";
import { Header, Footer, PageHero, SystemOverview, SystemProjectsList } from "@/app/components";
import { sitePhotos } from "@/app/data/site-photos";
import { systemOverviews } from "@/app/data/system-overviews";
import { systemProjects } from "@/app/data/system-projects";
import { isVisible } from "@/app/lib/visibility";

const wetWallProjects = systemProjects["wet-wall"];

// Copy: reviews/products.md §14 — proposed; detailed page not yet reviewed by Beau.
// Confirm Avonite sourcing, installation requirements, documentation and relationship before publication.
const proposal = {
  confirmed: false,
  description: "Solid surface wet wall solutions for healthcare, institutional and commercial washrooms, showers and bathing areas, selected to meet project-specific design and maintenance requirements.",
};
const heroIntro = isVisible(proposal) ? proposal.description : product("wet-wall").description;

export const metadata: Metadata = pageMetadata("/systems/wet-wall", {
  title: "Solid Surface Wet Wall Systems | FRP Installations Inc. | Wall Protection Solutions",
  description: heroIntro,
});

export default function WetWallPage() {
  return (
    <>
      <Header />
      <main>
        {/* TODO(photo): Owner action — supply verified photos or manufacturer-approved images showing system construction and joint/transition details; confirm projects actually using the specified solid surface system. */}
        <PageHero
          awaitingConfirmation={isVisible(proposal)}
          visual="photo"
          backgroundPhoto={sitePhotos.systems.wetWall}
          eyebrow="SOLID SURFACE WET WALL SYSTEMS"
          title="Solid surface wet wall systems"
          subtitle={heroIntro}
          quickLinksTitle="Related Products"
          quickLinks={[
            { label: product("hygienic-cladding").shortName, href: product("hygienic-cladding").route },
            { label: product("washroom").shortName, href: product("washroom").route },
            { label: product("frp").shortName, href: product("frp").route },
            { label: "Explore All Products", href: "/systems" },
          ]}
        />

        <SystemOverview overview={systemOverviews["wet-wall"]} />

        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl">
              <Link href="/wall-protection/manufacturers/avonite" className="mb-4 block text-sm font-medium uppercase tracking-wider text-[#64A70B] transition-colors hover:text-[#005EB8]">
                Avonite Wet Walls
              </Link>
              <h2 className="text-3xl md:text-4xl font-semibold text-[#0f172a] tracking-tight mb-6">Avonite Wet Walls</h2>
              <p className="text-gray-600 leading-relaxed font-normal mb-6">
                Hygienic wall cladding can also be suitable for shower wet walls when specified and installed as an appropriate complete wet-area assembly.{" "}
                <Link href={product("hygienic-cladding").route} className="font-medium text-[#005EB8] hover:underline">{product("hygienic-cladding").name}</Link>
              </p>
              <SystemProjectsList
                  productId="wet-wall"
                systemName={wetWallProjects.name}
                projectSlugs={wetWallProjects.slugs}
                className="mt-8"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
