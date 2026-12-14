// Copy: reviews/careers.md (Dec 10, 2026). Career paths are not vacancies; current postings come
// from app/data/jobs.ts (published + confirmed only). No sales CTA, statistics or quote prompt here.
import { pageMetadata } from "@/app/lib/metadata";
import type { Metadata } from "next";
import { Footer, Header, PageHero, SitePhoto } from "@/app/components";
import CareersApplicationForm from "@/app/components/forms/CareersApplicationForm";
import { careerPaths, installerScope } from "@/app/data/careers";
import { jobs } from "@/app/data/jobs";
import { sitePhotos } from "@/app/data/site-photos";

const heroIntro =
  "We are a growing specialty construction company specializing in architectural wall protection, hygienic wall cladding and Division 10 architectural specialties. With projects across British Columbia and beyond, we are building a team of talented people who take pride in their work and want to grow alongside our business.";

export const metadata: Metadata = pageMetadata("/careers", {
  title: "Careers | FRP Installations Inc. | Wall Protection Solutions",
  description: heroIntro,
});

const growthPoints = [
  "Opportunities to develop specialized skills and take on greater responsibility",
  "Exposure to varied projects, manufacturers, products, installation methods and technologies",
  "A growing, collaborative team",
  "Opportunities to work across British Columbia and beyond",
];

export default function CareersPage() {
  return (
    <>
      <Header />
      <main>
        {/* TODO(photo): replace Breathe Medical imagery with staff, installer, training or warehouse photos (Beau, with staff permission). */}
        <PageHero
          visual="photo"
          backgroundPhoto={sitePhotos.careers}
          title="Build something with us."
          subtitle={heroIntro}
          breadcrumb="Careers"
          quickLinksTitle="Explore"
          quickLinks={[
            { label: "Career Paths", href: "#career-paths" },
            { label: "Installers", href: "#installers" },
            { label: "Current Opportunities", href: "#current-opportunities" },
            { label: "Apply Now", href: "#apply" },
          ]}
        />

        <section id="career-paths" className="section-shell-lg bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-12 max-w-2xl">
              <span className="mb-4 block text-sm font-medium uppercase tracking-wider text-[#64A70B]">Career paths</span>
              <h2 className="mb-4 text-3xl font-semibold tracking-tight text-[#0f172a] md:text-4xl">Where you could fit</h2>
              <p className="font-normal leading-relaxed text-gray-600">
                These are the areas of our business where people build their careers. They are not necessarily open positions; see Current Opportunities below.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {careerPaths.map((path, index) => (
                <div key={path.id} id={path.id} className="surface-card p-7 transition-colors hover:border-[#64A70B]">
                  <div className="mb-4 text-sm font-medium text-[#64A70B]">{String(index + 1).padStart(2, "0")}</div>
                  <h3 className="mb-3 text-xl font-semibold text-[#0f172a]">{path.title}</h3>
                  <p className="text-sm font-normal leading-relaxed text-gray-600">{path.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="installers" className="section-shell-lg bg-[#f8fafc]">
          <div className="mx-auto grid max-w-7xl items-start gap-10 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8">
            <div>
              <span className="mb-4 block text-sm font-medium uppercase tracking-wider text-[#64A70B]">Installers</span>
              <h2 className="mb-6 text-3xl font-semibold tracking-tight text-[#0f172a] md:text-4xl">An expanding architectural product scope</h2>
              <p className="text-base font-normal leading-relaxed text-gray-600">
                We are particularly interested in versatile installers with experience across multiple product categories. We also welcome people with transferable construction skills and a willingness to learn. Our work spans healthcare, institutional, education, commercial and industrial projects across British Columbia and beyond.
              </p>
              <ul className="mt-8 space-y-4">
                {installerScope.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <svg className="mt-0.5 h-5 w-5 shrink-0 text-[#64A70B]" fill="currentColor" viewBox="0 0 20 20" aria-hidden>
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-gray-500">
                This list includes products we install today and areas we are growing into. Installers are not expected to know every product.
              </p>
            </div>
            <SitePhoto photo={sitePhotos.careers} overlay="gradient" className="shadow-[0_22px_60px_-36px_rgba(15,23,42,0.28)]" />
          </div>
        </section>

        <section className="section-shell-lg bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="mb-4 block text-sm font-medium uppercase tracking-wider text-[#64A70B]">Growth</span>
              <h2 className="mb-6 text-3xl font-semibold tracking-tight text-[#0f172a] md:text-4xl">Build your career with a growing company</h2>
              <p className="text-base font-normal leading-relaxed text-gray-600">
                As our business grows, we want our people to grow with it. We value teamwork, accountability, quality workmanship and professional development. We encourage people to build their skills, take on new responsibilities and pursue opportunities within our business.
              </p>
            </div>
            <ul className="mt-10 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {growthPoints.map((point) => (
                <li key={point} className="border-l-2 border-[#64A70B] pl-4 text-gray-600">
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="current-opportunities" className="section-shell bg-[#f8fafc]">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="mb-6 text-2xl font-semibold tracking-tight text-[#0f172a] md:text-3xl">Current opportunities</h2>
            {jobs.length === 0 ? (
              <p className="max-w-2xl text-gray-600">
                There are no posted openings at the moment. You are welcome to send an expression of interest using the form below.
              </p>
            ) : (
              <div className="grid gap-6 md:grid-cols-2">
                {jobs.map((job) => (
                  <article key={job.slug} id={`job-${job.slug}`} className="surface-card p-7">
                    <h3 className="text-xl font-semibold text-[#0f172a]">{job.title}</h3>
                    <p className="mt-2 text-sm text-slate-500">
                      {job.location} · {job.employmentType} · {job.compensationRange}
                    </p>
                    <h4 className="mt-5 text-sm font-semibold text-[#0f172a]">Duties</h4>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-gray-600">
                      {job.duties.map((duty) => <li key={duty}>{duty}</li>)}
                    </ul>
                    <h4 className="mt-4 text-sm font-semibold text-[#0f172a]">Qualifications</h4>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-gray-600">
                      {job.qualifications.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                    {job.benefits?.length ? (
                      <>
                        <h4 className="mt-4 text-sm font-semibold text-[#0f172a]">Benefits</h4>
                        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-gray-600">
                          {job.benefits.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                      </>
                    ) : null}
                    <a href={`#apply`} className="mt-6 inline-flex items-center justify-center bg-[#005EB8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#004A91]">
                      Apply
                    </a>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section id="apply" className="section-shell-lg scroll-mt-32 bg-white">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <h2 className="mb-4 text-3xl font-semibold tracking-tight text-[#0f172a] md:text-4xl">Interested in joining our team?</h2>
            <p className="mb-10 text-base font-normal leading-relaxed text-gray-600">
              We are always interested in hearing from talented people who want to be part of a growing specialty construction business. Tell us about your experience and the type of work you are interested in.
            </p>
            <CareersApplicationForm positions={[...careerPaths.map((path) => path.title), ...jobs.map((job) => job.title)]} />
          </div>
        </section>
      </main>
      {/* Careers opts out of the shared closing sales block (careers.md §5; audit row 904). */}
      <Footer hideCTA />
    </>
  );
}
