import PreviewBadge from "@/app/components/PreviewBadge";
import { getStats } from "@/app/data/stats";
import BondingShield from "./BondingShield";
import Link from "next/link";

const proofStats = getStats("health-regions", "primary-care", "hospitals", "healthcare-share", "construction-years", "bonding");

export default function HeroTrustLine() {
  return (
    <div
      className="relative isolate overflow-hidden border-b border-slate-200 bg-white"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-[#005EB8]/35 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-9 md:py-10 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.92fr_1.5fr] lg:items-center lg:gap-12">
          <div className="max-lg:text-center">
            <p className="mb-3 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#4f8f16]">
              Built for spec-driven projects
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-[#10233F] md:text-3xl">
              Proof before promises.
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600 md:text-base md:leading-7">
              Three decades of commercial construction experience, established manufacturer relationships and specialized expertise in healthcare interior protection.
            </p>
            <Link
              href="/healthcare"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#64A70B] transition-all hover:gap-3 hover:text-[#4f8f16]"
            >
              See healthcare experience
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-x-3 gap-y-6 text-center md:grid-cols-3">
            {proofStats.map((stat) => (
              <div key={stat.id} className="px-3">
                {stat.id === "bonding" ? (
                  <div className="flex justify-center"><BondingShield /></div>
                ) : (
                  <strong className="block text-4xl font-semibold tracking-tight text-[#10233F]">{stat.display}</strong>
                )}
                <span className="mt-2 block text-sm text-slate-600">{stat.label || stat.display} {!stat.confirmed && <PreviewBadge />}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
