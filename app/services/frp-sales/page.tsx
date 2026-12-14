import { pageMetadata } from "@/app/lib/metadata";
import { PageHero, Footer, Header, SitePhoto } from "@/app/components";
import Link from "next/link";
import type { Metadata } from "next";
import { sitePhotos } from "@/app/data/site-photos";
import { products } from "@/app/data/products";
import { service } from "@/app/data/services";

// Copy: reviews/services.md §5 (verbatim where supplied).
const intro =
  "Through established manufacturer relationships, we provide a comprehensive range of architectural specialty products suited to project specifications, performance requirements, budgets and long-term maintenance.";

export const metadata: Metadata = pageMetadata("/services/frp-sales", {
  title: "Product Supply & Procurement",
  description: intro,
});

const accessories = [
  { name: "End Caps", description: "Finished edges for a professional look" },
  { name: "Division Bars", description: "Clean transitions between panels" },
  { name: "Inside Corners", description: "Interior corner coverage" },
  { name: "Outside Corners", description: "Protected exterior corner coverage" },
  { name: "J-Trim", description: "Edge finishing and transitions" },
  { name: "Adhesives", description: "Panel adhesive" },
];

const features = [
  {
    title: "Established Manufacturer Relationships",
    description: "Access to a broad range of wall protection, hygienic cladding and architectural specialty products from established manufacturers.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
  {
    title: "Coordinated Material Packages",
    description: "Coordinate specified panels, trims, adhesives and accessories to suit the scope of each project or order.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
  },
  {
    title: "Technical Product Guidance",
    description: "Practical recommendations based on the application, specifications, maintenance requirements and budget.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
  {
    title: "Procurement & Material Availability",
    description: "Coordinate material sourcing, lead times and deliveries; consider regional availability and suitable alternatives.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export default function FRPSalesPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          visual="photo"
          backgroundPhoto={sitePhotos.services.sales}
          title="Product Supply & Procurement"
          subtitle={service("supply").summary}
          breadcrumb="Services / Product Supply & Procurement"
        />

        {/* Overview Section */}
        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div className="sticky-side">
                <h2 className="text-3xl md:text-4xl font-semibold text-[#0f172a] tracking-tight mb-6">
                  Quality products for demanding environments
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed font-normal mb-8">
                  <p>{intro}</p>
                </div>

                <Link
                  href="/quote"
                  className="btn-primary"
                >
                  Request a Quote
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>

              <div>
                {/* TODO(photo): Owner Action Required — replace the existing sink photograph with a more relevant product or completed project image. Update caption. */}
                <SitePhoto photo={sitePhotos.services.sales} overlay="gradient" className="mb-6 shadow-[0_22px_60px_-36px_rgba(15,23,42,0.28)]" />
                <div className="grid grid-cols-2 gap-4">
                {features.map((feature) => (
                  <div key={feature.title} className="p-6 border border-gray-200 rounded-xl hover:border-[#005EB8] transition-colors">
                    <div className="w-12 h-12 bg-[#f8fafc] rounded-lg flex items-center justify-center text-[#0f172a] mb-4">
                      {feature.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-[#0f172a] mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm font-normal leading-relaxed">{feature.description}</p>
                  </div>
                ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Product directory — app/data/products.ts */}
        <section className="py-20 lg:py-28 bg-[#f8fafc]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-2xl mb-16">
              <h2 className="text-3xl md:text-4xl font-semibold text-[#0f172a] tracking-tight mb-6">
                Products we supply
              </h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((p) => (
                <Link key={p.id} href={p.route} className="group bg-white p-8 rounded-xl border border-gray-200 hover:border-[#005EB8] transition-colors">
                  <h3 className="text-xl font-semibold text-[#0f172a] mb-2 group-hover:text-[#005EB8]">{p.name}</h3>
                  <p className="text-gray-600 font-normal">{p.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Accessories Section */}
        <section className="brand-blue-surface py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight mb-4">
                Trims, adhesives and accessories
              </h2>
              <p className="text-white/80 font-normal max-w-2xl mx-auto">
                Coordinate specified panels, trims, adhesives and accessories to suit the scope of each project or order.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {accessories.map((accessory) => (
                <div key={accessory.name} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 text-center">
                  <h3 className="text-white font-medium mb-2">{accessory.name}</h3>
                  <p className="text-white/70 text-sm">{accessory.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related services */}
        <section className="py-20 lg:py-28 bg-[#f8fafc]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl font-semibold text-[#0f172a] mb-8">Related Services</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: service("installation").name, href: service("installation").href, text: service("installation").summary },
                { title: service("support").name, href: service("support").href, text: service("support").summary },
                { title: "Preconstruction Support", href: "/pre-construction", text: "" },
                { title: "Services Overview", href: "/services", text: "" },
              ].map((item) => (
                <Link key={item.href} href={item.href} className="group p-8 bg-white rounded-xl border border-gray-200 hover:border-[#005EB8] transition-colors">
                  <h3 className="text-xl font-semibold text-[#0f172a] mb-2 group-hover:text-[#005EB8] transition-colors">{item.title}</h3>
                  {item.text && <p className="text-gray-600 font-normal">{item.text}</p>}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
