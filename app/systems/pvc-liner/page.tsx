import { pageMetadata } from "@/app/lib/metadata";
import type { Metadata } from "next";
import { product } from "@/app/data/products";
import Link from "next/link";
import { Header, Footer, PageHero, SitePhoto, SystemOverview, SystemProjectsList } from "@/app/components";
import { sitePhotos } from "@/app/data/site-photos";
import { systemOverviews } from "@/app/data/system-overviews";
import { systemProjects } from "@/app/data/system-projects";

const pvcProjects = systemProjects["pvc-liner"];

// Copy: reviews/products.md §12 (verbatim).
const heroIntro =
  "Interlocking PVC liner panels designed for industrial, agricultural, food processing and washdown environments requiring durable, moisture-resistant and easily maintained surfaces.";

export const metadata: Metadata = pageMetadata("/systems/pvc-liner", {
  title: "PVC Liner Systems | FRP Installations Inc. | Wall Protection Solutions",
  description: heroIntro,
});

const manufacturers = [
  { label: "Octaform", href: "/wall-protection/manufacturers/octaform" },
  { label: "Clean 16", href: "/wall-protection/manufacturers/clean-16" },
  { label: "EZ Liner", href: "/wall-protection/manufacturers/ez-liner" },
  { label: "AG-Tuf", href: "/wall-protection/manufacturers/ag-tuf" },
  { label: "DelPro", href: "/wall-protection/manufacturers/delpro" },
];

const applications = [
  "Agricultural and livestock buildings",
  "Food processing and packing",
  "Commercial car washes",
  "Industrial utility and maintenance spaces",
  "Breweries and wineries",
  "Frequent washdown environments",
];

export default function PVCLinerPage() {
  return (
    <>
      <Header />
      <main>
        {/* TODO(photo): Prioritize Optimi and Castlerock photos; replace hero and 101–6470 201 Street photo with verified PVC liner installations. */}
        <PageHero
          visual="photo"
          backgroundPhoto={sitePhotos.systems.pvcLiner}
          eyebrow="PVC LINER SYSTEMS"
          title="Durable PVC wall and ceiling liner systems"
          subtitle={heroIntro}
          quickLinksTitle="Related Products"
          quickLinks={[
            { label: product("frp").shortName, href: product("frp").route },
            { label: product("stainless").shortName, href: product("stainless").route },
            { label: product("hygienic-cladding").shortName, href: product("hygienic-cladding").route },
            { label: "Explore All Products", href: "/systems" },
          ]}
        />

        <SystemOverview overview={systemOverviews["pvc-liner"]} />

        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div>
                <span className="text-sm font-medium text-[#64A70B] tracking-wider uppercase mb-4 block">Manufacturers</span>
                <h2 className="text-3xl font-semibold text-[#0f172a] tracking-tight mb-8">Manufacturers / product lines</h2>
                <div className="space-y-3">
                  {manufacturers.map((m) => (
                    <Link key={m.href} href={m.href} className="flex items-start gap-3 bg-[#f8fafc] border border-gray-100 rounded-xl px-5 py-3 transition-colors hover:border-[#64A70B]">
                      <div className="w-2 h-2 rounded-full bg-[#005EB8] flex-shrink-0 mt-1.5" />
                      <span className="text-gray-700 text-sm">{m.label}</span>
                    </Link>
                  ))}
                </div>
                <SystemProjectsList
                  productId="pvc-liner"
                  systemName={pvcProjects.name}
                  projectSlugs={pvcProjects.slugs}
                  className="mt-8"
                />
              </div>
              <div>
                <SitePhoto photo={sitePhotos.systems.pvcLinerSecondary} overlay="gradient" className="mb-8 shadow-[0_22px_60px_-36px_rgba(15,23,42,0.28)]" />
                <span className="text-sm font-medium text-[#64A70B] tracking-wider uppercase mb-4 block">Applications</span>
                <h2 className="text-3xl font-semibold text-[#0f172a] tracking-tight mb-8">Where PVC liner systems are used</h2>
                <div className="space-y-3">
                  {applications.map((app) => (
                    <div key={app} className="flex items-start gap-3 border border-gray-200 rounded-xl px-5 py-3">
                      <div className="w-2 h-2 rounded-full bg-[#005EB8] flex-shrink-0 mt-1.5" />
                      <span className="text-gray-700 text-sm">{app}</span>
                    </div>
                  ))}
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
