import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/metadata";
import Link from "next/link";
import { Header, Footer, PageHero, SitePhoto } from "@/app/components";
import { sitePhotos } from "@/app/data/site-photos";
import { benefits, strengths } from "@/app/data/benefits";
import { products } from "@/app/data/products";
import { getHomepageFeaturedProject } from "@/app/data/projects";

const intro = "Walls in healthcare, institutional, commercial and industrial buildings face daily impact, frequent cleaning, moisture and wear. Selecting the right protection helps maintain interior finishes, support maintenance requirements and protect the long-term value of the building.";
export const metadata: Metadata = pageMetadata("/why-wall-protection", { title: "Why Wall Protection?", description: intro });

export default function WhyProtection() {
  const project = getHomepageFeaturedProject();
  return (
    <>
      <Header />
      <main>
        <PageHero title="Why Wall Protection?" eyebrow="PROTECTING THE BUILT ENVIRONMENT" subtitle={intro}
          quickLinks={benefits.map(b => ({ label: b.title, href: "#"+b.slug }))} />
        <section className="section-shell bg-[#f8fafc]">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-2">
            {/* TODO(photo): Use a representative installation showing protection in use, preferably an actual healthcare or institutional corridor. */}
            <SitePhoto photo={sitePhotos.pages.frpBenefits} rounded="xl" />
            <div>
              <h2 className="section-title mb-4">Different challenges. Different solutions.</h2>
              <p className="section-lead">No single wall protection product serves every application. We work across multiple systems and manufacturers to select, supply and install products that meet the needs of each environment.</p>
            </div>
          </div>
        </section>
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-16 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => (
            <section className="surface-card-muted reveal p-7!" key={benefit.slug} id={benefit.slug}>
              <span className="font-medium text-[#4f8f16]">0{index+1}</span>
              <h2 className="my-4 text-xl font-semibold text-[#10233F]">{benefit.title}</h2>
              <p className="leading-7 text-slate-600">{benefit.description}</p>
            </section>
          ))}
        </div>
        <section className="section-shell bg-[#f8fafc]">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="section-title mb-8">The right product for the problem</h2>
            <dl className="divide-y divide-slate-200">
              {products.map(p => <div className="grid gap-3 py-5 md:grid-cols-[1fr_2fr]" key={p.id}>
                <dt><Link href={p.route} className="font-semibold text-[#005EB8] hover:underline">{p.name}</Link></dt>
                <dd className="text-slate-600">{strengths[p.name]}</dd>
              </div>)}
            </dl>
            {project && <div className="mt-12 grid items-center gap-8 lg:grid-cols-2">
              <SitePhoto photo={sitePhotos.pages.frpBenefitsCta} rounded="xl" />
              <div><h2 className="mb-4 text-2xl font-semibold"><Link href={`/projects/${project.slug}`}>{project.title}</Link></h2>
                <p className="section-lead">{project.shortDescription}</p></div>
            </div>}
          </div>
        </section>
      </main>
      <Footer cta={{ title: "Let’s find the right protection for your project.", intro: "Send us your drawings, specifications or project requirements. We can help identify suitable wall protection and specialty systems, coordinate product selection and provide supply-and-install pricing.", quote: "Get a Quote", contact: "View All Products", contactHref: "/systems" }} />
    </>
  );
}
