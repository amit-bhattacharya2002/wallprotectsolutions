import { pageMetadata } from "@/app/lib/metadata";
import type { Metadata } from "next";
import { product } from "@/app/data/products";
import { Header, Footer, PageHero, SitePhoto, SystemOverview, SystemProjectsList } from "@/app/components";
import Link from "next/link";
import { sitePhotos } from "@/app/data/site-photos";
import { systemOverviews } from "@/app/data/system-overviews";
import { systemProjects } from "@/app/data/system-projects";

const architecturalProjects = systemProjects["architectural-specialties"];

// Copy: reviews/products.md §15 (verbatim).
const heroIntro =
  "Specialized architectural products supporting building functionality, accessibility, patient privacy and long-term facility performance. Coordinated product procurement and professional installation through established manufacturer relationships.";

export const metadata: Metadata = pageMetadata("/systems/architectural-specialties", {
  title: "Architectural Specialties | FRP Installations Inc. | Wall Protection Solutions",
  description: heroIntro,
});

const items = [
  { name: "Expansion Joint Covers", description: "Interior and exterior floor, wall and ceiling joint covers, including seismic movement systems where specified and integration with adjacent finishes." },
  { name: "Entrance Mat Systems", description: "Recessed entrance mats, grids and surface-mounted systems designed to help manage dirt and moisture at building entrances." },
  { name: "Cubicle Curtain Tracks & Curtains", description: "Ceiling-mounted privacy track systems, curtains and custom configurations for healthcare and other institutional environments." },
  { name: "Door & Frame Protection", description: "Kick plates, door edge and face protection and frame protection products." },
];

export default function ArchitecturalSpecialtiesPage() {
  return (
    <>
      <Header />
      <main>
        {/* TODO(photo): Replace hero and 101–6470 201 Street photos with specific specialty installations; obtain product images for each card. */}
        <PageHero
          visual="photo"
          backgroundPhoto={sitePhotos.systems.architectural}
          eyebrow="ARCHITECTURAL SPECIALTIES"
          title="Architectural specialties for healthcare, institutional and commercial environments"
          subtitle={heroIntro}
          quickLinksTitle="Related Products"
          quickLinks={[
            { label: product("wall-protection").shortName, href: product("wall-protection").route },
            { label: product("washroom").shortName, href: product("washroom").route },
            { label: "Explore All Products", href: "/systems" },
            { label: "Request a Quote", href: "/quote" },
          ]}
        />

        <SystemOverview overview={systemOverviews["architectural-specialties"]} />

        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-[1fr_340px] gap-12 lg:gap-16 items-start mb-14">
              <div>
                <span className="text-sm font-medium text-[#64A70B] tracking-wider uppercase mb-4 block">Construction Specialties &amp; Inpro</span>
                <h2 className="text-3xl md:text-4xl font-semibold text-[#0f172a] tracking-tight mb-4">
                  Products we supply &amp; install
                </h2>
                <p className="text-gray-600 leading-relaxed font-normal">
                  See also{" "}
                  <Link href={product("washroom").route} className="font-medium text-[#005EB8] hover:underline">{product("washroom").name}</Link>.
                </p>
                <SystemProjectsList
                  productId="architectural-specialties"
                  systemName={architecturalProjects.name}
                  projectSlugs={architecturalProjects.slugs}
                  className="mt-8"
                />
              </div>
              <SitePhoto photo={sitePhotos.systems.architecturalSecondary} overlay="gradient" className="shadow-[0_22px_60px_-36px_rgba(15,23,42,0.28)]" />
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {items.map((item) => (
                <div key={item.name} className="p-8 border border-gray-200 rounded-xl hover:border-[#64A70B] transition-colors">
                  <h3 className="text-xl font-semibold text-[#0f172a] mb-4">{item.name}</h3>
                  <p className="text-gray-600 font-normal leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-[#f8fafc] py-14 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <h2 className="text-2xl font-semibold tracking-tight text-[#0f172a] md:text-3xl">
                  Planning your next architectural specialties package?
                </h2>
                <p className="mt-3 text-gray-600 leading-relaxed">
                  We support project teams with product selection, specification review, procurement and coordinated installation across healthcare, institutional and commercial construction.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row shrink-0">
                <Link href="/quote" className="btn-primary">
                  Request a Quote
                </Link>
                <Link href="/systems" className="btn-secondary">
                  Browse All Products
                </Link>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
