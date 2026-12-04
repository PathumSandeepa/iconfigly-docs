"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { ensureGsapRegistered, gsap, REDUCED_MOTION_QUERY, useGSAP } from "@/lib/gsap";
import { site } from "@/content/site";
import { AppLink } from "@/components/ui/app-link";

function InlineOrangeBadge() {
  const badgeRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (!badgeRef.current) return;

      const mm = gsap.matchMedia();
      mm.add(REDUCED_MOTION_QUERY, () => {
        gsap.set(badgeRef.current, { clearProps: "all" });
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(badgeRef.current, {
          rotation: 12,
          y: -2,
          duration: 2.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      return () => mm.revert();
    },
    { scope: badgeRef },
  );

  return (
    <span
      ref={badgeRef}
      data-hero-badge-icon
      aria-hidden
      className="mx-1.5 inline-flex h-9 w-8 -translate-y-0.5 rotate-[9deg] flex-col justify-between rounded-[7px] border border-[#c2410c]/40 bg-[#ea580c] p-1.5 align-middle shadow-sm sm:mx-2.5 sm:h-12 sm:w-10 sm:rounded-[9px] sm:p-2 md:h-14 md:w-12 select-none will-change-transform"
    >
      <span className="block h-1 w-4 rounded-full bg-white/90 sm:h-1.5 sm:w-5" />
      <span className="space-y-1">
        <span className="block h-0.5 w-full rounded-full bg-white/75" />
        <span className="block h-0.5 w-3/4 rounded-full bg-white/60" />
      </span>
    </span>
  );
}

function HeroFannedDeck() {
  return (
    <div
      aria-hidden
      className="pointer-events-none relative mx-auto mt-8 flex h-40 max-w-4xl items-end justify-center px-2 sm:mt-10 sm:h-52 md:h-56 select-none"
    >
      {/* 1. Far-left Deep Black Card */}
      <div
        data-hero-card
        className="relative z-10 -mr-5 hidden h-36 w-28 translate-y-8 -rotate-12 overflow-hidden rounded-xl bg-[#141414] p-3 text-left text-white shadow-lg sm:block sm:h-44 sm:w-36 md:h-52 md:w-44"
      >
        <span className="block font-mono text-[9px] font-semibold uppercase tracking-widest text-zinc-400">
          Go 1.27 Core
        </span>
        <div className="mt-4 text-5xl font-black leading-none tracking-tighter text-white sm:text-6xl md:text-7xl">
          IDP
        </div>
      </div>

      {/* 2. Left Silver-Gray Card */}
      <div
        data-hero-card
        className="relative z-20 -mr-4 h-36 w-28 translate-y-4 -rotate-6 overflow-hidden rounded-xl bg-[#c9cdd3] p-3 text-left text-[#141414] shadow-md sm:-mr-6 sm:h-48 sm:w-36 md:h-56 md:w-44"
      >
        <div className="max-w-[5.25rem] text-left text-[9px] font-semibold leading-tight text-zinc-800 sm:text-[10px]">
          The Control Plane Spec
        </div>
        <div className="absolute -bottom-8 left-1/2 size-24 -translate-x-1/2 rounded-full border-[3px] border-[#141414]/85 sm:size-32" />
        <div className="absolute -bottom-3 left-1/2 size-12 -translate-x-1/2 rounded-full border-[2px] border-[#141414]/50 sm:size-16" />
      </div>

      {/* 3. Center-left Electric Yellow Card */}
      <div
        data-hero-card
        className="relative z-30 -mr-4 h-40 w-32 translate-y-2 -rotate-2 overflow-hidden rounded-xl bg-[#f2e518] p-3.5 text-left text-[#141414] shadow-md sm:-mr-5 sm:h-52 sm:w-40 md:h-60 md:w-48"
      >
        <p className="relative z-10 text-xs font-bold leading-snug tracking-tight text-[#141414] sm:text-sm md:text-base">
          Scoped
          <br />
          RBAC &amp;
          <br />
          Catalog
        </p>
        <div
          className="absolute -bottom-6 -right-6 size-32 rounded-full opacity-35 sm:size-40"
          style={{
            backgroundImage:
              "radial-gradient(#141414 1.35px, transparent 1.35px)",
            backgroundSize: "7px 7px",
          }}
        />
      </div>

      {/* 4. Center-right Crisp White Editorial Card */}
      <div
        data-hero-card
        className="relative z-40 -mr-4 h-40 w-32 translate-y-1 rotate-2 overflow-hidden rounded-xl border border-zinc-200/90 bg-white p-3.5 text-left text-[#141414] shadow-xl sm:-mr-6 sm:h-52 sm:w-40 md:h-60 md:w-48"
      >
        <div className="text-2xl font-black leading-[0.95] tracking-tighter text-[#141414] sm:text-3xl md:text-4xl">
          How
          <br />
          IDP
        </div>
        <p className="mt-3 text-[9px] font-medium leading-snug text-zinc-600 sm:text-[10px]">
          Unified service graph, UUIDv7 storage &amp; immutable audit chains.
        </p>
      </div>

      {/* 5. Back-right Vibrant Green Card */}
      <div
        data-hero-card
        className="relative z-20 -mr-10 h-36 w-28 translate-y-5 rotate-6 overflow-hidden rounded-xl bg-[#54d65a] p-3 pl-6 text-left text-white shadow-md sm:-mr-12 sm:h-44 sm:w-36 sm:pl-8 md:h-52 md:w-44 md:pl-10"
      >
        <p className="font-mono text-[8px] font-bold uppercase leading-tight tracking-wide text-white/95 sm:text-[9px]">
          &ldquo;ZERO LOCK-IN
          <br />
          SELF-HOSTED
          <br />
          POSTGRES 18&rdquo;
        </p>
      </div>

      {/* 6. Front-right Hot Pink / Magenta Card */}
      <div
        data-hero-card
        className="relative z-50 hidden h-36 w-28 translate-y-8 rotate-12 overflow-hidden rounded-xl bg-[#e84d98] p-3 text-left text-white shadow-xl sm:block sm:h-44 sm:w-36 md:h-52 md:w-44"
      >
        <span className="block text-[9px] font-semibold tracking-tight text-white/95 sm:text-[10px]">
          Audit Chain · SHA-256
        </span>
        <svg
          viewBox="0 0 120 80"
          fill="none"
          className="absolute -bottom-2 -right-2 h-24 w-32 text-white/75"
        >
          <path d="M15 80 A45 45 0 0 1 105 80" stroke="currentColor" strokeWidth="1.75" />
          <path d="M26 80 A34 34 0 0 1 94 80" stroke="currentColor" strokeWidth="1.75" />
          <path d="M37 80 A23 23 0 0 1 83 80" stroke="currentColor" strokeWidth="1.75" />
          <path d="M48 80 A12 12 0 0 1 72 80" stroke="currentColor" strokeWidth="1.75" />
        </svg>
      </div>
    </div>
  );
}

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const topMarkRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (!containerRef.current) return;

      const cards = Array.from(
        containerRef.current.querySelectorAll<HTMLElement>("[data-hero-card]"),
      );

      const mm = gsap.matchMedia();
      mm.add(REDUCED_MOTION_QUERY, () => {
        gsap.set(
          [
            topMarkRef.current,
            headlineRef.current,
            descRef.current,
            actionsRef.current,
            deckRef.current,
            ...cards,
          ],
          { clearProps: "all" },
        );
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        if (topMarkRef.current) {
          tl.from(topMarkRef.current, {
            y: -12,
            opacity: 0,
            duration: 0.6,
          });
        }

        if (headlineRef.current) {
          tl.from(
            headlineRef.current,
            {
              y: 24,
              opacity: 0,
              duration: 0.8,
            },
            "-=0.35",
          );
        }

        if (descRef.current) {
          tl.from(
            descRef.current,
            {
              y: 16,
              opacity: 0,
              duration: 0.65,
            },
            "-=0.5",
          );
        }

        if (actionsRef.current) {
          tl.from(
            actionsRef.current,
            {
              y: 14,
              opacity: 0,
              duration: 0.6,
            },
            "-=0.45",
          );
        }

        if (cards.length > 0) {
          tl.from(
            cards,
            {
              y: 48,
              opacity: 0,
              stagger: 0.06,
              duration: 0.75,
              ease: "power3.out",
              clearProps: "transform",
            },
            "-=0.4",
          );
        }

        if (deckRef.current) {
          gsap.to(deckRef.current, {
            y: -18,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.75,
            },
          });
        }
      });

      return () => mm.revert();
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      aria-label="Hero"
      className="mb-12 rounded-[2rem] bg-[#b5b8bf]/45 p-2.5 sm:mb-16 sm:p-4 md:p-5"
    >
      <div className="relative overflow-hidden rounded-[1.5rem] border border-zinc-200/80 bg-white px-5 pt-7 text-center shadow-sm sm:px-10 sm:pt-9 md:pt-10">
        {/* Top subtle emblem + version mark */}
        <div
          ref={topMarkRef}
          className="flex flex-col items-center justify-center gap-2"
        >
          <span
            aria-hidden
            className="inline-flex size-7 items-center justify-center rounded-md bg-[#141414] shadow-xs"
          >
            <span className="grid grid-cols-2 gap-0.5">
              <span className="size-1.5 rounded-[1px] bg-white" />
              <span className="size-1.5 rounded-[1px] bg-[#c9cdd3]" />
              <span className="size-1.5 rounded-[1px] bg-[#f2e518]" />
              <span className="size-1.5 rounded-[1px] bg-[#54d65a]" />
            </span>
          </span>
          <AppLink
            href="/releases"
            className="inline-flex items-center gap-1.5 text-[11px] font-medium text-zinc-500 transition-colors hover:text-[#111111]"
          >
            <span>Powered by {site.name}</span>
            <span className="text-zinc-300">•</span>
            <span className="font-mono text-zinc-700">v{site.version} GA</span>
            <span className="text-zinc-300">•</span>
            <span>v2.0 Active</span>
          </AppLink>
        </div>

        {/* Centerpiece crisp headline */}
        <h1
          ref={headlineRef}
          className="mx-auto mt-6 max-w-3xl text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#111111] sm:mt-8 sm:text-5xl md:text-[3.5rem] lg:text-[4rem]"
        >
          <span className="block">One Stop Control</span>
          <span className="block">
            Plane
            <InlineOrangeBadge />
            for Engineers.
          </span>
        </h1>

        {/* High-readability description */}
        <p
          ref={descRef}
          className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#6b7280] sm:mt-5 sm:text-base"
        >
          {site.description}
        </p>

        {/* Centered solid dark pill CTA + clean secondary action */}
        <div
          ref={actionsRef}
          className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-7"
        >
          <AppLink
            href="/docs"
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-[#111111] px-6 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 sm:h-11 sm:px-7 sm:text-sm"
          >
            View Documentation
          </AppLink>
          <AppLink
            href="/releases"
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-zinc-200 bg-white px-5 text-xs font-semibold text-[#111111] transition-colors hover:border-zinc-300 hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 sm:h-11 sm:px-6 sm:text-sm"
          >
            Release Notes
            <ArrowUpRight className="size-3.5 text-zinc-500" />
          </AppLink>
        </div>

        {/* Bottom fanned cards inspired by reference hero */}
        <div ref={deckRef} className="will-change-transform">
          <HeroFannedDeck />
        </div>
      </div>
    </section>
  );
}
