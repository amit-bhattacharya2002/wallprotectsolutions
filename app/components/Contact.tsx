import { site } from "@/app/data/site";
import OfficeAddress from "@/app/components/OfficeAddress";
import Image from "next/image";
import InquiryForm from "@/app/components/forms/InquiryForm";

export default function Contact() {
  return (
    <section id="contact" className="section-shell relative isolate overflow-hidden border-t border-slate-200/70 bg-[#081625]">
      <Image
        src="/actualphotos/usedforcontact.jpg"
        alt=""
        aria-hidden="true"
        fill
        quality={100}
        sizes="100vw"
        className="pointer-events-none -z-20 hidden object-cover object-center md:block"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,22,37,0.78)_0%,rgba(8,22,37,0.44)_46%,rgba(8,22,37,0.72)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_18%,rgba(255,255,255,0.22),transparent_28%),radial-gradient(circle_at_78%_8%,rgba(0,94,184,0.28),transparent_34%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="reveal overflow-hidden border border-white/55 bg-white/95 shadow-[0_34px_90px_-34px_rgba(0,0,0,0.62)] ring-1 ring-white/80 backdrop-blur-xl">
          <div className="grid lg:grid-cols-[0.82fr_1.18fr]">
            <div className="border-b border-slate-200 px-6 py-7 sm:px-8 lg:border-b-0 lg:border-r lg:px-10 lg:py-10">
              <span className="eyebrow">Contact Us</span>
              <h2 className="mt-3 mb-4 max-w-md text-3xl font-semibold leading-tight tracking-tight text-[#0b1220] md:text-4xl">
                Let’s discuss your next project.
              </h2>
              <p className="max-w-xl text-sm leading-6 text-slate-600">
                Connect with our team to discuss wall protection, hygienic wall cladding and architectural specialty products. We support general contractors, architects, consultants and facility owners from design development through project completion.
              </p>

              <div className="mt-8 border-t border-slate-200">
                <div className="grid gap-1.5 border-b border-slate-200 py-5">
                  <div className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-500">Phone</div>
                  <a href={`tel:${site.phone}`} className="text-xl font-bold tracking-tight text-[#64A70B] transition-colors hover:text-[#4f8f16]">
                    {site.phone}
                  </a>
                </div>
                <div className="grid gap-1.5 border-b border-slate-200 py-5">
                  <div className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-500">Email</div>
                  <a href={`mailto:${site.email}`} className="wrap-break-word text-base font-bold tracking-tight text-[#64A70B] transition-colors hover:text-[#4f8f16]">
                    {site.email}
                  </a>
                </div>
                <div className="grid gap-1.5 py-5">
                  <div className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-500">Office</div>
                  <OfficeAddress />
                  <p className="text-xs font-medium text-gray-600">{site.visits}</p>
                </div>
              </div>

              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                {["Project Inquiries", "Tender Invitations", "Technical Consultations"].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#64A70B]" />
                    <span className="font-medium text-[#0f172a]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="px-6 py-7 sm:px-8 lg:px-10 lg:py-10">
              <div className="mb-6 border-b border-slate-200 pb-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#4f8f16]">Send us a message</h3>
                  <div className="text-sm font-semibold text-[#0b1220]">British Columbia and beyond</div>
                </div>
              </div>
              <InquiryForm tone="glass" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
