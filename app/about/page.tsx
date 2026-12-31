import PreviewBadge from "@/app/components/PreviewBadge";
import { pageMetadata } from "@/app/lib/metadata";
import type { Metadata } from "next";
import { PageHero, Footer, Header, VrcaBadge, ProcoreBadge, AboutStory, AboutPhilosophy } from "@/app/components";
import Credentials from "@/app/components/Credentials";
import Link from "next/link";
import { sitePhotos } from "@/app/data/site-photos";
import { badges, site } from "@/app/data/site";
import { getStats } from "@/app/data/stats";
import { isVisible } from "@/app/lib/visibility";
import {
  additionalHealthcareExperience,
  facilities,
  facilityGroupLabels,
  healthAuthorities,
  lilys,
} from "@/app/data/facilities";

// Copy: reviews/about.md (verbatim where the review supplies it).
const heroIntro =
  "A specialty contractor focused on healthcare and institutional wall protection, hygienic wall cladding and architectural specialty products. We deliver coordinated solutions from preconstruction through project completion across British Columbia and beyond.";

export const metadata: Metadata = pageMetadata("/about", {
  title: "About FRP Installations Inc. | Wall Protection Solutions",
  description: heroIntro,
});

const differentiators = [
  {
    title: "End-to-End Contracting & Accountability",
    description: "We provide comprehensive wall protection and architectural specialty packages, coordinating product selection, material procurement, installation and warranty documentation. Our clients benefit from a single point of accountability throughout every stage of our contracted scope.",
    confirmed: true,
  },
  {
    title: "Healthcare Specialization",
    description: "Healthcare represents 90%+ of our business, with experience across all five BC regional health authority regions, 20 UPCC and PCN projects, and numerous major hospitals. We understand infection control considerations, active healthcare environments and health authority specification requirements.",
    // Review: "Panel 02: confirm the statistics before publishing."
    confirmed: false,
  },
  {
    title: "Preconstruction & Technical Expertise",
    description: "Early collaboration with architects, consultants and general contractors allows us to provide specification support, practical product recommendations, value engineering and procurement planning. Our involvement helps project teams make informed decisions that balance performance, architectural intent, budgets and construction schedules.",
    confirmed: true,
  },
  {
    title: "Experience Beyond Our Specialty",
    description: "Backed by three decades of commercial construction experience, including 20 years in general contracting, our leadership brings a broader understanding of the construction process. This experience informs our approach to scheduling, trade coordination, site logistics, contractual obligations and project documentation.",
    confirmed: true,
  },
  {
    title: "Long-Term Facility Support",
    description: "Our commitment extends beyond project completion. We support facility owners, operators and maintenance teams with replacement materials, product compatibility, maintenance guidance and technical expertise. We prioritize practical, maintainable solutions with accessible replacement products throughout the facility’s operational life.",
    confirmed: true,
  },
  {
    title: "Manufacturer Relationships & Procurement Reliability",
    description: "Established manufacturer relationships, regional warehousing and procurement experience allow us to support material availability, manage lead times and coordinate project deliveries. We recognize the importance of dependable supply chains for both construction schedules and ongoing facility operations.",
    confirmed: true,
  },
].filter(isVisible);

const primaryCare = getStats("primary-care")[0];
const facilityGroups = (Object.keys(facilityGroupLabels) as (keyof typeof facilityGroupLabels)[])
  .map((group) => ({ group, label: facilityGroupLabels[group], items: facilities.filter((f) => f.group === group) }))
  .filter((g) => g.items.length > 0);

const Check = () => (
  <svg className="mt-0.5 h-4 w-4 shrink-0 text-[#64A70B]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
  </svg>
);

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        {/* TODO(photo): Owner Action Required — replace the Breathe Medical manufacturing background with a more clinical healthcare project image, preferably a wide corridor. */}
        <PageHero
          visual="photo"
          backgroundPhoto={sitePhotos.about.story}
          title="About FRP Installations Inc."
          subtitle={heroIntro}
          breadcrumb="About Us"
          quickLinksTitle="Explore"
          quickLinks={[
            { label: "Healthcare Experience", href: "/healthcare" },
            { label: "Projects Portfolio", href: "/projects" },
            { label: "Products We Supply & Install", href: "/systems" },
            { label: "Preconstruction Support", href: "/pre-construction" },
            { label: "Contact Us", href: "/contact" },
          ]}
          supportingContent={
            // TODO(photo): Add the BCWCA logo once membership and logo permission are confirmed (no logo asset in the repo).
            <div className="flex flex-wrap items-center gap-5 sm:gap-6">
              <ProcoreBadge imgClassName="h-12 w-auto md:h-14" />
              <VrcaBadge variant="white" imgClassName="h-10 w-auto md:h-12" />
            </div>
          }
        />

        <AboutStory />

        {/* Company Snapshot — values from app/data/stats.ts */}
        <section className="bg-linear-to-br from-[#005EB8] to-[#10233F] py-14 text-white lg:py-20" aria-labelledby="company-snapshot">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <span className="mb-4 block text-sm font-medium uppercase tracking-wider text-[#a7d46f]">Company Snapshot</span>
            <h2 id="company-snapshot" className="mb-10 max-w-3xl text-2xl font-semibold tracking-tight md:text-3xl">
              Specialized expertise. Established experience. Proven healthcare capabilities.
            </h2>
            <Credentials ids={["construction-years", "health-regions", "primary-care", "hospitals", "healthcare-share", "bonding"]} />
          </div>
        </section>

        {/* Why Contractors Choose Us */}
        <section className="py-14 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="mb-10 grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-end lg:gap-12">
              <div className="max-w-2xl">
                <span className="text-sm font-medium text-[#64A70B] tracking-wider uppercase mb-4 block">
                  Why Contractors Choose Us
                </span>
                <h2 className="text-3xl md:text-4xl font-semibold text-[#0f172a] tracking-tight mb-6">
                  More than a subcontractor — a construction partner
                </h2>
                <p className="text-gray-600 leading-relaxed font-normal">
                  Our foundation in commercial general contracting, combined with specialized product knowledge and healthcare construction experience, allows us to approach projects with a broader understanding of the challenges and responsibilities faced by general contractors, architects, consultants and facility owners and operators.
                </p>
              </div>
              <div className="flex justify-start lg:justify-end">
                <div className="border-l-2 border-[#64A70B] pl-6 leading-none" aria-label="FRP Installations Inc. | Wall Protection Solutions">
                  <span className="block text-2xl font-semibold tracking-tight text-[#0f172a] md:text-3xl">
                    FRP Installations Inc.
                  </span>
                  <span className="mt-3 block text-sm font-semibold uppercase tracking-[0.18em] text-[#64A70B] md:text-base">
                    Wall Protection Solutions
                  </span>
                </div>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-5 lg:gap-6">
              {differentiators.map((item, index) => (
                <div key={item.title} className="border border-gray-200 p-6 transition-colors hover:border-[#64A70B] lg:p-7">
                  <div className="text-sm text-[#64A70B] font-medium mb-4">0{index + 1}</div>
                  <h3 className="text-xl font-semibold text-[#0f172a] mb-3">{item.title} {!item.confirmed && <PreviewBadge />}</h3>
                  <p className="text-gray-600 font-normal leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <AboutPhilosophy />

        {/* Healthcare & institutional experience — lists from app/data/facilities.ts */}
        <section className="bg-white pt-14 pb-8 lg:pt-20 lg:pb-10">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="text-sm font-medium text-[#64A70B] tracking-wider uppercase mb-4 block">
                Healthcare &amp; Institutional Experience
              </span>
              <h2 className="text-3xl md:text-4xl font-semibold text-[#0f172a] tracking-tight mb-4">
                Protecting healthcare environments across British Columbia
              </h2>
              <p className="text-gray-600 font-normal max-w-2xl mx-auto">
                Our project portfolio spans all five regional health authority regions in British Columbia, including major hospitals, primary care centres, specialized clinical environments, long-term care and private healthcare facilities.
              </p>
            </div>

            <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
              <div className="space-y-8">
                {facilityGroups.map(({ group, label, items }) => (
                  <div key={group}>
                    <h3 className="mb-4 text-lg font-semibold text-[#0f172a]">{label}</h3>
                    <ul className="flex flex-wrap gap-2.5">
                      {items.map((f) => (
                        <li key={f.name} className="rounded-full border border-gray-200 bg-[#f8fafc] px-4 py-2 text-sm font-medium text-gray-700">
                          {f.name} {!f.confirmed && <PreviewBadge />}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div>
                  <h3 className="mb-4 text-lg font-semibold text-[#0f172a]">Community healthcare</h3>
                  <Link href={`/projects/${lilys.projectSlug}`} className="inline-flex rounded-full border border-[#64A70B]/40 bg-[#f4f9ec] px-4 py-2 text-sm font-medium text-[#0f172a] hover:border-[#64A70B]">
                    {lilys.name}
                  </Link>
                </div>
              </div>
              <div className="space-y-8">
                <div>
                  <h3 className="mb-4 text-lg font-semibold text-[#0f172a]">Health authority regions</h3>
                  <ul className="space-y-2.5">
                    {healthAuthorities.map((name) => (
                      <li key={name} className="flex items-start gap-2 text-sm text-gray-600"><Check />{name}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="mb-4 text-lg font-semibold text-[#0f172a]">Additional healthcare experience</h3>
                  <ul className="space-y-2.5">
                    {primaryCare && (
                      <li className="flex items-start gap-2 text-sm text-gray-600"><Check />{primaryCare.display} UPCC &amp; Primary Care Network projects, including those in progress. <PreviewBadge /></li>
                    )}
                    {additionalHealthcareExperience.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-gray-600"><Check />{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-12 text-center">
              <Link
                href="/healthcare"
                className="inline-flex items-center gap-2 text-[#64A70B] font-medium hover:gap-3 transition-all"
              >
                View our full healthcare experience
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </section>

        {/* Memberships & Affiliations — credentials from app/data/site.ts */}
        <section className="bg-white pb-14 lg:pb-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid items-center gap-8 border-t border-gray-100 pt-12 sm:grid-cols-[1fr_auto] lg:pt-14">
              <div className="max-w-xl">
                <span className="mb-4 block text-sm font-medium uppercase tracking-wider text-[#64A70B]">
                  Memberships &amp; Affiliations
                </span>
                <h2 className="mb-4 text-2xl font-semibold tracking-tight text-[#0f172a] md:text-3xl">
                  A proud member of the construction community
                </h2>
                <p className="font-normal leading-relaxed text-gray-600">
                  FRP Installations Inc. is a member of the Vancouver Regional Construction Association (VRCA)
                  {badges.some((b) => b.name === "BCWCA") ? <> and the BC Wall &amp; Ceiling Association (BCWCA) <PreviewBadge /></> : null}
                  {" "}and part of the Procore Construction Network.
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {["WorkSafeBC registered", "Bonding Facility Established"]
                    .filter((name) => badges.some((b) => b.name === name))
                    .map((name) => (
                      <li key={name} className="rounded-full border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700">{name}</li>
                    ))}
                </ul>
              </div>
              <div className="flex flex-nowrap items-center justify-start gap-3 sm:justify-end sm:gap-6 md:gap-8">
                <VrcaBadge variant="color" className="w-36 shrink-0 sm:w-52 md:w-60" />
                <ProcoreBadge className="w-24 shrink-0 sm:w-32 md:w-36" />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
