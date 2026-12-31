import { getCitiesByRegion } from "@/app/data/cities";
import { pageMetadata } from "@/app/lib/metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { Header, Footer, PageHero, SitePhoto, ServiceAreasDirectory } from "@/app/components";
import Credentials from "@/app/components/Credentials";
import { sitePhotos } from "@/app/data/site-photos";

// Copy: reviews/service-areas.md (Dec 10, 2026). Stats: DECISIONS.md (health-regions, primary-care, construction-years, bonding).
const heroIntro =
  "Specializing in the supply and installation of architectural wall protection, hygienic wall cladding, washroom accessories, toilet partitions and architectural specialty products. We support healthcare, institutional, commercial and industrial projects across British Columbia and beyond.";

const productScope =
  "Wall and door protection, hygienic cladding, FRP wall and ceiling panels, FRL and decorative wall panels, stainless steel protection, PVC liners, wet walls, washroom accessories and toilet partitions, expansion joint covers, entrance mats, cubicle curtain tracks and other architectural specialties.";

export const metadata: Metadata = pageMetadata("/city", {
  title: "Service Areas | Serving British Columbia and Beyond | FRP Installations Inc.",
  description: heroIntro,
});

export default function ServiceAreasPage() {
  return (
    <>
      <Header />
      <main>
        {/* TODO(photo): Beau to supply a representative regional hero (service-areas.md §5); current image kept. */}
        <PageHero
          visual="photo"
          backgroundPhoto={sitePhotos.pages.city}
          title="Serving British Columbia and Beyond"
          subtitle={heroIntro}
          breadcrumb="Service Areas"
          quickLinksTitle="Explore"
          quickLinks={[
            { label: "Healthcare Experience", href: "/healthcare" },
            { label: "Products & Systems", href: "/systems" },
            { label: "Projects", href: "/projects" },
            { label: "Contact", href: "/contact" },
          ]}
          fullHeight={false}
        />

        <section className="border-b border-slate-200/80 bg-white py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
              {/* TODO(photo): replace repeated imagery with a regional installation photo (Beau). */}
              <SitePhoto
                photo={sitePhotos.pages.city}
                overlay="gradient"
                className="shadow-[0_22px_60px_-36px_rgba(15,23,42,0.28)]"
              />
              <div className="sticky-side">
                <span className="mb-3 block text-sm font-medium uppercase tracking-[0.16em] text-[#64A70B]">
                  British Columbia and beyond
                </span>
                <h2 className="mb-4 text-2xl font-semibold tracking-tight text-[#0f172a] md:text-3xl">
                  Based in British Columbia. Equipped to work beyond.
                </h2>
                <p className="text-base leading-relaxed text-gray-600">
                  From major hospital projects to smaller commercial renovations, we coordinate materials, transportation, manpower and installation to meet the needs of projects across the province and beyond.
                </p>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Product scope</p>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{productScope}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#10233F] py-8" aria-label="Company credentials">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <Credentials ids={["health-regions", "primary-care", "construction-years", "bonding"]} />
          </div>
        </section>

        {/* Cities by Region */}
        <section className="section-shell-lg bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-[1fr_340px] gap-12 lg:gap-16 items-start mb-16">
              <div className="max-w-2xl">
                <span className="eyebrow">Find your city</span>
                <h2 className="section-title mb-5">
                  Service areas across British Columbia
                </h2>
                <p className="section-lead">
                  Search by city or filter by region. Listed cities are locations we serve; they do not indicate a local office or permanent crew.
                </p>
              </div>
              <SitePhoto
                photo={sitePhotos.pages.citySecondary}
                overlay="gradient"
                className="shadow-[0_22px_60px_-36px_rgba(15,23,42,0.28)]"
              />
            </div>
            <ServiceAreasDirectory citiesByRegion={getCitiesByRegion()} />
          </div>
        </section>

        <section className="border-b border-slate-200 bg-[#f8fafc] py-12 lg:py-16">
          <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
            <h2 className="text-2xl font-semibold tracking-tight text-[#0f172a] md:text-3xl">Don&rsquo;t see your project location?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-600">
              We work throughout British Columbia and welcome project inquiries beyond the province. Contact our team to discuss your project location, scope and installation requirements.
            </p>
            <Link href="/contact" className="mt-8 inline-flex items-center justify-center bg-[#005EB8] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#004A91]">
              Discuss Your Project
            </Link>
          </div>
        </section>

        <section className="section-shell-lg section-shell-dark brand-blue-surface">
          <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
            <h2 className="mb-6 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Specialized expertise. Wherever your project takes us.
            </h2>
            <p className="mx-auto mb-10 max-w-2xl font-normal text-white/80">
              From preliminary budgets and product selection to procurement, installation and project closeout, we help coordinate architectural protection and specialty packages for projects across British Columbia and beyond.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/quote" className="inline-flex items-center justify-center bg-white px-7 py-3.5 text-sm font-semibold text-[#0f172a] transition-colors hover:bg-[#9BCB4A]">
                Request a Quote
              </Link>
              <Link href="/contact" className="inline-flex items-center justify-center border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10">
                Discuss a Project
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
