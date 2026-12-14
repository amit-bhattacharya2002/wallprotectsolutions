"use client";

import Link from "next/link";
import { useState } from "react";
import ParallaxBackground from "./ParallaxBackground";

const applications = [
  { area: "Hand hygiene stations", detail: "Hygienic wall cladding and protective backsplashes in areas exposed to frequent cleaning and water." },
  { area: "Clean and soiled utility rooms", detail: "Durable, cleanable wall finishes suited to operational requirements." },
  { area: "Clinical corridors and patient transport areas", detail: "Impact-resistant wall protection, corner guards, crash rails and handrails." },
  { area: "Patient rooms", detail: "Wall and door protection designed for everyday clinical activity, equipment movement and cleaning." },
  { area: "Procedure and examination rooms", detail: "Protective and hygienic wall finishes selected according to clinical requirements." },
  { area: "Operating rooms and surgical support areas", detail: "Specialized wall finishes subject to project specifications and clinical requirements." },
  { area: "Diagnostic imaging and treatment rooms", detail: "Wall protection for equipment-intensive clinical environments." },
  { area: "Mental health and behavioural care environments", detail: "Specialized protective finishes selected according to patient safety and facility requirements." },
  { area: "Public and patient washrooms", detail: "Moisture-resistant cladding, wall protection and washroom specialties." },
  { area: "Reception and waiting areas", detail: "Decorative and impact-resistant wall protection that complements interior design." },
];

export default function HealthcareApplications() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#0c1c32]">
      <ParallaxBackground
        src="/actualphotos/hero-healthcare-lounge.jpg"
        alt="Healthcare lounge with architectural wall protection and glazing"
        imageClassName="opacity-[0.78]"
      />
      <div className="absolute inset-0 bg-linear-to-r from-[#005EB8]/82 via-[#0d6fc7]/66 to-[#64A70B]/58" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,21,34,0.72)_0%,rgba(7,21,34,0.52)_48%,rgba(7,21,34,0.18)_100%)]" />
      <div className="absolute inset-0 bg-linear-to-b from-[#071522]/30 via-transparent to-[#071522]/52" />
      <div className="absolute inset-y-0 right-0 w-full bg-[linear-gradient(90deg,transparent_0%,rgba(7,21,34,0.18)_42%,rgba(7,21,34,0.46)_100%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 lg:flex lg:h-full lg:items-center lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-14">
          <div className="reveal lg:min-h-[520px]">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9BCB4A]">Healthcare Applications</span>
            <h2 className="mt-4 max-w-xl text-4xl font-semibold leading-tight tracking-tight text-white md:text-5xl">
              Specialized wall protection for healthcare environments.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/86 md:text-lg md:leading-8">
              Different healthcare environments demand different levels of impact resistance, hygiene, durability and cleanability. We work with architects, consultants and general contractors to identify and install products suited to the functional requirements of each space.
            </p>
            <p className="mt-6 max-w-lg border-l-2 border-[#9BCB4A] pl-4 text-sm leading-6 text-white/74">
              Final requirements vary by health authority, project specifications, and Infection Prevention &amp; Control review.
            </p>
          </div>

          <div className="reveal reveal-stagger-1">
            <div className="border-t border-white/25">
              {applications.map((item, index) => {
                const isOpen = openIndex === index;
                return (
                  <div key={item.area} className="border-b border-white/20">
                    <button
                      type="button"
                      className="flex w-full cursor-pointer items-center justify-between gap-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-white transition-colors hover:text-white"
                      aria-expanded={isOpen}
                      aria-controls={`healthcare-application-${index}`}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                    >
                      <span className="text-lg font-semibold leading-6 text-white [text-shadow:_0_2px_14px_rgb(7_21_34_/_0.55)]">
                        {item.area}
                      </span>
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center border text-lg leading-none transition-all duration-300 ${
                          isOpen
                            ? "border-[#9BCB4A]/70 bg-[#9BCB4A] text-[#071522]"
                            : "border-white/25 text-[#9BCB4A]"
                        }`}
                      >
                        <span className="translate-y-[-1px]">{isOpen ? "-" : "+"}</span>
                      </span>
                    </button>
                    <div
                      aria-hidden={!isOpen}
                      id={`healthcare-application-${index}`}
                      className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div
                          className={`max-w-2xl pb-6 pr-10 transition-opacity duration-300 ${
                            isOpen ? "opacity-100" : "opacity-0"
                          }`}
                        >
                          <p className="text-base font-medium leading-7 text-white/95 [text-shadow:_0_2px_14px_rgb(7_21_34_/_0.5)]">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 flex flex-col gap-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/58">
                Hospitals · UPCCs · PCNs · Long-term care · Mental health · Private healthcare
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-8">
                <Link
                  href="/healthcare"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#9BCB4A] transition-all hover:gap-3 hover:text-white"
                >
                  View healthcare experience
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link
                  href="/resources"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#9BCB4A] transition-all hover:gap-3 hover:text-white"
                >
                  Knowledge Centre
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
