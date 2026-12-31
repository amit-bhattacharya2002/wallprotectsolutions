// City page template — reviews/service-areas.md §3 (Dec 10, 2026).
// Cities listed are locations served; no local office or permanent crew is implied.
// Removed: fabricated aggregateRating, per-city LocalBusiness address, unoffered brands,
// fire-class / timing / "in stock" claims and the retired on-site measurement CTA.
import { pageMetadata } from "@/app/lib/metadata";
import { products } from "@/app/data/products";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Header, Footer, PageHero } from "@/app/components";
import { cities, getCityBySlug, getAllCitySlugs } from "@/app/data/cities";
import { projectIndustryLabel, projects } from "@/app/data/projects";
import { site, SITE_URL } from "@/app/data/site";
import { sitePhotos } from "@/app/data/site-photos";

export function generateStaticParams() {
  if (process.env.NODE_ENV === "development") return [];
  return getAllCitySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const city = getCityBySlug(slug);
  if (!city) return { title: "City Not Found" };

  return pageMetadata(`/city/${slug}`, {
    title: `${city.name}, BC — Wall Protection, Hygienic Cladding & Architectural Specialties | FRP Installations Inc.`,
    description: `Supply and installation of wall protection, hygienic wall cladding, FRP and FRL panels, washroom accessories, toilet partitions and architectural specialties for projects in ${city.name} and the ${city.region} region.`,
  });
}

/** Completed projects whose recorded location names this city. */
function projectsIn(cityName: string) {
  return projects.filter((project) => project.city === cityName && project.status === "complete");
}

export default async function CityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const city = getCityBySlug(slug);

  if (!city) {
    notFound();
  }

  const nearbyCities = cities.filter((c) => c.region === city.region && c.slug !== city.slug).slice(0, 6);
  const localProjects = projectsIn(city.name);

  const heroQuickLinks = nearbyCities.slice(0, 4).map((nearbyCity) => ({
    label: nearbyCity.name,
    href: `/city/${nearbyCity.slug}`,
  }));

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Wall protection and architectural specialties — ${city.name}, BC`,
    serviceType: "Supply and installation of wall protection, hygienic wall cladding and architectural specialty products",
    url: `${SITE_URL}/city/${slug}`,
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: {
      "@type": "City",
      name: city.name,
      containedInPlace: { "@type": "AdministrativeArea", name: "British Columbia" },
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <Header />
      <main>
        {/* TODO(photo): city-specific installation photo when available (service-areas.md §5); current image kept. */}
        <PageHero
          awaitingConfirmation={city.confirmed === false}
          visual="photo"
          backgroundPhoto={sitePhotos.pages.city}
          breadcrumb={`Service Areas · ${city.region}`}
          title={`Wall Protection & Architectural Specialties in ${city.name}`}
          subtitle={`We supply and install architectural wall protection, hygienic wall cladding, washroom accessories, toilet partitions and architectural specialty products for healthcare, institutional, commercial and industrial projects in ${city.name} and across the ${city.region} region.`}
          quickLinksTitle={heroQuickLinks.length > 0 ? `Nearby in ${city.region}` : "Explore"}
          quickLinks={
            heroQuickLinks.length > 0
              ? heroQuickLinks
              : [
                  { label: "Products & Systems", href: "/systems" },
                  { label: "Service Areas", href: "/city" },
                  { label: "Request a Quote", href: "/quote" },
                  { label: "Contact", href: "/contact" },
                ]
          }
          fullHeight={false}
        />

        <section className="section-shell-lg bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <span className="eyebrow">Projects in {city.name}</span>
                <h2 className="mb-6 text-3xl font-semibold tracking-tight text-[#0f172a] md:text-4xl">
                  Based in British Columbia. Equipped to work beyond.
                </h2>
                <div className="space-y-4 font-normal leading-relaxed text-gray-700">
                  <p>
                    From major hospital projects to smaller commercial renovations, we coordinate materials, transportation, manpower and installation to meet the needs of projects across the province and beyond.
                  </p>
                  <p>
                    For projects in {city.name}, we can help with preliminary budgets, product selection, submittals, procurement and installation of the products specified for your project.
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/quote" className="inline-flex items-center justify-center bg-[#005EB8] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#004A91]">
                    Request a Quote
                  </Link>
                  <Link href="/contact" className="inline-flex items-center justify-center border border-slate-300 px-6 py-3 text-sm font-semibold text-[#0f172a] transition-colors hover:border-[#64A70B] hover:text-[#64A70B]">
                    Discuss a Project
                  </Link>
                </div>
              </div>

              <div className="surface-card-muted sticky-side p-8">
                <h3 className="mb-4 text-lg font-semibold text-[#0f172a]">Completed projects in {city.name}</h3>
                {localProjects.length > 0 ? (
                  <ul className="space-y-3">
                    {localProjects.map((project) => (
                      <li key={project.slug}>
                        <Link href={`/projects/${project.slug}`} className="group flex items-center justify-between gap-3 border border-gray-200 bg-white p-4 transition-colors hover:border-[#64A70B]">
                          <span className="font-medium text-[#0f172a] group-hover:text-[#64A70B]">{project.title}</span>
                          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">{projectIndustryLabel(project)}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm leading-relaxed text-slate-600">
                    {city.name} is within our service area. See our{" "}
                    <Link href="/projects" className="font-semibold text-[#005EB8] underline underline-offset-2">
                      project portfolio
                    </Link>{" "}
                    for completed work across British Columbia.
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="section-shell-lg bg-[#f8fafc]">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-10 max-w-2xl">
              <h2 className="mb-4 text-3xl font-semibold tracking-tight text-[#0f172a] md:text-4xl">Products we supply and install in {city.name}</h2>
              <p className="font-normal leading-relaxed text-gray-700">
                Select a product category for applications, manufacturers and installation information.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((p) => (
                <Link key={p.id} href={p.route} className="surface-card group p-5 transition-colors hover:border-[#64A70B]">
                  <span className="block font-semibold text-[#0f172a] group-hover:text-[#64A70B]">{p.name}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-slate-600">{p.description}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {nearbyCities.length > 0 && (
          <section className="section-shell-lg bg-white">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
              <h2 className="mb-8 text-2xl font-semibold text-[#0f172a]">Also serving the {city.region} region</h2>
              <div className="grid border-y border-slate-200 sm:grid-cols-2 lg:grid-cols-3">
                {nearbyCities.map((nearbyCity) => (
                  <Link
                    key={nearbyCity.slug}
                    href={`/city/${nearbyCity.slug}`}
                    className="border-b border-slate-200 py-3 text-sm font-medium text-slate-700 transition-colors hover:text-[#64A70B] sm:px-4 lg:[&:nth-last-child(-n+3)]:border-b-0"
                  >
                    {nearbyCity.name}
                  </Link>
                ))}
              </div>
              <Link href="/city" className="mt-6 inline-flex text-sm font-semibold text-[#64A70B] hover:text-[#4E8A0A]">
                All service areas →
              </Link>
            </div>
          </section>
        )}

        <section className="border-t border-slate-200 bg-[#f8fafc] py-12">
          <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
            <h2 className="text-2xl font-semibold tracking-tight text-[#0f172a]">Discuss your {city.name} project</h2>
            <p className="mx-auto mt-3 max-w-2xl text-gray-600">
              Contact our team to discuss your project location, scope and installation requirements. Call {site.phone} or send us your project details.
            </p>
            <Link href="/contact" className="mt-6 inline-flex items-center justify-center bg-[#005EB8] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#004A91]">
              Discuss Your Project
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
