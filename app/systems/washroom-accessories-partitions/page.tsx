import PreviewBadge from "@/app/components/PreviewBadge";
import { pageMetadata } from "@/app/lib/metadata";
import type { Metadata } from "next";
import { Footer, Header, PageHero } from "@/app/components";
import { proposedSuppliers } from "@/app/data/manufacturers";
import { product } from "@/app/data/products";
import { isVisible } from "@/app/lib/visibility";

const category = product("washroom");
const proposal = {
  confirmed: false,
  title: "Washroom accessories and toilet partitions",
  intro: "Coordinated washroom accessory and toilet partition products for healthcare, institutional and commercial construction, selected to suit project specifications, accessibility requirements and facility operations.",
  groups: [
    { label: "Partitions & accessibility", items: ["Toilet partitions", "Grab bars", "Shower and washroom accessories"] },
    { label: "Fixtures & dispensers", items: ["Soap and paper dispensers", "Mirrors", "Hand dryers", "Waste receptacles"] },
  ],
};
const preview = isVisible(proposal);
const pageTitle = preview ? proposal.title : category.name;
const pageIntro = preview ? proposal.intro : category.description;
export const metadata: Metadata = pageMetadata(category.route, { title: pageTitle, description: pageIntro });

export default function Washroom() {
  // TODO(photo): Owner action: supply or approve product images, manufacturer information and project references.
  const related = product("architectural-specialties");
  return (
    <>
      <Header />
      <main>
        <PageHero
          awaitingConfirmation={preview}
          title={pageTitle}
          subtitle={pageIntro}
          eyebrow="WASHROOM ACCESSORIES & PARTITIONS"
          quickLinksTitle="Related Products"
          quickLinks={[
            { label: related.shortName, href: related.route },
            { label: "Explore All Products", href: "/systems" },
            { label: "Request a Quote", href: "/quote" },
          ]}
        />
        {preview && (
          <section aria-labelledby="washroom-products" className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
            <h2 id="washroom-products" className="mb-7 text-3xl font-semibold tracking-tight text-[#10233F]">Product range</h2>
            <div className="grid gap-8 sm:grid-cols-2 lg:gap-16">
              {proposal.groups.map(group => (
                <div key={group.label} className="border-t border-[#64A70B] pt-4">
                  <h3 className="text-xl font-semibold text-[#10233F]">{group.label}</h3>
                  <ul className="mt-3 divide-y divide-slate-200">
                    {group.items.map(item => <li key={item} className="py-2.5 text-slate-700">{item}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            {proposedSuppliers.length > 0 && (
              <p className="mt-7 border-t border-slate-200 pt-5 text-sm text-slate-600">
                {proposedSuppliers.map(supplier => supplier.name).join(" and ")} <PreviewBadge />
              </p>
            )}
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
