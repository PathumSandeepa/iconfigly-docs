"use client";

import { useRef } from "react";
import { ArrowUpRight, Layers, Lock, Presentation, Radio, ShieldCheck } from "lucide-react";
import { ensureGsapRegistered, gsap, REDUCED_MOTION_QUERY, useGSAP } from "@/lib/gsap";
import { site } from "@/content/site";
import { AppLink } from "@/components/ui/app-link";

const TECH_LOGOS = [
  { name: "Go 1.27", style: "font-sans italic font-bold tracking-tight" },
  { name: "PostgreSQL 18", style: "font-sans font-extrabold tracking-tight" },
  { name: "Next.js 16", style: "font-mono font-semibold tracking-tight" },
  { name: "Docker Compose", style: "font-serif font-semibold tracking-normal" },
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
      className="relative flex min-h-[calc(100vh-4rem)] w-full flex-col justify-between overflow-hidden bg-white px-6 pb-8 pt-6 sm:px-10 sm:pb-10 sm:pt-10 lg:px-14 xl:px-20"
    >
      {/* Full-width subtle architectural dot-matrix backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-dot-matrix opacity-40"
        style={{
          maskImage: "radial-gradient(ellipse 82% 72% at 50% 46%, black 35%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 82% 72% at 50% 46%, black 35%, transparent 100%)",
        }}
      />

      {/* Full-page balanced 3-zone layout: Left Edge Anchor | Expansive Center Collage | Right Edge Anchor */}
      <div className="relative z-10 my-auto flex w-full items-center justify-between gap-6 py-4">
        {/* Left Edge Column (fills left side purposefully on wide screens) */}
        <div className="hidden w-52 shrink-0 flex-col justify-between gap-12 2xl:flex xl:flex" aria-hidden>
          <div className="rounded-2xl border border-zinc-200/90 bg-white/95 p-4 shadow-xs">
            <div className="flex items-center gap-2 text-xs font-bold text-ink">
              <span className="size-2 rounded-full bg-signal" />
              <span>DDD Modular Monolith</span>
            </div>
            <p className="mt-1.5 font-mono text-[11px] text-zinc-500">
              internal/&#123;service,binding,access&#125;
            </p>
            <div className="mt-3 flex items-center gap-1.5">
              <span className="rounded-md bg-canvas px-2 py-0.5 font-mono text-[10px] font-bold text-signal">DEV</span>
              <span className="rounded-md bg-canvas px-2 py-0.5 font-mono text-[10px] font-bold text-ink">QA</span>
              <span className="rounded-md bg-canvas px-2 py-0.5 font-mono text-[10px] font-bold text-ink">UAT</span>
              <span className="rounded-md bg-ink px-2 py-0.5 font-mono text-[10px] font-bold text-white">PROD</span>
            </div>
          </div>

          <div className="flex items-center gap-3 pl-2">
            <span className="size-3.5 rounded-full bg-signal" />
            <span className="size-2 rounded-full bg-mint" />
            <span className="text-xs font-semibold text-zinc-500">Zero external lock-in</span>
          </div>
        </div>

        {/* Centerpiece Interlocking Modular Pill Collage (scaled up for full-page presence) */}
        <div className="relative mx-auto flex flex-1 flex-col items-center">
          {/* Warm orange ambient under-glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-[88%] max-w-5xl -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal/20 blur-3xl"
          />

          {/* Decorative floating dots around collage */}
          <span aria-hidden className="pointer-events-none absolute left-2 top-1/2 size-2.5 rounded-full bg-mint sm:left-8" />
          <span aria-hidden className="pointer-events-none absolute bottom-12 left-8 size-3.5 rounded-full bg-signal sm:left-16" />
          <span aria-hidden className="pointer-events-none absolute bottom-10 right-8 size-3.5 rounded-full bg-signal sm:right-16" />
          <span aria-hidden className="pointer-events-none absolute bottom-20 right-4 size-2.5 rounded-full bg-mint sm:right-10" />

          <h1 id="hero-heading" className="sr-only">
            iconfigly control plane — Self-Hosted Internal Developer Platform
          </h1>

          {/* ROW 1: [ iconfigly ] ===orange=== ( vector cube ) ( amber orb ) */}
          <div
            ref={row1Ref}
            className="relative z-20 flex items-center justify-center drop-shadow-[0_22px_36px_rgba(255,72,0,0.2)]"
          >
            <div className="relative flex items-center rounded-full bg-signal p-1 pr-0 shadow-sm">
              <div className="relative z-10 flex h-16 items-center rounded-full border-2 border-signal bg-white px-7 sm:h-24 sm:px-11 md:h-28 md:px-14 lg:h-32 lg:px-16">
                <span className="text-[2.25rem] font-extrabold leading-none tracking-[-0.045em] text-ink sm:text-[3.75rem] md:text-[4.75rem] lg:text-[5.75rem]">
                  iconfigly
                </span>
              </div>

              <div className="hidden h-16 w-10 bg-signal sm:block sm:h-24 sm:w-16 md:h-28 md:w-24 lg:h-32 lg:w-32" />

              <div className="relative flex h-16 items-center rounded-full bg-gradient-to-r from-white via-[#ffe8c2] to-amber pl-1 pr-4 sm:h-24 sm:pr-7 md:h-28 md:pr-9 lg:h-32 lg:pr-11">
                <div className="flex size-14 items-center justify-center rounded-full border-2 border-signal/70 bg-white shadow-xs sm:size-20 md:size-24 lg:size-28">
                  <svg viewBox="0 0 40 40" className="size-8 sm:size-12 md:size-14 lg:size-16" fill="none" aria-hidden>
                    <path d="M20 7L31 13V26L20 32L9 26V13L20 7Z" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1.5" />
                    <path d="M20 7V19.5M31 13L20 19.5M9 13L20 19.5" stroke="#3b82f6" strokeWidth="1.4" />
                    <rect x="18" y="17.5" width="4" height="4" fill="#ffffff" stroke="#3b82f6" strokeWidth="1.2" />
                  </svg>
                </div>
                <div className="ml-2.5 hidden size-12 rounded-full bg-gradient-to-br from-[#fde68a] via-amber to-signal opacity-90 sm:block sm:size-16 md:size-20 lg:size-22" />
              </div>
            </div>
          </div>

          {/* ROW 2: ( control (amber orb) )   [ dark speech bubble: iconfigly Core ] */}
          <div
            ref={row2Ref}
            className="relative z-20 -mt-2 flex flex-wrap items-center justify-center gap-3 sm:-mt-3 sm:gap-5"
          >
            <div className="flex h-15 items-center gap-3.5 rounded-full bg-amber-pill pl-7 pr-2 shadow-[0_16px_30px_-10px_rgba(255,72,0,0.45)] sm:h-22 sm:pl-11 sm:pr-2.5 md:h-24 md:pl-14 lg:h-28 lg:pl-16">
              <span className="text-[1.95rem] font-extrabold leading-none tracking-[-0.035em] text-white sm:text-[3.25rem] md:text-[4rem] lg:text-[4.75rem]">
                control
              </span>
              <span className="flex size-11 items-center justify-center rounded-full bg-white shadow-inner sm:size-16 md:size-18 lg:size-22">
                <span className="size-5 rounded-full bg-gradient-to-br from-[#fef08a] via-amber to-signal shadow-xs sm:size-7 lg:size-9" />
              </span>
            </div>

            <div className="relative flex h-15 items-center rounded-full rounded-bl-sm bg-gradient-to-r from-ink via-[#26262a] to-[#52525b] px-3.5 shadow-md sm:h-22 sm:px-5 md:h-24 lg:h-28 lg:px-6">
              <div className="flex items-center gap-3 rounded-full bg-white px-4 py-2 shadow-xs sm:px-5 sm:py-2.5 lg:px-6 lg:py-3">
                <span className="relative flex size-7 shrink-0 items-center justify-center rounded-full bg-signal text-white sm:size-9 lg:size-10">
                  <Layers className="size-4 lg:size-5" />
                  <span className="absolute -right-0.5 -top-0.5 size-3 rounded-full border-2 border-white bg-mint" />
                </span>
                <div className="flex flex-col leading-tight">
                  <span className="text-xs font-bold text-ink sm:text-sm lg:text-base">iconfigly Core</span>
                  <span className="text-[10px] text-zinc-500 sm:text-xs">@control-plane · v1.0 GA</span>
                </div>
              </div>
            </div>
          </div>

          {/* ROW 3: ( (catalog icon) ===orange=== [ plane. ] ) + dashed arrow */}
          <div ref={row3Ref} className="relative z-20 -mt-2 flex items-center justify-center sm:-mt-3">
            <div className="relative flex items-center rounded-full bg-signal p-1.5 shadow-[0_16px_30px_-10px_rgba(255,72,0,0.42)]">
              <div className="flex h-14 items-center pl-2.5 pr-4 sm:h-20 sm:pl-4 sm:pr-6 md:h-22 md:pr-8 lg:h-24 lg:pr-10">
                <span className="flex size-11 items-center justify-center rounded-full border-2 border-white/90 text-white sm:size-15 md:size-16 lg:size-18">
                  <Presentation className="size-5 sm:size-7 lg:size-8" />
                </span>
              </div>

              <div className="relative flex h-14 items-center rounded-full bg-white px-7 shadow-xs sm:h-20 sm:px-11 md:h-22 md:px-14 lg:h-24 lg:px-16">
                <span className="bg-gradient-to-r from-ink via-ink to-zinc-400 bg-clip-text text-[2.1rem] font-extrabold leading-none tracking-[-0.04em] text-transparent sm:text-[3.5rem] md:text-[4.25rem] lg:text-[4.85rem]">
                  plane.
                </span>
                <span
                  aria-hidden
                  className="absolute -right-1.5 top-1/2 size-3.5 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#fde047] to-signal shadow-xs"
                />
              </div>
            </div>

            <svg
              aria-hidden
              viewBox="0 0 110 86"
              fill="none"
              className="pointer-events-none absolute -bottom-16 -right-12 hidden h-22 w-26 sm:block lg:-right-16 lg:h-24 lg:w-28"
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
            <div className="flex items-center gap-1 rounded-full bg-signal p-1.5 shadow-[0_20px_36px_-12px_rgba(255,72,0,0.45)]">
              <div className="flex size-13 items-center justify-center rounded-full bg-sand sm:size-17 md:size-19 lg:size-21">
                <span className="flex size-8 items-center justify-center rounded-md bg-ink text-xs font-extrabold leading-none text-white sm:size-10">
                  iC.
                </span>
              </div>
              <div className="flex size-13 items-center justify-center rounded-full bg-ink sm:size-17 md:size-19 lg:size-21">
                <span className="relative flex size-9 items-center justify-center rounded-full border border-zinc-700 sm:size-12">
                  <span className="absolute left-2 top-2 size-2.5 rounded-full bg-white" />
                </span>
              </div>
              <div className="flex size-13 items-center justify-center rounded-full bg-white sm:size-17 md:size-19 lg:size-21">
                <svg viewBox="0 0 32 32" className="size-7 sm:size-8" fill="none" aria-hidden>
                  <path d="M22 8C15 10 12 16 22 24" stroke="#141416" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M8 16H14" stroke="#71717a" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="2 2" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Right Edge Column (symmetrical architectural anchor) */}
        <div className="hidden w-52 shrink-0 flex-col items-end justify-between gap-12 xl:flex" aria-hidden>
          <div className="w-full rounded-2xl border border-zinc-200/90 bg-white/95 p-4 text-right shadow-xs">
            <div className="flex items-center justify-end gap-2 text-xs font-bold text-ink">
              <span>Zero-Trust Ledger</span>
              <ShieldCheck className="size-3.5 text-mint" />
            </div>
            <p className="mt-1.5 font-mono text-[11px] text-zinc-500">
              SHA-256 · Argon2id · RBAC
            </p>
            <div className="mt-3 flex items-center justify-end gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-md bg-mint/15 px-2 py-0.5 font-mono text-[10px] font-bold text-mint-hover">
                <Lock className="size-2.5" />
                TRIGGER LOCKED
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 pr-2">
            <span className="text-xs font-semibold text-zinc-500">100% Self-Hosted</span>
            <span className="size-2 rounded-full bg-amber" />
            <span className="size-3.5 rounded-full bg-signal" />
          </div>
        </div>
      </div>

      {/* Subtle Tech Wordmark Strip */}
      <div className="relative z-10 mx-auto my-3 flex w-full max-w-4xl flex-wrap items-center justify-center gap-x-12 gap-y-2 sm:gap-x-16">
        {TECH_LOGOS.map((item) => (
          <span key={item.name} className={`text-sm text-zinc-400 sm:text-base ${item.style}`}>
            {item.name}
          </span>
        ))}
      </div>

      {/* Full-Width Bottom Split Bar */}
      <div
        ref={bottomBarRef}
        className="relative z-10 flex w-full flex-col justify-between gap-6 border-t border-zinc-200/80 pt-6 lg:flex-row lg:items-center"
      >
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

        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
          <p className="max-w-lg text-xs leading-relaxed text-zinc-600 sm:text-sm">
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
