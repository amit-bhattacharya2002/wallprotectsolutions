import PreviewBadge from "@/app/components/PreviewBadge";
import { pageMetadata } from "@/app/lib/metadata";
import { product } from "@/app/data/products";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer, Header, PageHero } from "@/app/components";
import { manufacturerHref, manufacturers, manufacturersWithPages, type Manufacturer } from "@/app/data/manufacturers";
import { sitePhotos } from "@/app/data/site-photos";

// Category labels come from the central products data (DECISIONS.md §1).
const categoryLabel = (category: Manufacturer["category"]) => product(category).name;

const photoByCategory: Record<Manufacturer["category"], typeof sitePhotos.wallProtection> = {
  "wall-protection": sitePhotos.systems.wallProtection,
  "hygienic-cladding": sitePhotos.systems.hygienic,
  frp: sitePhotos.systems.frp,
  "frl-decorative": sitePhotos.systems.frl,
  "pvc-liner": sitePhotos.systems.pvcLiner,
  "wet-wall": sitePhotos.systems.wetWall,
};

const logoBySlug: Record<string, string> = {
  "construction-specialties": "/cs.png",
  inpro: "/inpro.jpg",
  altro: "/altro.webp",
  panolam: "/panolam.png",
  marlite: "/marlite.png",
  valto: "/valto.png",
};

// Inpro keeps a custom page (it hosts the Ricochet section). Marlite, Nudo and Panolam
// custom pages were retired Dec 2026 (manufacturer-details.md) and render from this template.
const customPageSlugs = new Set(["inpro"]);

function getManufacturer(slug: string) {
  return manufacturersWithPages.find((manufacturer) => manufacturer.slug === slug);
}

export function generateStaticParams() {
  return manufacturersWithPages
    .filter((manufacturer) => !customPageSlugs.has(manufacturer.slug))
    .map((manufacturer) => ({ slug: manufacturer.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const manufacturer = getManufacturer(slug);

  if (!manufacturer) {
    return {
      title: "Manufacturer Partner | FRP Installations Inc.",
    };
  }

  return pageMetadata(`/wall-protection/manufacturers/${slug}`, {
    title: `${manufacturer.name} | Manufacturer Partners | FRP Installations Inc.`,
    description: `${manufacturer.name} ${categoryLabel(manufacturer.category).toLowerCase()} — ${manufacturer.relationship.toLowerCase()} for projects across British Columbia: ${manufacturer.products.slice(0, 3).join("; ")}.`,
  });
}

export default async function ManufacturerDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const manufacturer = getManufacturer(slug);

  if (!manufacturer) {
    notFound();
  }

  const systemHref = product(manufacturer.category).route;
  const relatedManufacturers = manufacturers
    .filter((item) => item.category === manufacturer.category && item.slug !== manufacturer.slug)
    .slice(0, 4);
  const logoSrc = logoBySlug[manufacturer.slug];
  const relatedProducts = manufacturer.productIds.map((id) => product(id));

  return (
    <>
      <Header />
      <main>
        <PageHero
          visual="photo"
          backgroundPhoto={photoByCategory[manufacturer.category]}
          eyebrow="Manufacturer Partner"
          title={manufacturer.name}
          subtitle={`${manufacturer.relationship}. We help project teams select ${manufacturer.name} products based on room use, substrate, project specifications, budget and lead times, and we coordinate samples, submittals and installation.`}
          quickLinksTitle="Explore"
          quickLinks={[
            ...relatedProducts.map((p) => ({ label: p.name, href: p.route })),
            { label: "Manufacturer Partners", href: "/manufacturers" },
            { label: "Request Product Guidance", href: "/quote" },
          ]}
          supportingContent={
            <div className="grid gap-4 border-y border-white/14 py-6 md:grid-cols-3">
              {[
                [categoryLabel(manufacturer.category), "Product category"],
                [manufacturer.relationship, "Relationship"],
                ["British Columbia", "Service area"],
              ].map(([value, label]) => (
                <div key={label} className="border-white/12 md:border-r md:pr-6 md:last:border-r-0">
                  <div className="text-xl font-semibold tracking-tight text-white md:text-2xl">{value}</div>
                  <div className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-white/62">{label}</div>
                </div>
              ))}
            </div>
          }
        />

        <section className="border-b border-slate-200 bg-white py-14 lg:py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.78fr_1.22fr] lg:px-8">
            <aside className="sticky-side">
              <div className="border border-slate-200 bg-[#f8fafc] p-6 lg:p-8">
                {logoSrc ? (
                  <div className="mb-8 flex h-24 items-center justify-center bg-white p-5 shadow-sm">
                    <Image src={logoSrc} alt={`${manufacturer.name} logo`} width={180} height={90} className="max-h-14 w-auto object-contain" />
                  </div>
                ) : null}
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#64A70B]">
                  {manufacturer.relationship}
                </p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#0f172a]">
                  {categoryLabel(manufacturer.category)}
                </h2>
                {/* Manufacturer-specific summary only; the shared category description is not repeated here (audit rows 569, 585, 589). */}
                {manufacturer.summary ? (
                  <p className="mt-4 text-sm font-medium leading-7 text-slate-600">{manufacturer.summary}</p>
                ) : null}
                <Link href={systemHref} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#64A70B] transition-all hover:gap-3">
                  View product page
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </aside>

            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#64A70B]">
                Product Lines
              </p>
              <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-[#0f172a] md:text-4xl">
                {manufacturer.name} products we supply and install
              </h2>

              <div className="mt-10 overflow-hidden border border-slate-200">
                {manufacturer.products.map((product, index) => (
                  <div key={product} className="grid gap-5 border-b border-slate-200 bg-white p-5 last:border-b-0 md:grid-cols-[0.18fr_0.82fr] md:p-6">
                    <div className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <p className="text-sm font-semibold leading-7 text-slate-700">{product} {manufacturer.unconfirmedProducts?.includes(product) && <PreviewBadge />}</p>
                  </div>
                ))}
              </div>

              {manufacturer.notes?.length ? (
                <div className="mt-10">
                  <h3 className="text-lg font-semibold tracking-tight text-[#0f172a]">Selection notes</h3>
                  <ul className="mt-4 space-y-3">
                    {manufacturer.notes.map((note) => (
                      <li key={note} className="border-l-2 border-[#64A70B] pl-4 text-sm font-medium leading-7 text-slate-600">{note}</li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <p className="mt-8 text-sm font-medium leading-7 text-slate-600">
                Fire, hygiene and other performance data are product-specific. We confirm the exact model, test data and Canadian project requirements against the specification before submittal.
                {manufacturer.reference ? (
                  <>
                    {" "}Manufacturer technical data:{" "}
                    <a href={manufacturer.reference.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#005EB8] underline underline-offset-2 hover:text-[#64A70B]">
                      {manufacturer.reference.label}
                    </a>
                    .
                  </>
                ) : null}
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[#f8fafc] py-14 lg:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#64A70B]">
                Product Selection
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-[#0f172a] md:text-4xl">
                The right product for the right environment.
              </h2>
              <p className="mt-5 text-base font-medium leading-8 text-slate-600">
                We help project teams select products based on room use, substrate, cleaning and maintenance practices, impact exposure, project specifications, budget and lead times. We coordinate product selection, supply and installation across multiple manufacturers.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/quote" className="inline-flex items-center justify-center bg-[#005EB8] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#004A91]">
                  Request Product Guidance
                </Link>
                <Link href="/manufacturers" className="inline-flex items-center justify-center border border-slate-300 px-6 py-3 text-sm font-semibold text-[#0f172a] transition-colors hover:border-[#64A70B] hover:text-[#64A70B]">
                  All Manufacturer Partners
                </Link>
              </div>
            </div>

            <div className="border-y border-slate-200">
              {[
                "Room use and traffic exposure",
                "Cleaning and maintenance practices",
                "Moisture, washdown, and substrate conditions",
                "Profile, trim, transition, and finish requirements",
                "Lead time, submittals, and closeout documentation",
              ].map((factor) => (
                <div key={factor} className="border-b border-slate-200 py-4 text-sm font-semibold text-slate-700 last:border-b-0">
                  {factor}
                </div>
              ))}
            </div>
          </div>
        </section>

        {relatedManufacturers.length > 0 ? (
          <section className="bg-white py-14 lg:py-20">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
              <h2 className="text-2xl font-semibold tracking-tight text-[#0f172a]">
                Related {categoryLabel(manufacturer.category).toLowerCase()} manufacturers
              </h2>
              <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {relatedManufacturers.map((item) => (
                  <Link
                    key={item.slug}
                    href={manufacturerHref(item.slug)}
                    className="group border border-slate-200 bg-white p-5 transition-colors hover:border-[#64A70B]"
                  >
                    <h3 className="text-base font-semibold tracking-tight text-[#0f172a] group-hover:text-[#64A70B]">{item.name}</h3>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">{item.relationship}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </main>
      <Footer />
    </>
  );
}
