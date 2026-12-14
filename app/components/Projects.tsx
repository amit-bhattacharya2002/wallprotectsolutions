import Link from "next/link";
import FrostWash from "@/app/components/FrostWash";
import ProjectImage from "@/app/components/ProjectImage";
import {
  getHomepageFeaturedProject,
  getHomepageProjects,
  projectIndustryLabel,
  projectLocation,
  projectProductNames,
} from "@/app/data/projects";
import { getProjectCoverImage, projectCoverAlt } from "@/app/lib/project-gallery";

export default function Projects() {
  const featuredProject = getHomepageFeaturedProject();
  const otherProjects = getHomepageProjects();

  if (!featuredProject) return null;

  const featuredProjectItems = featuredProject.manufacturerDetails ?? projectProductNames(featuredProject);

  const featuredFacts = [
    { label: "Sector", value: projectIndustryLabel(featuredProject) },
    { label: "Location", value: projectLocation(featuredProject) },
    { label: "Scope", value: featuredProject.signature ? "Comprehensive wall protection package" : "Supply and install" },
  ];

  return (
    <section id="projects" className="section-shell-lg bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-14 flex flex-col items-center gap-6 text-center">
          <div className="section-header reveal mx-auto max-w-3xl">
            <span className="eyebrow">Our Work</span>
            <h2 className="section-title mb-4">Projects across British Columbia</h2>
            <p className="section-lead mx-auto">
              Healthcare is at the core of our portfolio, with extensive experience in hospitals, primary care centres, mental health and long-term care facilities. We also serve the education, food service, institutional and commercial sectors.
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-[#64A70B] font-medium hover:gap-3 transition-all group hover:text-[#4f8f16]"
          >
            View all projects
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        <div className="mb-12">
          <Link href={`/projects/${featuredProject.slug}`} className="group block">
            <div className="grid overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-[0_24px_70px_-42px_rgba(15,23,42,0.32)] transition-colors hover:border-[#64A70B]/35 lg:grid-cols-[1.08fr_0.92fr]">
              <div className="relative isolate aspect-16/10 overflow-hidden lg:aspect-auto lg:min-h-[420px]">
                <ProjectImage
                  src={getProjectCoverImage(featuredProject)}
                  alt={projectCoverAlt(featuredProject)}
                  variant="hero"
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 z-10 bg-linear-to-t from-[#07162c]/82 via-[#10233F]/24 to-transparent p-6 lg:transition lg:duration-300 lg:group-hover:translate-y-3 lg:group-hover:opacity-0">
                  <span className="inline-flex rounded-full bg-white/92 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#10233F]">
                    Featured case study
                  </span>
                </div>
                <div className="absolute inset-0 z-20 hidden translate-y-full flex-col justify-end px-6 pb-6 pt-20 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-focus-within:translate-y-0 lg:flex">
                  <FrostWash />
                  <div className="relative min-w-0">
                    <p className="mb-3 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-[#9BCB4A]">
                      Featured case study
                    </p>
                    <p className="max-w-lg text-sm font-medium leading-relaxed text-white lg:text-[0.9375rem] lg:leading-[1.65]">
                      {featuredProject.overview}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-start justify-center bg-linear-to-br from-white to-slate-50 p-6 text-left sm:p-8 lg:p-12">
                <h3 className="mb-4 text-2xl font-semibold tracking-tight text-[#0f172a] max-lg:order-1 group-hover:text-[#64A70B] lg:order-2 lg:mb-3 lg:text-3xl">
                  {featuredProject.title}
                </h3>
                <div className="mb-5 grid w-full grid-cols-1 gap-3 border-y border-slate-200 py-5 max-lg:order-2 sm:grid-cols-3 lg:order-1">
                  {featuredFacts.map((fact) => (
                    <div key={fact.label}>
                      <div className="mb-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-slate-400">{fact.label}</div>
                      <div className="text-sm font-semibold leading-snug text-[#10233F]">{fact.value}</div>
                    </div>
                  ))}
                </div>
                <p className="mb-6 text-gray-600 leading-relaxed max-lg:order-3 lg:hidden">
                  {featuredProject.overview}
                </p>
                <p className="mb-6 hidden text-gray-600 leading-relaxed lg:order-3 lg:block">
                  {featuredProject.shortDescription}
                </p>
                {featuredProjectItems.length > 0 && (
                  <ul className="mb-6 grid max-w-sm grid-cols-1 gap-2 max-lg:order-4 sm:max-w-none sm:grid-cols-2 lg:order-4">
                    {featuredProjectItems.map((item) => (
                      <li
                        key={item}
                        className="flex items-center justify-start gap-2 border-t border-slate-100 pt-2 text-sm text-gray-600"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#64A70B]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="flex w-full items-center justify-start gap-2 text-sm font-medium text-[#64A70B] transition-all max-lg:order-5 group-hover:gap-3 lg:order-5">
                  View project details
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </div>
          </Link>
        </div>

        <div>
          <div className="mb-6 flex flex-col gap-2 text-center md:text-left">
            <p className="text-sm font-medium uppercase tracking-wider text-gray-500">More recent project work</p>
            <p className="text-sm text-slate-500">A few representative scopes across healthcare, UPCC, food service, and institutional interiors.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {otherProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group cursor-pointer surface-card flex h-full flex-col overflow-hidden bg-white hover:border-[#64A70B]/35 transition-colors"
              >
                <div className="relative isolate aspect-4/3 overflow-hidden">
                  <ProjectImage
                    src={getProjectCoverImage(project)}
                    alt={projectCoverAlt(project)}
                    variant="card"
                    className="object-cover transition-transform duration-700 group-hover:scale-105 filter-[saturate(0.85)_brightness(0.97)]"
                  />
                  <div className="absolute inset-x-0 bottom-0 z-10 bg-linear-to-t from-[#07162c]/80 via-[#07162c]/20 to-transparent px-5 pb-5 pt-16 transition duration-300 group-hover:translate-y-3 group-hover:opacity-0 [@media(hover:none)]:hidden">
                    <span className="mb-1.5 block text-xs font-medium text-[#9BCB4A]">{projectIndustryLabel(project)}</span>
                    <h3 className="text-base font-semibold tracking-tight text-white">{project.title}</h3>
                  </div>
                  <div className="absolute inset-0 z-20 flex translate-y-full flex-col justify-end px-5 pb-5 pt-16 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-focus-within:translate-y-0 [@media(hover:none)]:translate-y-0">
                    <FrostWash />
                    <div className="relative [text-shadow:0_1px_2px_rgba(7,22,44,0.65),0_8px_24px_rgba(7,22,44,0.4)]">
                      <span className="mb-1.5 block text-xs font-medium text-[#9BCB4A]">{projectIndustryLabel(project)}</span>
                      <p className="text-base font-semibold tracking-tight text-white" aria-hidden>
                        {project.title}
                      </p>
                      <p className="mt-2 line-clamp-3 text-sm font-medium leading-relaxed text-white">
                        {project.shortDescription}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 bg-[#005EB8] text-white px-8 py-4 rounded-full font-medium hover:bg-[#004A91] transition-colors"
          >
            View more projects
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
