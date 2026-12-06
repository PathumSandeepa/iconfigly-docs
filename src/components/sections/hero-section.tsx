"use client";

import { useRef } from "react";
import { ArrowUpRight, Presentation, Radio, ShieldCheck, Layers } from "lucide-react";
import { ensureGsapRegistered, gsap, REDUCED_MOTION_QUERY, useGSAP } from "@/lib/gsap";
import { site } from "@/content/site";
import { AppLink } from "@/components/ui/app-link";

const TECH_LOGOS = [
  { name: "Go 1.27", style: "font-sans italic font-bold tracking-tight" },
  { name: "PostgreSQL 18", style: "font-sans font-extrabold tracking-tight" },
  { name: "Next.js 16", style: "font-mono font-semibold tracking-tight" },
  { name: "Docker", style: "font-serif font-semibold tracking-normal" },
] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const row3Ref = useRef<HTMLDivElement>(null);
  const row4Ref = useRef<HTMLDivElement>(null);
  const bottomBarRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (!sectionRef.current) return;

      const rows = [row1Ref.current, row2Ref.current, row3Ref.current, row4Ref.current].filter(Boolean);
      const mm = gsap.matchMedia();

      mm.add(REDUCED_MOTION_QUERY, () => {
        gsap.set([...rows, bottomBarRef.current].filter(Boolean), { clearProps: "all" });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from(rows, {
          y: 22,
          opacity: 0,
          scale: 0.97,
          stagger: 0.08,
          duration: 0.65,
          clearProps: "transform",
        }).from(
          bottomBarRef.current,
          {
            y: 16,
            opacity: 0,
            duration: 0.5,
            clearProps: "transform",
          },
          "-=0.25",
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100vh-4rem)] w-full flex-col justify-between overflow-hidden bg-white px-6 pb-8 pt-8 sm:px-10 sm:pb-10 sm:pt-12 lg:px-16"
    >
      {/* Subtle architectural background accents */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-10 mx-auto h-[28rem] max-w-5xl bg-dot-matrix opacity-45"
        style={{
          maskImage: "radial-gradient(ellipse 68% 68% at 50% 48%, black 35%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 68% 68% at 50% 48%, black 35%, transparent 100%)",
        }}
      />

      {/* Main balanced 3-zone grid: Left Flank | Center Pill Collage | Right Flank */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-[96rem] grid-cols-1 items-center gap-6 py-4 xl:grid-cols-[12rem_minmax(0,1fr)_12rem]">
        {/* Left Flanking Elements (balances wide desktop screens cleanly) */}
        <div className="hidden h-full flex-col justify-between py-6 xl:flex" aria-hidden>
          <div className="flex flex-col items-start gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-zinc-700 shadow-2xs">
              <span className="size-2 rounded-full bg-signal" />
              DDD Modular Monolith
            </span>
            <div className="ml-4 flex items-center gap-4">
              <span className="size-2.5 rounded-full bg-mint" />
              <span className="size-1.5 rounded-full bg-signal/60" />
            </div>
          </div>

          <div className="flex flex-col items-start gap-3 pl-2">
            <div className="flex items-center gap-3">
              <span className="size-3.5 rounded-full bg-signal" />
              <span className="size-1.5 rounded-full bg-ink" />
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-amber/35 bg-amber/10 px-3 py-1 text-[11px] font-semibold text-ink">
              <Layers className="size-3 text-signal" />
              DEV · QA · UAT · PROD
            </span>
          </div>
        </div>

        {/* Centerpiece Interlocking Modular Pill Collage */}
        <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center">
          {/* Warm orange ambient under-glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal/20 blur-3xl"
          />

          {/* Decorative floating dots on left & right of collage */}
          <span aria-hidden className="pointer-events-none absolute left-2 top-1/2 size-2 rounded-full bg-mint sm:left-6" />
          <span aria-hidden className="pointer-events-none absolute bottom-10 left-6 size-3 rounded-full bg-signal sm:left-14" />
          <span aria-hidden className="pointer-events-none absolute right-4 bottom-8 size-3 rounded-full bg-signal sm:right-12" />
          <span aria-hidden className="pointer-events-none absolute right-2 bottom-16 size-2 rounded-full bg-mint sm:right-6" />

          {/* Accessible H1 for screen readers & SEO */}
          <h1 id="hero-heading" className="sr-only">
            iconfigly control plane — Self-Hosted Internal Developer Platform
          </h1>

          {/* ROW 1: [ iconfigly ] ===orange=== ( vector cube ) ( amber orb ) */}
          <div
            ref={row1Ref}
            className="relative z-20 flex items-center justify-center drop-shadow-[0_18px_30px_rgba(255,72,0,0.18)]"
          >
            <div className="relative flex items-center rounded-full bg-signal p-0.5 pr-0 shadow-sm">
              {/* White bordered wordmark pill */}
              <div className="relative z-10 flex h-14 items-center rounded-full border-2 border-signal bg-white px-6 sm:h-20 sm:px-9 md:h-24 md:px-11">
                <span className="text-[2rem] font-extrabold leading-none tracking-[-0.04em] text-ink sm:text-[3.25rem] md:text-[4rem]">
                  iconfigly
                </span>
              </div>

              {/* Solid signal orange bridge */}
              <div className="hidden h-14 w-8 bg-signal sm:block sm:h-20 sm:w-14 md:h-24 md:w-20" />

              {/* Right white geometry circle + amber orb */}
              <div className="relative flex h-14 items-center rounded-full bg-gradient-to-r from-white via-[#ffe8c2] to-amber pl-1 pr-3 sm:h-20 sm:pr-6 md:h-24 md:pr-8">
                <div className="flex size-12 items-center justify-center rounded-full border-2 border-signal/70 bg-white shadow-xs sm:size-18 md:size-22">
                  {/* Isometric blueprint cube icon matching reference blue vector diagram */}
                  <svg viewBox="0 0 40 40" className="size-7 sm:size-10 md:size-12" fill="none" aria-hidden>
                    <path d="M20 7L31 13V26L20 32L9 26V13L20 7Z" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1.5" />
                    <path d="M20 7V19.5M31 13L20 19.5M9 13L20 19.5" stroke="#3b82f6" strokeWidth="1.4" />
                    <rect x="18" y="17.5" width="4" height="4" fill="#ffffff" stroke="#3b82f6" strokeWidth="1.2" />
                  </svg>
                </div>
                <div className="ml-2 hidden size-10 rounded-full bg-gradient-to-br from-[#fde68a] via-amber to-signal opacity-90 sm:block sm:size-14 md:size-16" />
              </div>
            </div>
          </div>

          {/* ROW 2: ( control (amber orb) )   [ dark speech bubble: iconfigly Core ] */}
          <div
            ref={row2Ref}
            className="relative z-20 -mt-2 flex flex-wrap items-center justify-center gap-2.5 sm:-mt-3 sm:gap-4"
          >
            {/* Amber -> Orange gradient pill with golden node */}
            <div className="flex h-13 items-center gap-3 rounded-full bg-amber-pill pl-6 pr-2 shadow-[0_14px_26px_-10px_rgba(255,72,0,0.45)] sm:h-18 sm:pl-9 sm:pr-2.5 md:h-20 md:pl-10">
              <span className="text-[1.75rem] font-extrabold leading-none tracking-[-0.03em] text-white sm:text-[2.75rem] md:text-[3.25rem]">
                control
              </span>
              <span className="flex size-10 items-center justify-center rounded-full bg-white shadow-inner sm:size-14 md:size-16">
                <span className="size-4 rounded-full bg-gradient-to-br from-[#fef08a] via-amber to-signal shadow-xs sm:size-6" />
              </span>
            </div>

            {/* Dark charcoal speech-bubble card echoing reference mini profile */}
            <div className="relative flex h-13 items-center rounded-full rounded-bl-sm bg-gradient-to-r from-ink via-[#26262a] to-[#52525b] px-3 shadow-md sm:h-18 sm:px-4 md:h-20">
              <div className="flex items-center gap-2.5 rounded-full bg-white px-3 py-1.5 shadow-xs sm:px-4 sm:py-2">
                <span className="relative flex size-6 shrink-0 items-center justify-center rounded-full bg-signal text-white sm:size-7">
                  <Layers className="size-3.5" />
                  <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full border-2 border-white bg-mint" />
                </span>
                <div className="flex flex-col leading-tight">
                  <span className="text-[11px] font-bold text-ink sm:text-xs">iconfigly Core</span>
                  <span className="text-[9px] text-zinc-500 sm:text-[10px]">@control-plane · v1.0 GA</span>
                </div>
              </div>
            </div>
          </div>

          {/* ROW 3: ( (presentation/catalog icon) ===orange=== [ plane. ] ) + dashed arrow */}
          <div ref={row3Ref} className="relative z-20 -mt-2 flex items-center justify-center sm:-mt-3">
            <div className="relative flex items-center rounded-full bg-signal p-1 shadow-[0_14px_28px_-10px_rgba(255,72,0,0.4)]">
              {/* Left orange icon circle */}
              <div className="flex h-12 items-center pl-2 pr-3 sm:h-16 sm:pl-3 sm:pr-5 md:h-18">
                <span className="flex size-10 items-center justify-center rounded-full border-2 border-white/90 text-white sm:size-13 md:size-14">
                  <Presentation className="size-5 sm:size-6" />
                </span>
              </div>

              {/* Right white "plane." pill */}
              <div className="relative flex h-12 items-center rounded-full bg-white px-6 shadow-xs sm:h-16 sm:px-9 md:h-18 md:px-11">
                <span className="bg-gradient-to-r from-ink via-ink to-zinc-400 bg-clip-text text-[1.85rem] font-extrabold leading-none tracking-[-0.035em] text-transparent sm:text-[2.9rem] md:text-[3.4rem]">
                  plane.
                </span>
                {/* Amber node dot on right edge */}
                <span
                  aria-hidden
                  className="absolute -right-1.5 top-1/2 size-3 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#fde047] to-signal shadow-xs"
                />
              </div>
            </div>

            {/* Dashed technical callout curve linking Row 3 dot into Row 4 */}
            <svg
              aria-hidden
              viewBox="0 0 110 86"
              fill="none"
              className="pointer-events-none absolute -bottom-14 -right-11 hidden h-20 w-24 sm:block md:-right-14"
            >
              <path
                d="M 8 8 H 58 C 76 8, 86 20, 86 38 V 54 C 86 68, 76 74, 58 74 H 14"
                stroke="#71717a"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                strokeLinecap="round"
              />
              <path d="M 20 69 L 12 74 L 20 79" stroke="#52525b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          {/* ROW 4: Bottom 3 touching circular nodes inside orange track */}
          <div ref={row4Ref} className="relative z-10 -mt-2 flex items-center justify-center sm:-mt-3">
            <div className="flex items-center gap-0.5 rounded-full bg-signal p-1 shadow-[0_18px_32px_-12px_rgba(255,72,0,0.45)]">
              {/* Circle 1: Warm sand with square dark badge */}
              <div className="flex size-12 items-center justify-center rounded-full bg-sand sm:size-15 md:size-16">
                <span className="flex size-7 items-center justify-center rounded-md bg-ink text-[10px] font-extrabold leading-none text-white sm:size-8">
                  iC.
                </span>
              </div>
              {/* Circle 2: Obsidian dark ring lens */}
              <div className="flex size-12 items-center justify-center rounded-full bg-ink sm:size-15 md:size-16">
                <span className="relative flex size-8 items-center justify-center rounded-full border border-zinc-700 sm:size-10">
                  <span className="absolute left-1.5 top-1.5 size-2 rounded-full bg-white" />
                </span>
              </div>
              {/* Circle 3: Crisp white with tangent arc vector */}
              <div className="flex size-12 items-center justify-center rounded-full bg-white sm:size-15 md:size-16">
                <svg viewBox="0 0 32 32" className="size-6 sm:size-7" fill="none" aria-hidden>
                  <path d="M22 8C15 10 12 16 22 24" stroke="#141416" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M8 16H14" stroke="#71717a" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="2 2" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Right Flanking Elements (symmetrical balance to left side) */}
        <div className="hidden h-full flex-col items-end justify-between py-6 xl:flex" aria-hidden>
          <div className="flex flex-col items-end gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-zinc-700 shadow-2xs">
              <ShieldCheck className="size-3.5 text-mint" />
              SHA-256 Verified
            </span>
            <div className="mr-4 flex items-center gap-4">
              <span className="size-1.5 rounded-full bg-ink/50" />
              <span className="size-2.5 rounded-full bg-amber" />
            </div>
          </div>

          <div className="flex flex-col items-end gap-3 pr-2">
            <div className="flex items-center gap-3">
              <span className="size-2 rounded-full bg-mint" />
              <span className="size-3 rounded-full bg-signal" />
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-sand/70 px-3 py-1 text-[11px] font-semibold text-ink">
              Zero Cloud Lock-In
            </span>
          </div>
        </div>
      </div>

      {/* Subtle Tech Wordmark Strip (echoing reference tool logos) */}
      <div className="relative z-10 mx-auto my-4 flex w-full max-w-3xl flex-wrap items-center justify-center gap-x-10 gap-y-2 sm:gap-x-14">
        {TECH_LOGOS.map((item) => (
          <span key={item.name} className={`text-sm text-zinc-400 sm:text-base ${item.style}`}>
            {item.name}
          </span>
        ))}
      </div>

      {/* Bottom Split Bar: Left Metrics + LIVE Badge | Right Narrative + Black Pill CTA */}
      <div
        ref={bottomBarRef}
        className="relative z-10 mx-auto flex w-full max-w-[96rem] flex-col justify-between gap-6 border-t border-zinc-200/80 pt-6 lg:flex-row lg:items-center"
      >
        {/* Left Stats & LIVE Indicator */}
        <div className="flex flex-wrap items-center gap-6 sm:gap-8">
          <div className="flex flex-col">
            <span className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">20+</span>
            <span className="text-xs font-medium text-zinc-500">Go Packages</span>
          </div>

          <div className="h-8 w-px bg-zinc-200" aria-hidden />

          <div className="flex flex-col">
            <span className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">22 ADRs</span>
            <span className="text-xs font-medium text-zinc-500">Blueprints</span>
          </div>

          <AppLink
            href="/releases"
            className="inline-flex items-center gap-2 rounded-lg bg-live px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider text-white shadow-xs transition-transform hover:-translate-y-0.5"
          >
            <span>LIVE</span>
            <Radio className="size-4 animate-pulse" />
          </AppLink>
        </div>

        {/* Right Summary + Primary Obsidian Pill CTA */}
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
          <p className="max-w-md text-xs leading-relaxed text-zinc-600 sm:text-sm">
            {site.description}
          </p>

          <div className="flex shrink-0 items-center gap-2.5">
            <AppLink
              href="/docs"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ink px-6 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-signal"
            >
              <span>Explore Docs</span>
              <ArrowUpRight className="size-4" />
            </AppLink>
            <AppLink
              href="/architecture"
              className="inline-flex h-11 items-center justify-center rounded-full border border-zinc-200 bg-white px-5 text-xs font-semibold text-ink transition-colors hover:border-ink"
            >
              Architecture
            </AppLink>
          </div>
        </div>
      </div>
    </section>
  );
}
