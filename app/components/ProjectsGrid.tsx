"use client";

// Projects directory — reviews/projects.md §1. Filters live in the URL
// (?industry=&product=&region=&q=&view=&page=) so they are shareable and survive Back.
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { projectIndustryLabel, projectLocation, type PublicProject as Project } from "@/app/lib/project-display";
import { industries } from "@/app/data/industries";
import { products, product, type ProductId } from "@/app/data/products";
import { regions } from "@/app/data/regions";
import { legacyHashIndustry, toQuery, type ProjectFilters, type ViewMode } from "@/app/lib/project-filters";
import ProjectCover from "@/app/components/ProjectCover";
import { projectCoverAlt } from "@/app/lib/project-gallery";
import { PROJECTS_HREF_KEY } from "@/app/components/ProjectsBackLink";

const PAGE_SIZE = 12;

function matches(project: Project, filters: ProjectFilters) {
  if (filters.industry && !project.industries.includes(filters.industry)) return false;
  if (filters.product && !project.productCategories.includes(filters.product)) return false;
  if (filters.region && project.region !== filters.region) return false;
  const terms = filters.q.toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length) {
    const haystack = [
      project.title,
      project.shortDescription,
      project.city,
      project.region,
      project.facilityType,
      ...project.industries.map((id) => industries.find((i) => i.id === id)?.name ?? ""),
      ...project.productCategories.map((id) => product(id).name),
      ...(project.manufacturerDetails ?? []),
    ]
      .join(" ")
      .toLowerCase();
    if (!terms.every((term) => haystack.includes(term))) return false;
  }
  return true;
}

function ProjectBadges({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-2">
      <span className="rounded-full bg-[#005EB8]/80 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
        {projectIndustryLabel(project)}
      </span>
      {project.signature && (
        <span className="rounded-full bg-[#005EB8] px-2.5 py-1 text-xs font-semibold text-white">Signature Project</span>
      )}
    </div>
  );
}

const productLine = (project: Project) => project.productCategories.map((id) => product(id).name).join(" · ");
const meta = (project: Project) => `${projectLocation(project)}${project.year ? ` · ${project.year}` : ""}`;

function GridProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group surface-card flex h-full flex-col overflow-hidden bg-white transition-colors hover:border-[#64A70B]"
    >
      <div className="relative aspect-4/3 overflow-hidden">
        <ProjectCover
          project={project}
          alt={projectCoverAlt(project)}
          variant="card"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#07162c]/58 via-[#10233F]/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="absolute left-3 top-3">
          <ProjectBadges project={project} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="mb-1 text-base font-semibold tracking-tight text-[#0f172a] transition-colors group-hover:text-[#64A70B]">{project.title}</h3>
        <p className="mb-2 text-xs text-gray-500">{meta(project)}</p>
        <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-gray-600">{project.shortDescription}</p>
        <p className="mt-auto border-t border-gray-100 pt-3 text-xs text-gray-500">{productLine(project)}</p>
      </div>
    </Link>
  );
}

function ListProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group surface-card flex items-stretch overflow-hidden bg-white transition-colors hover:border-[#64A70B]"
    >
      <div className="relative w-28 shrink-0 overflow-hidden sm:w-44">
        <ProjectCover
          project={project}
          alt={projectCoverAlt(project)}
          variant="card"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="min-w-0 flex-1 p-4 sm:p-5">
        <p className="mb-1 text-xs font-medium text-[#64A70B]">{projectIndustryLabel(project)}</p>
        <h3 className="mb-1 text-base font-semibold tracking-tight text-[#0f172a] group-hover:text-[#64A70B]">{project.title}</h3>
        <p className="mb-1 text-xs text-gray-500">{meta(project)}</p>
        <p className="hidden line-clamp-1 text-sm text-gray-600 sm:block">{project.shortDescription}</p>
        <p className="text-xs text-gray-400">{productLine(project)}</p>
      </div>
      <div className="hidden shrink-0 items-center pr-5 text-[#64A70B] opacity-0 transition-all group-hover:opacity-100 sm:flex">
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </Link>
  );
}

function ViewToggle({ view, onChange }: { view: ViewMode; onChange: (view: ViewMode) => void }) {
  const button = (mode: ViewMode, label: string, path: string) => (
    <button
      type="button"
      onClick={() => onChange(mode)}
      aria-pressed={view === mode}
      aria-label={`${label} view`}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium transition-colors first:border-r first:border-gray-200 ${
        view === mode ? "bg-[#f8fafc] text-[#0f172a]" : "text-gray-500 hover:text-[#0f172a]"
      }`}
    >
      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={path} />
      </svg>
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
  return (
    <div className="inline-flex border border-gray-200 bg-white" role="group" aria-label="Project view mode">
      {button("grid", "Thumbnails", "M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z")}
      {button("list", "List", "M4 6h16M4 12h16M4 18h16")}
    </div>
  );
}

export default function ProjectsGrid({
  initialFilters,
  projects,
  featuredProjects,
}: {
  initialFilters: ProjectFilters;
  projects: Project[];
  featuredProjects: Project[];
}) {
  const productOptions = products.filter((p) => projects.some((project) => project.productCategories.includes(p.id)));
  const regionOptions = regions.filter((region) => projects.some((project) => project.region === region));
  const [filters, setFilters] = useState<ProjectFilters>(initialFilters);

  // Keep the URL (and the Back-to-Projects target) in step with the filters.
  useEffect(() => {
    const href = toQuery(filters);
    if (`${window.location.pathname}${window.location.search}` !== href) window.history.replaceState(window.history.state, "", href);
    sessionStorage.setItem(PROJECTS_HREF_KEY, href);
  }, [filters]);

  // Legacy hash links (/projects#healthcare) → industry filter. Deferred: reads the URL, an external source.
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (!(hash in legacyHashIndustry)) return;
    const frame = requestAnimationFrame(() => {
      setFilters((current) => ({ ...current, industry: legacyHashIndustry[hash], page: 1 }));
      document.getElementById("all")?.scrollIntoView({ block: "start" });
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const update = (patch: Partial<ProjectFilters>) => setFilters((current) => ({ ...current, page: 1, ...patch }));

  const filtered = useMemo(() => projects.filter((project) => matches(project, filters)), [filters, projects]);
  const visible = filtered.slice(0, filters.page * PAGE_SIZE);
  const hasFilters = Boolean(filters.industry || filters.product || filters.region || filters.q.trim());
  const industryName = industries.find((i) => i.id === filters.industry)?.name;

  return (
    <>
      {!hasFilters && featuredProjects.length > 0 ? (
        <section id="featured" className="section-shell border-b border-slate-200 bg-[#f8fafc]" data-no-reveal>
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#64A70B]">Featured Projects</p>
              <h2 className="text-3xl font-semibold tracking-tight text-[#0f172a] md:text-4xl">Selected installations</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredProjects.map((project) => (
                <GridProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section id="all" className="section-shell scroll-mt-32 bg-white" data-no-reveal>
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-8 max-w-3xl md:mb-10">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#64A70B]">SELECTED PROJECTS</p>
            <h2 className="mb-4 text-3xl font-semibold tracking-tight text-[#0f172a] md:text-4xl">
              Experience across a diverse range of construction environments
            </h2>
            <p className="text-base leading-relaxed text-slate-600 md:text-lg">
              Explore selected projects showcasing our architectural wall protection, hygienic cladding and specialty product installations across British Columbia.
            </p>
          </div>

          <div className="mb-6 flex flex-wrap gap-x-5 gap-y-2 border-b border-slate-200" role="group" aria-label="Filter by industry">
            {[{ id: "" as const, name: "All Projects" }, ...industries].map((industry) => (
              <button
                key={industry.id || "all"}
                type="button"
                aria-pressed={filters.industry === industry.id}
                onClick={() => update({ industry: industry.id })}
                className={`border-b-2 pb-2 text-sm font-medium transition-all duration-200 ${
                  filters.industry === industry.id ? "border-[#005EB8] text-[#005EB8]" : "border-transparent text-gray-500 hover:text-[#0f172a]"
                }`}
              >
                {industry.name}
              </button>
            ))}
          </div>

          <div className="mb-8 grid gap-3 md:grid-cols-[1fr_1fr_1fr_auto] md:items-end">
            <div>
              <label htmlFor="project-search" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Search</label>
              <input
                id="project-search"
                type="search"
                value={filters.q}
                onChange={(event) => update({ q: event.target.value })}
                placeholder="Project name, city or facility"
                className="field-input"
              />
            </div>
            <div>
              <label htmlFor="project-product" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Product</label>
              <select id="project-product" value={filters.product} onChange={(event) => update({ product: event.target.value as ProductId | "" })} className="field-input">
                <option value="">All products</option>
                {productOptions.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="project-region" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Region</label>
              <select id="project-region" value={filters.region} onChange={(event) => update({ region: event.target.value })} className="field-input">
                <option value="">All regions</option>
                {regionOptions.map((region) => (
                  <option key={region} value={region}>{region}</option>
                ))}
              </select>
            </div>
            <ViewToggle view={filters.view} onChange={(view) => setFilters((current) => ({ ...current, view }))} />
          </div>

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-sm text-gray-500">
            <p aria-live="polite">
              {filtered.length} {filtered.length === 1 ? "project" : "projects"}
              {industryName ? ` in ${industryName}` : ""}
              {filters.product ? ` · ${product(filters.product).name}` : ""}
              {filters.region ? ` · ${filters.region}` : ""}
            </p>
            {hasFilters ? (
              <button type="button" onClick={() => update({ industry: "", product: "", region: "", q: "" })} className="font-medium text-[#64A70B] hover:text-[#4f8f16]">
                Clear filters
              </button>
            ) : null}
          </div>

          {filtered.length === 0 ? (
            <div className="surface-card mx-auto max-w-2xl p-10 text-center">
              <p className="text-lg font-semibold text-[#0f172a]">No projects match these filters.</p>
              <p className="mt-2 text-gray-600">
                Try clearing a filter, or{" "}
                <Link href="/contact" className="font-semibold text-[#005EB8] underline underline-offset-2">contact us</Link> about similar work.
              </p>
            </div>
          ) : filters.view === "grid" ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visible.map((project) => (
                <GridProjectCard key={project.slug} project={project} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {visible.map((project) => (
                <ListProjectCard key={project.slug} project={project} />
              ))}
            </div>
          )}

          {visible.length < filtered.length ? (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setFilters((current) => ({ ...current, page: current.page + 1 }))}
                className="inline-flex items-center justify-center border border-slate-300 px-6 py-3 text-sm font-semibold text-[#0f172a] transition-colors hover:border-[#64A70B] hover:text-[#64A70B]"
              >
                Load more projects
              </button>
              <p className="mt-3 text-xs text-gray-500">Showing {visible.length} of {filtered.length}</p>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
