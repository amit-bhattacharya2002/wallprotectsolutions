"use client";
import { product } from "@/app/data/products";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import VrcaBadge from "./VrcaBadge";

/**
 * Real project photography used by the homepage carousel.
 */
const slides = [
  {
    src: "/actualphotos/hero-healthcare-corridor.jpg",
    alt: "Acrovyn by Design wall protection along a sunlit healthcare corridor",
    eyebrow: "Healthcare Corridors",
    headline: "Design-driven wall protection solutions for healthcare interiors.",
    caption: "Featured installation · Acrovyn by Design® · Hatch, Mother of Pearl",
    ctaLabel: "See our healthcare work",
    ctaHref: "/healthcare",
  },
  {
    src: "/actualphotos/8.jpg",
    alt: "Woodgrain wall protection in a healthcare reception area",
    eyebrow: "Healthcare Waiting & Reception",
    headline: "Where wall protection becomes part of the design.",
    caption: "Featured installation · Acrovyn® Woodgrain Wall Protection",
    ctaLabel: "See our healthcare work",
    ctaHref: "/healthcare",
  },
  {
    src: "https://2u8xhjuusb19t6ck.public.blob.vercel-storage.com/projects/vgh-endoscopy/011.webp?v=20260907",
    alt: "Blue Altro Whiterock cladding behind hand hygiene sinks at Vancouver General Hospital",
    eyebrow: "Hygienic Wall Cladding",
    headline: "Hygienic wall protection for critical healthcare spaces.",
    caption: "Featured installation · Altro Whiterock® · Flint",
    ctaLabel: "Explore hygienic wall cladding",
    ctaHref: product("hygienic-cladding").route,
  },
  {
    src: "https://2u8xhjuusb19t6ck.public.blob.vercel-storage.com/projects/lions-gate-hospital-angiography-upgrade/014.webp",
    unoptimized: true,
    alt: "Front view of the angiography room at Lions Gate Hospital",
    eyebrow: "Critical Clinical Environments",
    headline: "Wall protection for the Lions Gate Hospital angiography room.",
    caption: "Lions Gate Hospital · Angiography Room · Acrovyn® 949 White + 262 Driftwood",
    ctaLabel: "See our healthcare work",
    ctaHref: "/healthcare",
  },
];

const SLIDE_DURATION_MS = 7000;

const PROCORE_PROFILE_HREF = "https://network.procore.com/p/frp-installations-coquitlam";
const PROCORE_BADGE_SRC = "https://network.procore.com/assets/static/procore-white-badge.svg";

function HeroPartnerStack({ layout }: { layout: "mobile" | "desktop" }) {
  const mobile = layout === "mobile";

  const badge = (
    <a
      href={PROCORE_PROFILE_HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Find us on Procore (opens in new tab)"
      className="inline-block w-fit shrink-0 cursor-pointer rounded-md opacity-95 transition-opacity hover:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- third-party Procore badge asset */}
      <img
        src={PROCORE_BADGE_SRC}
        alt="Find us on Procore — FRP Installations on the Procore Construction Network"
        width={176}
        height={64}
        className={mobile ? "h-[clamp(1.4rem,3.4svh,2rem)] w-auto" : "h-8 w-auto md:h-10 lg:h-12"}
      />
    </a>
  );

  if (mobile) {
    return (
      <div className="flex w-full flex-row items-center justify-center gap-3 opacity-95">
        {badge}
        <VrcaBadge
          variant="color"
          className="rounded-md border border-black/50 bg-white px-2 py-1"
          imgClassName="h-[clamp(1.4rem,3.4svh,2rem)] w-auto"
        />
      </div>
    );
  }

  return (
    <div className="flex w-full max-w-full flex-col gap-3 text-left">
      <div className="flex items-center gap-4">
        {badge}
        <VrcaBadge variant="color" className="rounded-sm border border-black bg-white px-3 py-1.5" imgClassName="h-5 w-auto md:h-7 lg:h-9" />
      </div>
      <div className="h-0.5 w-full max-w-[300px] bg-linear-to-r from-[#005EB8] to-[#64A70B]" />
      <p className="text-sm font-semibold tracking-tight text-white md:text-lg">Solutions-Driven Wall Protection Partner</p>
      <p className="text-xs leading-relaxed text-white/75 md:text-sm">
        Specializing in healthcare and institutional interior protection products across British Columbia.
      </p>
    </div>
  );
}

function HeroCarouselDots({
  activeIndex,
  onSelect,
  className,
  variant = "pills",
  compact = false,
}: {
  activeIndex: number;
  onSelect: (index: number) => void;
  className?: string;
  variant?: "pills" | "segments" | "dots";
  compact?: boolean;
}) {
  return (
    <div className={className}>
      {slides.map((slide, idx) => {
        const isActive = idx === activeIndex;
        return (
          <button
            key={idx}
            type="button"
            onClick={() => onSelect(idx)}
            aria-label={`Show slide ${idx + 1}: ${slide.alt}`}
            aria-current={isActive}
            className={`inline-flex items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/50 ${
              compact ? (variant === "dots" ? "h-6 w-6" : "h-6 w-7") : "h-11"
            }`}
          >
            <span
              aria-hidden
              className={
                variant === "dots"
                  ? `block rounded-full transition-colors duration-300 ease-out ${
                      isActive ? "h-1.5 w-1.5 bg-white" : "h-1.5 w-1.5 bg-white/40 hover:bg-white/60"
                    }`
                  : variant === "segments"
                    ? `block rounded-full transition-all duration-500 ease-out ${
                        isActive
                          ? "h-[4px] w-9 bg-white"
                          : "h-[3px] w-7 bg-white/35 hover:bg-white/55"
                      }`
                    : `block rounded-full transition-[width,background-color,opacity] duration-500 ease-out ${
                        isActive
                          ? "h-1.5 w-7 bg-white/90 shadow-[0_0_14px_rgba(0,0,0,0.35)]"
                          : "h-1.5 w-3.5 bg-white/45 hover:bg-white/65"
                      }`
              }
            />
          </button>
        );
      })}
    </div>
  );
}

/**
 * Hero layout notes
 *
 * Background is a cross-fading carousel of real project photos with a
 * slow Ken Burns zoom (1.05 → 1.00) that re-triggers on each cycle so the
 * background never feels static. A left-to-right navy ink gradient (~40%
 * opacity at the left edge, transparent on the right) keeps white type
 * legible regardless of which image is currently showing.
 *
 * Eyebrow + headline track the same `activeIndex` as the background (copy
 * snaps off / fades in so two headlines never sit half-visible on top of each
 * other). Arrow keys advance/reverse the carousel when focus is inside
 * the hero region (a11y). Interval auto-advances every 7s; hovering or
 * focusing the region pauses rotation so users can read.
 *
 * Carousel dots: subtle on mobile (row above the FRP card). From md up they
 * sit above a bottom row: partner stack (left) and brand card (right) with
 * text wordmark, tagline, and CTAs. `items-end` lines the stack’s bottom up
 * with the card’s bottom edge.
 */
export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const timerRef = useRef<number | null>(null);
  const regionRef = useRef<HTMLElement | null>(null);

  const advance = useCallback((step = 1) => {
    setActiveIndex((prev) => (prev + step + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (isPaused || reduceMotion) return;
    timerRef.current = window.setInterval(() => {
      advance(1);
    }, SLIDE_DURATION_MS);
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, [advance, isPaused, reduceMotion]);

  // Keyboard navigation — only hijack arrow keys when focus is within the hero
  // region, so we don't break page-level scroll elsewhere.
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      const region = regionRef.current;
      if (!region) return;
      const active = document.activeElement;
      if (!(active instanceof Node) || !region.contains(active)) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        advance(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        advance(-1);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [advance]);

  return (
    <section
      id="home"
      ref={regionRef}
      className="relative h-[100svh] min-h-[660px] overflow-hidden md:min-h-[730px]"
      aria-roledescription="carousel"
      aria-label="Featured wall protection project imagery"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      {slides.map((slide, index) => {
        const isActive = index === activeIndex;
        return (
          <div
            key={slide.src}
            aria-hidden={!isActive}
            className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={index === 0}
              loading={index === 0 ? undefined : "eager"}
              unoptimized={slide.unoptimized}
              style={isActive && !reduceMotion ? {
                animation: `kenburns ${SLIDE_DURATION_MS}ms linear both`,
              } : undefined}
              className="object-cover filter-[saturate(0.85)_brightness(0.97)]"
              sizes="100vw"
            />
          </div>
        );
      })}

      {/* Desktop wash — left-weighted navy so type stays readable. */}
      <div
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{
          background:
            "linear-gradient(to right, rgba(16,35,63,0.84) 0%, rgba(16,35,63,0.61) 35%, rgba(16,35,63,0.08) 70%, rgba(16,35,63,0) 100%)",
        }}
      />
      <div className="pointer-events-none absolute inset-0 hidden bg-linear-to-t from-black/30 via-transparent to-transparent md:block" />
      {/* Mobile wash — left-weighted navy so the photo stays photographic. */}
      <div
        className="pointer-events-none absolute inset-0 md:hidden"
        style={{
          background: `
            linear-gradient(
              90deg,
              rgba(11,28,52,0.62) 0%,
              rgba(11,28,52,0.55) 52%,
              rgba(11,28,52,0.26) 100%
            ),
            linear-gradient(
              180deg,
              rgba(11,28,52,0.04) 0%,
              rgba(11,28,52,0.24) 55%,
              rgba(11,28,52,0.30) 100%
            )
          `,
        }}
      />

      {/* ── Foreground layer ── */}
      <div className="pointer-events-none relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col md:absolute md:inset-0">
        {/* Mobile: equal leftover space above and below the copy so it sits
            in the photo band between the header and the card. */}
        <div
          className="min-h-[calc(4.75rem+env(safe-area-inset-top,0px))] flex-1 md:hidden"
          aria-hidden
        />
        {/* Heading — one slot, each slide supplies its own eyebrow + headline.
             All variants stack in a single grid cell and crossfade in sync
             with the background slideshow. */}
        <div className="pointer-events-none relative z-40 shrink-0 px-5 pb-0 md:absolute md:inset-x-0 md:top-[max(11rem,20%)] md:px-8 md:pb-24 md:pt-4 lg:top-[max(11rem,21%)] lg:pb-0 lg:pl-10 lg:pr-8">
          {/*
            Stacked in one grid cell. Do NOT crossfade outgoing + incoming copy
            with the same long opacity transition — both sit at ~50% opacity in
            the middle of the tween and the headlines read as jumbled (worse
            on narrow widths). Outgoing snaps off; only the active line fades in.
          */}
          <div className="isolate grid md:w-[45%] lg:w-[55%]" aria-live="polite">
            {slides.map((slide, idx) => (
              <div
                key={idx}
                className={`col-start-1 row-start-1 text-left ${
                  idx === activeIndex
                    ? "relative z-10 opacity-100 transition-opacity duration-500 ease-out motion-reduce:transition-none"
                    : "pointer-events-none relative z-0 opacity-0 transition-none motion-reduce:transition-none"
                }`}
                aria-hidden={idx !== activeIndex}
              >
                <p className="mb-1.5 text-[clamp(0.6rem,1.55svh,0.72rem)] font-semibold uppercase tracking-[0.24em] text-[#9BCB4A] md:mb-5 md:text-[0.72rem]">
                  {slide.eyebrow}
                </p>
                <h2 className="max-w-[21ch] text-[clamp(1.28rem,3.5svh+0.4vw,1.8rem)] font-semibold leading-[1.05] tracking-[-0.045em] text-white [text-shadow:0_2px_8px_rgb(7_21_34_/_0.40),0_10px_32px_rgb(7_21_34_/_0.24)] md:max-w-[17ch] md:text-[clamp(2rem,4.2vw,3.5rem)] md:font-bold md:leading-[1.06] md:tracking-tight lg:text-[clamp(2.5rem,min(4.5vw,6.6vh),4rem)]">
                  {slide.headline}
                </h2>
                <p className="mt-3 max-w-md text-xs leading-relaxed text-white/95 drop-shadow-md md:text-sm">
                  {slide.caption}
                </p>
                <Link
                  href={slide.ctaHref}
                  tabIndex={idx === activeIndex ? 0 : -1}
                  className="pointer-events-auto group mt-2 inline-flex items-center gap-2 text-[clamp(0.75rem,1.9svh,0.95rem)] font-normal text-white transition-colors hover:text-white/80 md:mt-9 md:gap-2 md:text-base md:font-medium md:hover:text-[#9BCB4A]"
                >
                  <span className="md:border-b md:border-white/40 md:pb-0.5 md:transition-colors md:group-hover:border-[#9BCB4A]">
                    {slide.ctaLabel}
                  </span>
                  <svg
                    className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.6}
                      d="M14 7l5 5m0 0-5 5m5-5H4"
                    />
                  </svg>
                </Link>
              </div>
            ))}
          </div>
          <HeroCarouselDots
            activeIndex={activeIndex}
            onSelect={setActiveIndex}
            variant="dots"
            compact
            className="pointer-events-auto mt-1 flex w-fit items-center justify-start gap-0 md:hidden"
          />
        </div>

        <div className="flex-[0.7] md:hidden" aria-hidden />

        {/* Bottom: mobile = Procore + card column. md+ = dots, then partner + card in one row (items-end aligns bottoms). */}
        <div className="pointer-events-none relative z-50 flex w-full shrink-0 flex-col items-center px-4 pb-2 max-md:gap-2 md:absolute md:inset-0 md:bottom-3 md:items-end md:justify-end md:gap-2 md:px-8 md:pb-8 md:pt-0 lg:px-10">
          <HeroCarouselDots
            activeIndex={activeIndex}
            onSelect={setActiveIndex}
            variant="dots"
            compact
            className="pointer-events-auto hidden w-full shrink-0 items-center justify-center gap-0 pb-0.5 opacity-90 md:flex md:w-auto md:shrink-0 md:justify-end md:pb-0 md:opacity-100 md:drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]"
          />
          <div className="pointer-events-auto flex w-full max-w-full flex-col items-stretch justify-center md:flex-row md:items-end md:justify-between md:gap-10 md:px-0 md:pb-0 lg:gap-14">
            <div className="hidden min-w-0 flex-1 lg:block">
              <HeroPartnerStack layout="desktop" />
            </div>
            <div className="flex w-full flex-col items-stretch md:ml-auto md:w-[clamp(420px,36vw,560px)] md:shrink-0">
              <div className="mb-2 hidden w-full md:block lg:hidden">
                <HeroPartnerStack layout="mobile" />
              </div>
              <div className="flex w-full flex-col border border-white/80 bg-white/[0.97] px-5 pt-4 pb-5 shadow-[0_24px_60px_rgba(9,25,45,0.18),0_4px_14px_rgba(9,25,45,0.08)] backdrop-blur-sm max-md:rounded-[1.25rem] md:rounded-none md:px-8 md:py-7 md:shadow-[0_26px_70px_-42px_rgba(16,35,63,0.75)]">
                <div className="mb-2.5 h-[3px] w-20 bg-linear-to-r from-[#005EB8] to-[#64A70B] md:mb-4 md:h-0.5 md:w-28" />

                <h1 className="brand-wordmark mb-0.5 text-[clamp(1.05rem,2.7svh,1.35rem)] font-bold leading-[1.05] tracking-[-0.035em] text-[#0f172a] md:mb-1.5 md:text-[clamp(1.6rem,2.4vw,2.4rem)] md:font-extrabold">
                  FRP Installations Inc.
                </h1>
                <p className="brand-wordmark mb-2 text-[clamp(0.52rem,1.4svh,0.68rem)] font-semibold uppercase tracking-[0.21em] text-[#64A70B] md:mb-5 md:text-[0.78rem]">
                  Wall Protection Solutions
                </p>

                <p className="mb-2.5 line-clamp-2 max-w-[36ch] text-[clamp(0.68rem,1.8svh,0.85rem)] leading-snug text-slate-600 md:mb-5 md:line-clamp-none md:max-w-none md:text-base md:leading-relaxed">
                  Healthcare and institutional interior protection products across
                  British Columbia.
                </p>

                <div className="flex flex-col items-stretch gap-1.5 md:gap-3 lg:flex-row">
                  <Link
                    href="/quote"
                    className="group inline-flex w-full items-center justify-center gap-3 rounded-[4px] bg-[#0565BD] px-5 py-1.5 text-[clamp(0.72rem,1.75svh,0.88rem)] font-medium text-white shadow-[0_6px_18px_rgba(0,94,184,0.16)] transition-all hover:-translate-y-px hover:bg-[#004A91] hover:shadow-[0_9px_24px_rgba(0,94,184,0.22)] md:rounded-none md:px-5 md:py-3 md:text-sm md:shadow-none"
                  >
                    Get a Quote
                    <svg
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 md:h-4 md:w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </Link>
                  <Link
                    href="/healthcare"
                    className="inline-flex w-full items-center justify-center rounded-[4px] border border-[#005EB8]/45 bg-white px-4 py-1.5 text-[clamp(0.72rem,1.75svh,0.88rem)] font-medium text-[#005EB8] transition-colors hover:border-[#005EB8] hover:bg-slate-50 md:rounded-none md:border-slate-200 md:px-5 md:py-3 md:text-sm md:text-[#10233F] md:hover:border-[#64A70B]/45 md:hover:bg-transparent md:hover:text-[#10233F]"
                  >
                    Healthcare Work
                  </Link>
                </div>

                <div className="mt-3 border-t border-slate-200 pt-3 md:hidden">
                  <HeroPartnerStack layout="mobile" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
