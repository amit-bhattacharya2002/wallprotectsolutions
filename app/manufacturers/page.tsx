import PreviewBadge from "@/app/components/PreviewBadge";
import { pageMetadata } from "@/app/lib/metadata";
import type { Metadata } from "next";
import { products } from "@/app/data/products";
import Image from "next/image";
import Link from "next/link";
import { Footer, Header, PageHero, SitePhoto } from "@/app/components";
import { manufacturerHref, manufacturers, proposedSuppliers } from "@/app/data/manufacturers";
import { sitePhotos } from "@/app/data/site-photos";

// Copy: reviews/manufacturers.md (verbatim where supplied).
const heroIntro =
  "We work with leading manufacturers of architectural wall protection, hygienic cladding and specialty interior systems. Our experience across multiple product lines allows us to recommend, supply and install the appropriate systems for each project’s specifications, performance requirements and budget.";

export const metadata: Metadata = pageMetadata("/manufacturers", {
  title: "Manufacturer Partners | FRP Installations Inc. | Wall Protection Solutions",
  description: heroIntro,
});

/** Category notes where the index has no manufacturer records (manufacturers.md §4). */
const categoryNotes: Partial<Record<string, string>> = {
  stainless: "Custom local fabrication to specification, including stainless cladding, corner guards, end caps and bumpers.",
};


const logoBySlug: Record<string, string> = {
  "construction-specialties": "/cs.png",
  inpro: "/inpro.jpg",
  altro: "/altro.webp",
  panolam: "/panolam.png",
  marlite: "/marlite.png",
  valto: "/valto.png",
};

const featuredSlugs = ["construction-specialties", "altro", "inpro", "panolam"];

export default function ManufacturersPage() {
  const featuredManufacturers = featuredSlugs
    .map((slug) => manufacturers.find((manufacturer) => manufacturer.slug === slug))
    .filter(Boolean);

  return (
    <>
      <Header />
      <main>
        <PageHero
          visual="photo"
          backgroundPhoto={sitePhotos.manufacturers}
          title="Manufacturer Partners"
          subtitle={heroIntro}
          breadcrumb="Manufacturer Partners"
          quickLinksTitle="Explore"
          quickLinks={products.map((p) => ({ label: p.shortName, href: `#${p.id}` }))}
          supportingContent={
            <div className="grid gap-4 border-y border-white/14 py-6 md:grid-cols-3">
              {[
                "Multiple Leading Manufacturers",
                `${products.length} Product Categories`,
                "Healthcare & Institutional Expertise",
              ].map((value) => (
                <div key={value} className="border-white/12 md:border-r md:pr-6 md:last:border-r-0">
                  <div className="text-lg font-semibold tracking-tight text-white md:text-xl">{value}</div>
                </div>
              ))}
            </div>
          }
        />

        <section className="border-b border-slate-200 bg-white py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#64A70B]">
                PRODUCT NEUTRAL. PROJECT SPECIFIC.
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-[#0f172a] md:text-4xl">
                The right product for the right environment.
              </h2>
              <p className="mt-5 text-base font-medium leading-8 text-slate-600">
                We help project teams select products based on room use, substrate, cleaning and maintenance practices, impact exposure, project specifications, budget and lead times. We coordinate product selection, supply and installation across multiple manufacturers.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
              {featuredManufacturers.map((manufacturer) => {
                if (!manufacturer) return null;
                const detailHref = manufacturerHref(manufacturer.slug);
                const logoSrc = logoBySlug[manufacturer.slug];

                const content = (
                  <>
                    <div className="flex items-start justify-between gap-5">
                      <div className="min-w-0">
                        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#64A70B]">
                          {manufacturer.relationship}
                        </p>
                        <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#0f172a]">
                          {manufacturer.name}
                        </h3>
                      </div>
                      {logoSrc ? (
                        <span className="flex h-20 w-28 shrink-0 items-center justify-center overflow-hidden bg-white p-2 sm:h-24 sm:w-36">
                          <Image src={logoSrc} alt={`${manufacturer.name} logo`} width={144} height={96} className={manufacturer.slug === "panolam" || manufacturer.slug === "construction-specialties" ? "h-full w-full object-cover" : "h-full w-full object-contain"} />
                        </span>
                      ) : null}
                    </div>
                    <ul className="mt-6 space-y-2.5">
                      {manufacturer.products.slice(0, 3).map((product) => (
                        <li key={product} className="text-sm leading-relaxed text-slate-600">
                          {product} {manufacturer.unconfirmedProducts?.includes(product) && <PreviewBadge />}
                        </li>
                      ))}
                    </ul>
                    {detailHref ? (
                      <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-[#64A70B] transition-all group-hover:gap-3">
                        View Partner Page
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </span>
                    ) : null}
                  </>
                );

                const cardClassName = "flex h-full flex-col rounded-md border border-[#64A70B] bg-white p-5 sm:p-7 lg:p-8";

                return detailHref ? (
                  <Link key={manufacturer.slug} href={detailHref} className={`group ${cardClassName} transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4f8f16]`}>
                    {content}
                  </Link>
                ) : (
                  <div key={manufacturer.slug} className={cardClassName}>
                    {content}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-[#f8fafc] py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-10 grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#64A70B]">
                  Manufacturer Index
                </p>
                <h2 className="text-3xl font-semibold tracking-tight text-[#0f172a] md:text-4xl">
                  Partners by product category
                </h2>
              </div>
              <p className="max-w-3xl text-base font-medium leading-8 text-slate-600 lg:justify-self-end">
                Explore manufacturers and product lines by category, or visit the corresponding product system page for application and installation information.
              </p>
            </div>

            <div className="space-y-8">
              {products.map((p) => {
                const category = p.id;
                const categoryManufacturers = manufacturers.filter((manufacturer) => manufacturer.productIds.includes(category));
                const suppliers = category === "washroom" ? proposedSuppliers : [];

                return (
                  <section key={category} id={category} className="scroll-mt-32 border border-slate-200 bg-white">
                    <div className="grid gap-px bg-slate-200 lg:grid-cols-[0.34fr_0.66fr]">
                      <div className="bg-white p-6 lg:p-8">
                        <div className="mb-5 h-0.5 w-14 bg-linear-to-r from-[#0868C4] to-[#64A70B]" />
                        <h3 className="text-2xl font-semibold tracking-tight text-[#0f172a]">
                          {p.name}
                        </h3>
                        <p className="mt-4 text-sm font-medium leading-7 text-slate-600">
                          {p.description}
                        </p>
                        <Link
                          href={p.route}
                          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#64A70B] transition-all hover:gap-3"
                        >
                          View product page
                          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </Link>
                      </div>

                      <div className="bg-white">
                        {categoryNotes[category] && (
                          <p className="p-5 text-sm font-medium leading-7 text-slate-600 md:p-6">{categoryNotes[category]}</p>
                        )}
                        {suppliers.map((s) => (
                          <div key={s.name} className="border-b border-slate-200 p-5 md:p-6">
                            <h4 className="font-semibold tracking-tight text-[#0f172a]">{s.name}</h4>
                            <PreviewBadge />
                          </div>
                        ))}
                        {categoryManufacturers.map((manufacturer) => {
                          const detailHref = manufacturerHref(manufacturer.slug);
                          const logoSrc = logoBySlug[manufacturer.slug];

                          const row = (
                            <div className="grid gap-5 border-b border-slate-200 p-5 last:border-b-0 md:grid-cols-[0.72fr_1.28fr] md:p-6">
                              <div className="flex items-center gap-4">
                                {logoSrc ? (
                                  <span className="flex h-12 w-20 shrink-0 items-center justify-center bg-white p-2 ring-1 ring-slate-200">
                                    <Image src={logoSrc} alt={`${manufacturer.name} logo`} width={88} height={44} className="max-h-8 w-auto object-contain" />
                                  </span>
                                ) : null}
                                <div className="min-w-0">
                                  <h4 className="font-semibold tracking-tight text-[#0f172a]">{manufacturer.name}</h4>
                                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                                    {manufacturer.relationship}
                                  </p>
                                </div>
                              </div>
                              <div>
                                <p className="text-sm font-medium leading-7 text-slate-600">
                                  {manufacturer.products.slice(0, 3).join("; ")} {manufacturer.products.slice(0, 3).some(name => manufacturer.unconfirmedProducts?.includes(name)) && <PreviewBadge />}
                                </p>
                                {detailHref ? (
                                  <span className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#64A70B] transition-all group-hover:gap-3">
                                    View details
                                    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                  </span>
                                ) : null}
                              </div>
                            </div>
                          );

                          return detailHref ? (
                            <Link key={manufacturer.slug} href={detailHref} className="group block transition-colors hover:bg-[#f8fafc]">
                              {row}
                            </Link>
                          ) : (
                            <div key={manufacturer.slug}>{row}</div>
                          );
                        })}
                      </div>
                    </div>
                  </section>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-white py-14 lg:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
            <SitePhoto photo={sitePhotos.manufacturers} overlay="gradient" className="shadow-[0_22px_60px_-36px_rgba(15,23,42,0.28)]" />
            <div className="flex flex-col justify-center">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#64A70B]">
                Real project work
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-[#0f172a] md:text-4xl">
                Coordinating multiple systems within one project
              </h2>
              <p className="mt-5 text-base font-medium leading-8 text-slate-600">
                Healthcare and institutional projects often combine wall protection, hygienic cladding, FRP, decorative panels, stainless protection and architectural specialties. We help coordinate the product selection, pricing, submittals and installation under one supply-and-install scope.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/systems" className="inline-flex items-center justify-center bg-[#005EB8] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#004A91]">
                  View All Products
                </Link>
                <Link href="/quote" className="inline-flex items-center justify-center border border-slate-300 px-6 py-3 text-sm font-semibold text-[#0f172a] transition-colors hover:border-[#64A70B] hover:text-[#64A70B]">
                  Request Product Guidance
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
