// Copy: reviews/contact.md (Dec 10, 2026) + on-site-measurement.md §2 (site-visit inquiry type).
// Staff cards come from app/data/staff.ts (all confirmed: false until Beau confirms names and routing).
// Only the confirmed general mailbox is published; no proposed aliases.
import PreviewBadge from "@/app/components/PreviewBadge";
import { pageMetadata } from "@/app/lib/metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header, PageHero } from "@/app/components";
import ContactForm from "@/app/components/forms/ContactForm";
import OfficeAddress from "@/app/components/OfficeAddress";
import { address, site } from "@/app/data/site";
import { product } from "@/app/data/products";
import { sitePhotos } from "@/app/data/site-photos";
import { staff } from "@/app/data/staff";

const heroIntro =
  "Connect with our team for project quotations, product inquiries, technical assistance, material purchases and architectural specialty requirements. We work with contractors, architects, consultants, facility managers and building owners across British Columbia and beyond.";

export const metadata: Metadata = pageMetadata("/contact", {
  title: "Contact | FRP Installations Inc. | Wall Protection Solutions",
  description: heroIntro,
});

const quickLinks = [
  { label: "Request a Quote", href: "/quote" },
  { label: "Projects", href: "/projects" },
  { label: "Products & Systems", href: "/systems" },
  { label: product("architectural-specialties").name, href: product("architectural-specialties").route },
  { label: "Technical Resources", href: "/resources" },
  { label: "FAQ", href: "/faq" },
];

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          visual="photo"
          backgroundPhoto={sitePhotos.pages.citySecondary}
          title="Contact"
          subtitle={heroIntro}
          breadcrumb="Contact"
          quickLinksTitle="Reach us directly"
          fullHeight={false}
          quickLinks={[
            { label: site.phone, href: `tel:${site.phone}` },
            { label: site.email, href: `mailto:${site.email}` },
            { label: "Request a Quote", href: "/quote" },
            { label: "Product & Material Inquiries", href: "/contact?inquiry=product-material-sales#contact-form" },
          ]}
        />

        <section className="section-shell-lg bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid items-start gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
              <div className="sticky-side">
                <h2 className="mb-6 text-3xl font-semibold tracking-tight text-[#0f172a] md:text-4xl">Get in Touch</h2>
                <p className="mb-10 font-normal leading-relaxed text-gray-600">
                  Whether you are planning new construction, renovating an existing facility, sourcing architectural products or looking for replacement materials, our team can help direct your inquiry.
                </p>

                <dl className="mb-10 space-y-7">
                  <div>
                    <dt className="mb-1 text-sm uppercase tracking-wider text-gray-500">Phone</dt>
                    <dd>
                      <a href={`tel:${site.phone}`} className="text-2xl font-semibold text-[#0f172a] transition-colors hover:text-[#64A70B]">
                        {site.phone}
                      </a>
                      <p className="mt-1 text-sm text-gray-600">{site.hours}</p>
                    </dd>
                  </div>
                  <div>
                    <dt className="mb-1 text-sm uppercase tracking-wider text-gray-500">Email</dt>
                    <dd>
                      <a href={`mailto:${site.email}`} className="break-words text-xl font-semibold text-[#0f172a] transition-colors hover:text-[#64A70B]">
                        {site.email}
                      </a>
                    </dd>
                  </div>
                  {address ? (
                    <div>
                      <dt className="mb-1 text-sm uppercase tracking-wider text-gray-500">Office</dt>
                      <dd className="text-[#0f172a]">
                        <OfficeAddress />
                        <p className="mt-2 text-sm font-medium text-[#64A70B]">{site.visits}</p>
                      </dd>
                    </div>
                  ) : null}
                </dl>

                <div className="surface-card-muted p-6">
                  <h3 className="mb-4 font-semibold text-[#0f172a]">Quick Links</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {quickLinks.map((link) => (
                      <Link key={link.href} href={link.href} className="text-sm text-gray-600 transition-colors hover:text-[#64A70B]">
                        → {link.label}
                      </Link>
                    ))}
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-gray-600">
                    Repairs or replacement materials? See{" "}
                    <Link href="/faq#maintenance" className="font-semibold text-[#005EB8] underline underline-offset-2">
                      Maintenance, Repairs &amp; Replacement Materials
                    </Link>{" "}
                    or choose that option in the form.
                  </p>
                </div>
              </div>

              <div id="contact-form" className="surface-card-muted p-6 sm:p-8 lg:p-10">
                <h3 className="mb-6 text-xl font-semibold text-[#0f172a]">Send us a message</h3>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        {staff.length > 0 ? (
          <section className="section-shell border-t border-slate-200 bg-[#f8fafc]">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
              <h2 className="mb-8 text-2xl font-semibold tracking-tight text-[#0f172a] md:text-3xl">Our team</h2>
              {/* TODO(photo): consistent staff headshots, with permission (contact.md §5). */}
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {staff.map((person) => (
                  <div key={person.name} className="surface-card p-6">
                    <h3 className="font-semibold text-[#0f172a]">{person.name} {!person.confirmed && <PreviewBadge />}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">{person.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section className="section-shell border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
            <h2 className="mb-4 text-3xl font-semibold tracking-tight text-[#0f172a] md:text-4xl">Serving British Columbia and Beyond</h2>
            <p className="mx-auto mb-8 max-w-2xl font-normal text-gray-600">
              We support projects throughout British Columbia and welcome inquiries from beyond the province. Explore our service areas or contact our team to discuss your project location.
            </p>
            <Link href="/city" className="inline-flex items-center justify-center bg-[#005EB8] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#004A91]">
              Explore Our Service Areas
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
