import { SHOW_UNCONFIRMED } from "@/app/lib/visibility";
import PreviewBadge from "@/app/components/PreviewBadge";
import { pageMetadata } from "@/app/lib/metadata";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Header, Footer, PageHero, RelatedHealthcareResources } from "@/app/components";
import ProjectDetailMedia from "@/app/components/ProjectDetailMedia";
import ProjectCover from "@/app/components/ProjectCover";
import ProjectPageHero from "@/app/components/ProjectPageHero";
import ProjectGalleryProvider from "@/app/components/ProjectGalleryProvider";
import {
  getAllProjectSlugs,
  getProjectBySlug,
  projectIndustryLabel,
  projectLocation,
  relatedProjects as findRelatedProjects,
  type Project,
} from "@/app/data/projects";
import { getIndustry } from "@/app/data/industries";
import { product, type ProductId } from "@/app/data/products";
import { getResourceArticle } from "@/app/data/resources";
import { getProjectCoverImage, projectCoverAlt, projectHasMedia, resolveProjectGallery } from "@/app/lib/project-gallery";

/** Related Knowledge Centre articles chosen by the project's actual products and industry (projects.md §2). */
function getProjectResourceSlugs(project: Project) {
  const healthcare = project.industries.includes("healthcare");
  const byProduct: Partial<Record<ProductId, string[]>> = {
    frp: healthcare ? ["frp-vs-frl", "altro-whiterock-vs-frp-healthcare"] : ["frp-vs-frl"],
    "frl-decorative": ["frp-vs-frl", "decorative-vs-hygienic-wall-systems"],
    "wall-protection": healthcare
      ? ["impact-protection-healthcare-corridors", "crash-rails-corner-guards-corridor-protection"]
      : ["crash-rails-corner-guards-corridor-protection", "acrovyn-vs-inpro"],
    "hygienic-cladding": healthcare ? ["healthcare-wall-finish-selection-guide", "welded-hygienic-wall-systems-worth-cost"] : ["welded-hygienic-wall-systems-worth-cost"],
    stainless: ["when-stainless-wall-protection-right-choice"],
    "pvc-liner": ["pvc-liner-systems-vs-frp"],
    "wet-wall": healthcare ? ["products-hospital-washrooms-showers"] : [],
  };
  const slugs = new Set<string>();
  for (const id of project.productCategories) for (const slug of byProduct[id] ?? []) slugs.add(slug);
  return Array.from(slugs).filter((slug) => getResourceArticle(slug)).slice(0, 3);
}

export function generateStaticParams() {
  if (process.env.NODE_ENV === "development") return [];
  return getAllProjectSlugs().map((slug) => ({
    slug: slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return pageMetadata(`/projects/${slug}`, {
    title: `${project.title} | Projects | FRP Installations Inc.`,
    description: project.shortDescription,
  });
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const gallery = resolveProjectGallery(project);
  const coverImage = getProjectCoverImage(project);
  const hasMedia = projectHasMedia(project);

  const relatedProjects = findRelatedProjects(project, 3);
  const relatedResourceSlugs = getProjectResourceSlugs(project);
  const statusLabel = { complete: "Complete", "in-progress": "In progress", awarded: "Awarded" }[project.status];
  const details: { label: string; value: string }[] = [
    { label: "Location", value: projectLocation(project) },
    ...(project.year ? [{ label: "Year", value: project.year }] : project.statusExplicit || SHOW_UNCONFIRMED ? [{ label: "Status", value: statusLabel }] : []),
    { label: project.industries.length > 1 ? "Industries" : "Industry", value: project.industries.map((id) => getIndustry(id).name).join(" · ") },
    { label: "Facility type", value: project.facilityType },
    ...(project.gc ? [{ label: "General contractor", value: project.gc }] : []),
    ...(project.finish ? [{ label: "Colour / Finish", value: project.finish }] : []),
    ...(project.areas?.length ? [{ label: "Areas", value: project.areas.join(" · ") }] : []),
  ];

  return (
    <>
      <Header />
      <main>
        <ProjectGalleryProvider
          images={gallery.images}
          title={project.title}
          coverImage={coverImage}
        >
        <ProjectPageHero
          title={project.title}
          category={projectIndustryLabel(project)}
          signature={project.signature}
          coverImage={coverImage}
          hasMedia={hasMedia}
        />
        <div className="hidden lg:block">
          <PageHero
            backLink={{ href: "/projects", label: "Back to Projects" }}
            eyebrow={projectIndustryLabel(project)}
            badge={
              project.signature ? (
                <span className="inline-flex items-center rounded-full bg-[#005EB8]/25 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#64A70B]">
                  Signature Project
                </span>
              ) : undefined
            }
            title={project.title}
            subtitle={project.shortDescription}
            subtitleClassName="text-lg md:text-xl"
          />
        </div>

        <section className="py-10 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
              <div className="lg:col-span-2">
                <ProjectDetailMedia
                  coverImage={coverImage}
                  coverAlt={projectCoverAlt(project)}
                  images={gallery.images}
                  hasMedia={hasMedia}
                >
                  <h2 className="text-2xl font-semibold text-[#0f172a] mb-6">Project Overview</h2>
                  <p className="text-gray-600 leading-relaxed font-normal text-lg mb-8">
                    {project.overview}
                  </p>
                  {project.metrics?.length ? (
                    <div className="mb-8">
                      <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#64A70B]">Project metrics <PreviewBadge /></h3>
                      <dl className="flex flex-wrap gap-px overflow-hidden border border-slate-200 bg-slate-200">
                        {project.metrics.map((metric) => (
                          <div key={metric.label} className="min-w-0 grow basis-full bg-white p-4 sm:basis-[calc(50%_-_1px)] lg:basis-[calc(33.333%_-_1px)]">
                            <dt className="text-xs uppercase tracking-wider text-gray-500">{metric.label}</dt>
                            <dd className="mt-1 font-semibold text-[#0f172a]">{metric.value}</dd>
                          </div>
                        ))}
                      </dl>
                      {project.signature ? (
                        <p className="mt-2 text-xs text-gray-500">Approximate building statistics, not installed product quantities.</p>
                      ) : null}
                    </div>
                  ) : null}
                </ProjectDetailMedia>
              </div>

              <div className="lg:col-span-1">
                <div className="bg-[#f8fafc] rounded-2xl p-8 sticky top-32">
                  <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#64A70B]">Project Details</h3>
                  <dl className="space-y-5">
                    {details.map((detail) => (
                      <div key={detail.label}>
                        <dt className="mb-1 text-xs uppercase tracking-wider text-gray-600">{detail.label}</dt>
                        <dd className="font-medium text-[#0f172a]">{detail.value} {detail.label === "Status" && !project.statusExplicit && <PreviewBadge />}</dd>
                      </div>
                    ))}
                    <div>
                      <dt className="mb-3 text-xs uppercase tracking-wider text-gray-600">Products Used</dt>
                      <dd>
                        <ul className="space-y-3">
                          {project.productCategories.map((id) => (
                            <li key={id} className="flex items-baseline gap-2.5">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#005EB8]" aria-hidden="true" />
                              <Link
                                href={product(id).route}
                                className="text-base font-medium leading-snug text-[#0f172a] underline decoration-[#64A70B]/35 underline-offset-[0.2em] transition-colors hover:text-[#64A70B] hover:decoration-[#64A70B]"
                              >
                                {product(id).name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                    {project.manufacturerDetails?.length ? (
                      <div>
                        <dt className="mb-2 text-xs uppercase tracking-wider text-gray-600">Product details</dt>
                        <dd>
                          <ul className="space-y-1.5 text-sm text-slate-700">
                            {project.manufacturerDetails.map((item) => <li key={item}>{item}</li>)}
                          </ul>
                        </dd>
                      </div>
                    ) : null}
                  </dl>

                  <div className="mt-8 pt-6 border-t border-gray-200">
                    <Link
                      href="/contact"
                      className="btn-primary w-full"
                    >
                      Discuss a Similar Project
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {relatedResourceSlugs.length > 0 ? (
              <RelatedHealthcareResources
                slugs={relatedResourceSlugs}
                intro="Knowledge Centre articles related to the products used on this project."
                className="mt-16"
              />
            ) : null}
          </div>
        </section>

        {relatedProjects.length > 0 && (
          <section className="py-20 lg:py-28 bg-[#f8fafc]">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <h2 className="text-2xl font-semibold text-[#0f172a] mb-12">Related Projects</h2>
              <div className="grid gap-8 md:grid-cols-3">
                {relatedProjects.map((relatedProject) => (
                  <Link
                    key={relatedProject.slug}
                    href={`/projects/${relatedProject.slug}`}
                    className="group"
                  >
                    <div className="relative aspect-[4/3] mb-6 overflow-hidden rounded-xl bg-gray-100">
                      <ProjectCover
                        project={relatedProject}
                        alt={projectCoverAlt(relatedProject)}
                        variant="related"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <span className="text-sm text-[#64A70B] font-medium mb-2 block">
                      {projectIndustryLabel(relatedProject)}
                    </span>
                    <h3 className="text-xl font-semibold text-[#0f172a] mb-2 tracking-tight group-hover:text-[#005EB8] transition-colors">
                      {relatedProject.title}
                    </h3>
                    <p className="text-gray-600 font-normal">{relatedProject.shortDescription}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
        </ProjectGalleryProvider>
      </main>
      <Footer />
    </>
  );
}
