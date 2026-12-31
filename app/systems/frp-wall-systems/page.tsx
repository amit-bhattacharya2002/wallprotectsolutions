import PreviewBadge from "@/app/components/PreviewBadge";
import { pageMetadata } from "@/app/lib/metadata";
import type { Metadata } from "next";
import { product } from "@/app/data/products";
import { Header, Footer, PageHero, RelatedHealthcareResources, SitePhoto, SystemOverview, SystemProjectsList } from "@/app/components";
import Link from "next/link";
import { sitePhotos } from "@/app/data/site-photos";
import { systemOverviews } from "@/app/data/system-overviews";
import { systemProjects } from "@/app/data/system-projects";
import { services } from "@/app/data/services";
import { isVisible } from "@/app/lib/visibility";

const frpProjects = systemProjects["frp-wall-systems"];

// Copy: reviews/search.md §5 (hero; newer) and reviews/products.md §10.
const heroIntro =
  "FRP panels provide durable, moisture-resistant, easy-to-clean wall and ceiling finishes. Available in traditional smooth and textured finishes as well as decorative colours and patterns, FRP is suitable for a wide range of commercial, healthcare, institutional and industrial applications.";

export const metadata: Metadata = pageMetadata("/systems/frp-wall-systems", {
  title: "FRP Wall & Ceiling Panels | FRP Installations Inc. | Wall Protection Solutions",
  description: heroIntro,
});

const manufacturers = [
  { name: "Valto (formerly Crane Composites)", href: "/wall-protection/manufacturers/valto", products: "Glasbord and Varietex.", confirmed: true },
  { name: "Stabilit / Graham", href: "/wall-protection/manufacturers/stabilit-graham", products: "Exceliner and Glasliner.", confirmed: true },
  // Marlite: verify current FRP lines (search.md §5); lines hidden until confirmed.
  { name: "Marlite", href: "/wall-protection/manufacturers/marlite", products: "Standard FRP, Induro, Symmetrix and Artizan Max.", confirmed: false },
  { name: "Panolam", href: "/wall-protection/manufacturers/panolam", products: "Traditional FRP and decorative panel options.", confirmed: true },
  { name: "Nudo", href: "/wall-protection/manufacturers/nudo", products: "FRP wall and ceiling panel products.", confirmed: true },
];

const applications = [
  "Healthcare utility and support spaces",
  "Hospital kitchens and food preparation",
  "Commercial kitchens and restaurants",
  "Janitorial rooms",
  "Washrooms and change rooms",
  "Food processing",
  "Industrial and washdown",
  "Schools and institutional facilities",
  "Mechanical and service areas",
];

function CheckBullet() {
  return (
    <svg className="h-4 w-4 shrink-0 translate-y-0.5 text-[#64A70B]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
  );
}

export default function FRPWallSystemsPage() {
  return (
    <>
      <Header />
      <main>
        {/* TODO(photo): Beau to provide completed kitchen FRP, healthcare utility space, ceiling and decorative FRP photographs, plus trims/seams/transitions close-ups. Retain accurate Breathe Medical images only where FRP is verified. */}
        <PageHero
          visual="photo"
          backgroundPhoto={sitePhotos.systems.frp}
          eyebrow="FRP WALL & CEILING PANELS"
          title="Fibreglass Reinforced Plastic (FRP) Panels"
          subtitle={heroIntro}
          compact
          quickLinksTitle="Related Products"
          quickLinks={[
            { label: product("frl-decorative").shortName, href: product("frl-decorative").route },
            { label: product("hygienic-cladding").shortName, href: product("hygienic-cladding").route },
            { label: product("pvc-liner").shortName, href: product("pvc-liner").route },
            { label: "Explore All Products", href: "/systems" },
          ]}
        />

        <SystemOverview overview={systemOverviews["frp-wall-systems"]} />

        <section className="scroll-mt-28 bg-white py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="mb-4 block text-sm font-medium uppercase tracking-wider text-[#64A70B]">Manufacturers</span>
              <h2 className="mb-8 text-3xl font-semibold tracking-tight text-[#0f172a] text-balance md:text-4xl">
                FRP manufacturers
              </h2>
            </div>
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-start">
              {manufacturers.map((mfr) => (
                <div key={mfr.name} className="border-l-2 border-[#64A70B] pl-6">
                  <h3 className="mb-3 text-lg font-semibold text-[#0f172a]">
                    <Link href={mfr.href} className="transition-colors hover:text-[#64A70B]">
                      {mfr.name}
                    </Link>
                  </h3>
                  {isVisible(mfr) && (
                    <p className="flex items-baseline gap-3 text-sm leading-relaxed text-gray-600">
                      <CheckBullet />
                      <span className="text-pretty">{mfr.products} {!mfr.confirmed && <PreviewBadge />}</span>
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="scroll-mt-28 bg-[#f8fafc] py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-16 grid items-start gap-16 lg:grid-cols-2">
              <SitePhoto photo={sitePhotos.systems.frp} overlay="gradient" className="shadow-[0_22px_60px_-36px_rgba(15,23,42,0.28)]" />
              <div>
                <div className="brand-blue-surface rounded-xl p-8 lg:p-10">
                  <h3 className="mb-3 text-xl font-semibold text-white">Explore additional decorative wall finishes</h3>
                  <p className="mb-4 text-sm leading-relaxed text-white/70">
                    FRL and decorative wall panels expand the architectural possibilities with an extensive selection of colours, woodgrains and patterns. Panolam FRL offers over 400 colour and pattern options.
                  </p>
                  <Link href={product("frl-decorative").route} className="inline-flex items-center gap-2 text-sm font-medium text-[#9BCB4A] transition-all hover:gap-3">
                    View {product("frl-decorative").name}
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
                <SystemProjectsList
                  productId="frp"
                  systemName={frpProjects.name}
                  projectSlugs={frpProjects.slugs}
                  className="mt-8"
                />
              </div>
            </div>

            <div>
              <span className="mb-4 block text-sm font-medium uppercase tracking-wider text-[#64A70B]">Applications</span>
              <h2 className="mb-8 text-3xl font-semibold tracking-tight text-[#0f172a] text-balance md:text-4xl">
                Where FRP is commonly installed
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {applications.map((app) => (
                  <div key={app} className="flex items-start gap-3 rounded-xl border border-gray-100 bg-white px-5 py-3.5">
                    <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#005EB8]" />
                    <span className="text-sm leading-snug text-gray-700">{app}</span>
                  </div>
                ))}
              </div>
            </div>
            <RelatedHealthcareResources
              slugs={[
                "healthcare-sink-splash-zones",
                "frp-vs-frl",
                "altro-whiterock-vs-frp-healthcare",
                "healthcare-wall-finish-selection-guide",
              ]}
              className="mt-12"
            />
          </div>
        </section>

        <section className="section-shell mx-auto max-w-5xl px-6">
          <h2 className="section-title mb-4">FRP panel selection</h2>
          <p className="section-lead">FRP panels are normally installed using suitable adhesive. Rivets or mechanical fasteners may be available where specified or appropriate, but are not the usual installation method. Trims, mouldings, compatible sealants, edge and corner details, replacement materials and accessories are coordinated with the panels.</p>
          <p className="mt-5 text-slate-600">FRP is lightweight. Check the selected panel’s impact resistance, flexibility, chemical resistance and thermal and electrical properties against the project requirements. Suitability for wet areas depends on the complete assembly and intended exposure.</p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {services.map((s) => (
              <li key={s.href}><Link href={s.href} className="text-sm font-medium text-[#005EB8] hover:underline">{s.name}</Link></li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
