import { pageMetadata } from "@/app/lib/metadata";
import type { Metadata } from "next";
import { product } from "@/app/data/products";
import { Header, Footer, PageHero, SystemOverview, SystemProjectsList } from "@/app/components";
import Link from "next/link";
import { sitePhotos } from "@/app/data/site-photos";
import { systemOverviews } from "@/app/data/system-overviews";
import { systemProjects } from "@/app/data/system-projects";

const stainlessProjects = systemProjects["stainless-protection"];

// Copy: reviews/products.md §13 (verbatim).
const heroIntro =
  "Custom-fabricated stainless steel wall cladding, corner guards, wall end caps and specialty protection products for healthcare, commercial kitchens, food processing and industrial environments.";

export const metadata: Metadata = pageMetadata("/systems/stainless-protection", {
  title: "Stainless Steel Wall Protection | FRP Installations Inc. | Wall Protection Solutions",
  description: heroIntro,
});

const products = [
  "Stainless steel corner guards and wall end caps",
  "Full-height and partial-height cladding",
  "Custom trims and transitions",
  "Stainless steel crash rails and wall bumpers",
  "Custom-fabricated impact and equipment protection",
  "Custom fabrication to specification",
];
const applications = [
  "Hospitals and healthcare facilities",
  "Sterile processing departments",
  "Commercial and hospital kitchens",
  "Pharmaceutical manufacturing",
  "Food processing",
  "Industrial and washdown environments",
  "Commercial architectural interiors",
];

export default function StainlessProtectionPage() {
  return (
    <>
      <Header />
      <main>
        {/* TODO(photo): Prioritize Mission Hospital kitchen and CapU installation photographs (stainless cladding, wall bumpers, fabrication details). Verify other project photographs and captions. Mission Hospital Kitchen and CapU records do not exist yet (Phase 5 deferred records). */}
        <PageHero
          visual="photo"
          backgroundPhoto={sitePhotos.systems.stainless}
          eyebrow="STAINLESS STEEL WALL PROTECTION"
          title="Custom stainless steel wall protection"
          subtitle={heroIntro}
          quickLinksTitle="Related Products"
          quickLinks={[
            { label: product("wall-protection").shortName, href: product("wall-protection").route },
            { label: product("frp").shortName, href: product("frp").route },
            { label: "Explore All Products", href: "/systems" },
            { label: "Request a Quote", href: "/quote" },
          ]}
        />

        <SystemOverview overview={systemOverviews["stainless-protection"]} />

        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div>
                <span className="text-sm font-medium text-[#64A70B] tracking-wider uppercase mb-4 block">Products</span>
                <h2 className="text-3xl font-semibold text-[#0f172a] tracking-tight mb-6">Custom local fabrication</h2>
                <div className="space-y-3 mb-0">
                  {products.map((p) => (
                    <div key={p} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-[#64A70B] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-600">{p}</span>
                    </div>
                  ))}
                </div>
                <SystemProjectsList
                  productId="stainless"
                  systemName={stainlessProjects.name}
                  projectSlugs={stainlessProjects.slugs}
                  className="mt-8"
                />
              </div>
              <div>
                <span className="text-sm font-medium text-[#64A70B] tracking-wider uppercase mb-4 block">Applications</span>
                <h2 className="text-3xl font-semibold text-[#0f172a] tracking-tight mb-6">Applications</h2>
                <div className="space-y-3">
                  {applications.map((app) => (
                    <div key={app} className="flex items-start gap-3 bg-[#f8fafc] border border-gray-100 rounded-xl px-5 py-3">
                      <div className="w-2 h-2 rounded-full bg-[#005EB8] flex-shrink-0 mt-1.5" />
                      <span className="text-gray-700 text-sm">{app}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-[#f8fafc] py-14 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <h2 className="text-2xl font-semibold tracking-tight text-[#0f172a] md:text-3xl">
                  Planning a stainless steel protection package?
                </h2>
                <p className="mt-3 text-gray-600 leading-relaxed">
                  We coordinate custom fabrication, product procurement and professional installation alongside architectural wall protection, hygienic cladding and other specialty products.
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
