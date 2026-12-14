// Copy: reviews/projects.md §1 (Dec 9, 2026). Stats: DECISIONS.md (health-regions, primary-care,
// hospitals, construction-years). Industry links match the Industries page exactly.
import { pageMetadata } from "@/app/lib/metadata";
import type { Metadata } from "next";
import { Footer, Header, PageHero } from "@/app/components";
import Credentials from "@/app/components/Credentials";
import ProjectsGrid from "@/app/components/ProjectsGrid";
import { industries, industryProjectsHref } from "@/app/data/industries";
import { sitePhotos } from "@/app/data/site-photos";
import { parseProjectFilters } from "@/app/lib/project-filters";
import { featuredProjects, projects, toPublicProject } from "@/app/data/projects";

const intro =
  "Our portfolio reflects extensive experience in architectural wall protection, hygienic wall cladding and specialty products across healthcare, institutional, commercial and industrial construction projects.";

export const metadata: Metadata = pageMetadata("/projects", {
  title: "Projects | FRP Installations Inc. | Wall Protection Solutions",
  description: intro,
});

export default async function ProjectsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const filters = parseProjectFilters(await searchParams);

  return (
    <>
      <Header />
      <main>
        <PageHero
          visual="photo"
          backgroundPhoto={sitePhotos.projectsHero}
          title="Our project portfolio across British Columbia"
          subtitle={intro}
          breadcrumb="Projects"
          quickLinksTitle="Browse by industry"
          quickLinks={[
            ...industries.map((industry) => ({ label: industry.name, href: `${industryProjectsHref(industry.id)}#all` })),
            { label: "View All Projects", href: "/projects#all" },
          ]}
        />

        <section className="bg-[#10233F] py-8" aria-label="Portfolio credentials">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <Credentials ids={["health-regions", "primary-care", "hospitals", "construction-years"]} />
          </div>
        </section>

        <ProjectsGrid
          key={JSON.stringify(filters)}
          initialFilters={filters}
          projects={projects.map(toPublicProject)}
          featuredProjects={featuredProjects.map(toPublicProject)}
        />
      </main>
      <Footer />
    </>
  );
}
