import { pageMetadata } from "@/app/lib/metadata";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Footer, Header, HealthcareKnowledgeDiagram, PageHero, RelatedHealthcareResources } from "@/app/components";
import { getResourceArticle, resourceArticles } from "@/app/data/resources";

export function generateStaticParams() {
  return resourceArticles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getResourceArticle(slug);

  if (!article) {
    return {
      title: "Resource Not Found | FRP Installations Inc. | Wall Protection Solutions",
    };
  }

  return pageMetadata(`/resources/${slug}`, {
    title: `${article.title} | Knowledge Centre | FRP Installations Inc. | Wall Protection Solutions`,
    description: article.description,
  });
}

export default async function ResourceArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getResourceArticle(slug);

  if (!article) {
    notFound();
  }

  return (
    <>
      <Header />
      <main>
        <PageHero
          visual="editorial"
          breadcrumb="Knowledge Centre"
          eyebrow="Knowledge Centre"
          title={article.title}
          subtitle={article.description}
          fullHeight={false}
          quickLinks={[
            { label: "Knowledge Centre", href: "/resources" },
            { label: "FAQ", href: "/faq" },
            { label: "Pre-Construction", href: "/pre-construction" },
            { label: "Contact", href: "/contact" },
          ]}
        />

        <section className="section-shell bg-white border-t border-gray-100">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="mb-8 flex flex-wrap gap-x-4 gap-y-2 border-b border-slate-200 pb-4">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-semibold uppercase tracking-[0.16em] text-[#64A70B]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {article.diagram ? (
              <div className="mb-8">
                <HealthcareKnowledgeDiagram type={article.diagram} />
              </div>
            ) : null}

            <div className="surface-card p-8 lg:p-10 mb-8">
              <h2 className="text-2xl md:text-3xl font-semibold text-[#0f172a] tracking-tight mb-5">
                Overview
              </h2>
              <div className="space-y-5 text-base text-gray-600 leading-relaxed">
                {article.summary.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="surface-card-muted p-8 lg:p-10">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#64A70B] mb-4">
                Key Takeaways
              </div>
              <ul className="space-y-4">
                {article.takeaways.map((takeaway) => (
                  <li key={takeaway} className="flex items-start gap-3 text-gray-600">
                    <svg className="w-5 h-5 text-[#64A70B] mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="leading-relaxed">{takeaway}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-l-2 border-[#64A70B] bg-[#f8fafc] px-5 py-4">
              <p className="text-sm leading-relaxed text-slate-600">
                {article.healthcareTopic
                  ? "Review applicable specifications, health authority requirements, room use, and Infection Prevention & Control (IPAC). Confirm current adopted CSA requirements with the responsible design team."
                  : "This article is a planning resource for construction teams, not design direction. Confirm product data and project requirements with the responsible design team."}
              </p>
            </div>

            {article.relatedSlugs ? (
              <RelatedHealthcareResources
                slugs={article.relatedSlugs}
                title="Related Knowledge Centre articles"
                intro=""
                className="mt-8"
              />
            ) : null}

            <div className="mt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <Link
                href="/resources"
                className="inline-flex items-center gap-2 text-[#64A70B] font-medium hover:gap-3 transition-all"
              >
                Back to the Knowledge Centre
                <svg className="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-[#005EB8] text-white px-6 py-3 rounded-full font-medium hover:bg-[#64A70B] transition-colors"
              >
                Discuss your project
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
