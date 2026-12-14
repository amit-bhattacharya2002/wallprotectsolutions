import { pageMetadata } from "@/app/lib/metadata";
import type { Metadata } from "next";
import { product } from "@/app/data/products";
import Image from "next/image";
import Link from "next/link";
import { Footer, Header, PageHero } from "@/app/components";
import { sitePhotos } from "@/app/data/site-photos";

export const metadata: Metadata = pageMetadata("/wall-protection/manufacturers/inpro", {
  title: "Inpro | Manufacturer Partners | FRP Installations Inc.",
  description:
    "Inpro supply and installation in British Columbia: sheet goods, impact protection, handrails, door and frame protection, Aspex graphics and Ricochet flexible decorative wall protection.",
});

const productGroups = [
  {
    title: "Sheet Goods and Graphics",
    description: "Rigid wall protection sheets for corridors, patient areas and public-facing walls.",
    items: ["Sheet goods", "Aspex graphics", "Ricochet flexible decorative wall protection"],
  },
  {
    title: "Impact Protection and Handrails",
    description: "Profiles for corridors, service routes and high-traffic circulation.",
    items: ["Crash rails", "Wall guards", "Corner guards", "Handrails"],
  },
  {
    title: "Door and Frame Protection",
    description: "Protection for doors and frames exposed to carts, beds and equipment.",
    items: ["Door protection", "Frame protection"],
  },
  {
    title: "Specialty Products",
    description: "Architectural specialties coordinated alongside wall protection scopes where specified.",
    items: ["Expansion joint covers", "Entrance systems", "Cubicle curtain tracks"],
  },
];

const selectionFactors = [
  "Impact exposure and cart traffic",
  "Cleaning and maintenance practices",
  "Profile height, wall backing, and substrate condition",
  "Colour, finish, and wayfinding requirements",
  "Coordination with doors, casework, millwork, and corner conditions",
  "Submittals, samples, lead times, and closeout documentation",
];

export default function InproManufacturerPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          visual="photo"
          backgroundPhoto={sitePhotos.wallProtection}
          eyebrow="Manufacturer Partner"
          title="Inpro"
          subtitle="We supply and install Inpro wall protection products, including sheet goods, impact protection, handrails, door and frame protection, Aspex graphics and Ricochet flexible decorative wall protection."
          subtitleClassName="text-lg md:text-xl"
          quickLinksTitle="Explore"
          quickLinks={[
            { label: product("wall-protection").name, href: product("wall-protection").route },
            { label: "Ricochet", href: "#ricochet" },
            { label: "Healthcare Experience", href: "/healthcare" },
            { label: "Manufacturer Partners", href: "/manufacturers" },
            { label: "Get a Quote", href: "/quote" },
          ]}
          supportingContent={
            <div className="grid gap-4 border-y border-white/14 py-6 md:grid-cols-3">
              {[
                [product("wall-protection").name, "Product category"],
                ["Supply & Installation", "Relationship"],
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
                <div className="mb-8 flex h-24 items-center justify-center bg-white p-5 shadow-sm">
                  <Image src="/inpro.jpg" alt="Inpro logo" width={180} height={90} className="max-h-14 w-auto object-contain" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#64A70B]">
                  Supply & Installation
                </p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#0f172a]">
                  Wall Protection Products
                </h2>
                <p className="mt-4 text-sm font-medium leading-7 text-slate-600">
                  {product("wall-protection").description}
                </p>
              </div>
            </aside>

            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#64A70B]">
                Where Inpro Fits
              </p>
              <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-[#0f172a] md:text-4xl">
                Inpro products we supply and install
              </h2>
              <p className="mt-5 max-w-3xl text-base font-medium leading-8 text-slate-600">
                We help project teams select Inpro products based on room use, substrate, impact exposure, project specifications, budget and lead times, and coordinate samples, submittals and installation.
              </p>

              <div className="mt-10 grid gap-px overflow-hidden border border-slate-200 bg-slate-200">
                {productGroups.map((group, index) => (
                  <div key={group.title} className="grid gap-6 bg-white p-6 md:grid-cols-[0.36fr_0.64fr] lg:p-8">
                    <div>
                      <div className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                        {String(index + 1).padStart(2, "0")}
                      </div>
                      <h3 className="text-xl font-semibold tracking-tight text-[#0f172a]">{group.title}</h3>
                      <p className="mt-3 text-sm font-medium leading-7 text-slate-600">{group.description}</p>
                    </div>
                    <div className="border-t border-slate-200 md:border-l md:border-t-0 md:pl-6">
                      {group.items.map((item) => (
                        <div key={item} className="border-b border-slate-200 py-3 text-sm font-semibold text-slate-700 last:border-b-0">
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#f8fafc] py-14 lg:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#64A70B]">
                Selection Support
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-[#0f172a] md:text-4xl">
                The right product for the right environment.
              </h2>
              <p className="mt-5 text-base font-medium leading-8 text-slate-600">
                We match profile, height, backing, finish and accessory coordination to the actual site condition. Performance data is product-specific and is confirmed against the project specification before submittal.
              </p>
            </div>
            <div className="border-y border-slate-200">
              {selectionFactors.map((factor) => (
                <div key={factor} className="border-b border-slate-200 py-4 text-sm font-semibold text-slate-700 last:border-b-0">
                  {factor}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="brand-blue-surface py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#9BCB4A]">
              Scope Review
            </p>
            <h2 className="mx-auto max-w-3xl text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Need help selecting wall protection products?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base font-medium leading-8 text-white/86">
              Send drawings, room schedules, finish tags or photos, and we will help identify the appropriate products for each area.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/quote" className="inline-flex items-center justify-center bg-white px-7 py-3.5 text-sm font-semibold text-[#0f172a] transition-colors hover:bg-[#9BCB4A]">
                Request Product Guidance
              </Link>
              <Link href={product("wall-protection").route} className="inline-flex items-center justify-center border border-white/24 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/45 hover:bg-white/8">
                View Wall Protection Products
              </Link>
            </div>
          </div>
        </section>
        {/* Ricochet: reviews/manufacturer-details.md §2 — a product section within Inpro; /ricochet redirects here. */}
        <section id="ricochet" className="scroll-mt-32 border-t border-slate-200 bg-white py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#64A70B]">Part of the Inpro lineup</p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#0f172a] md:text-4xl">Ricochet</h2>
            <p className="mt-5 max-w-3xl text-base font-medium leading-8 text-slate-600">
              Ricochet is a flexible decorative wall protection product within the Inpro lineup. We supply and install it where a project calls for decorative wall protection.
            </p>
            <p className="mt-4 max-w-3xl text-sm font-medium leading-7 text-slate-600">
              Manufacturer technical data:{" "}
              <a href="https://prod.inprocorp.com/globalassets/resource-documents/ricochet-flexible-wall-protection_specifications.pdf" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#005EB8] underline underline-offset-2 hover:text-[#64A70B]">
                Inpro Ricochet specification
              </a>
              .
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
