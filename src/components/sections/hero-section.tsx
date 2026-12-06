"use client";

import { useId, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { ensureGsapRegistered, gsap, REDUCED_MOTION_QUERY, useGSAP } from "@/lib/gsap";
import { site } from "@/content/site";
import { AppLink } from "@/components/ui/app-link";

const RIBBON_PATH =
  "M -60 155 C 85 245, 200 78, 312 102 C 392 118, 412 214, 458 202 C 498 192, 478 124, 524 128 C 566 132, 542 198, 592 188 C 638 178, 666 134, 698 160 C 728 184, 712 232, 750 218 C 790 202, 820 144, 872 166 C 924 188, 976 226, 1052 188 C 1142 142, 1184 74, 1134 62 C 1084 50, 1068 130, 1128 158 C 1188 186, 1310 156, 1500 104";

const HERO_PILLARS = [
  { label: "Go 1.27 Core", dotClass: "bg-coral" },
  { label: "PostgreSQL 18", dotClass: "bg-magenta" },
  { label: "Scoped RBAC", dotClass: "bg-violet" },
  { label: "SHA-256 Audit", dotClass: "bg-aqua" },
] as const;

export function HeroSection() {
  const uid = useId().replace(/:/g, "");
  const gradId = `hero-ribbon-grad-${uid}`;
  const glowId = `hero-ribbon-glow-${uid}`;
  const weaveClipId = `hero-ribbon-weave-${uid}`;

  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const wordmarkRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);
  const backPathRef = useRef<SVGPathElement>(null);
  const frontPathRef = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (!sectionRef.current) return;

      const targets = [
        eyebrowRef.current,
        wordmarkRef.current,
        descRef.current,
        actionsRef.current,
        pillarsRef.current,
      ].filter(Boolean);

      const mm = gsap.matchMedia();
      mm.add(REDUCED_MOTION_QUERY, () => {
        gsap.set(targets, { clearProps: "all" });
        if (backPathRef.current) gsap.set(backPathRef.current, { clearProps: "all" });
        if (frontPathRef.current) gsap.set(frontPathRef.current, { clearProps: "all" });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from(eyebrowRef.current, { y: 12, opacity: 0, duration: 0.45 })
          .from(wordmarkRef.current, { y: 20, opacity: 0, duration: 0.65 }, "-=0.25")
          .from(descRef.current, { y: 14, opacity: 0, duration: 0.5 }, "-=0.35")
          .from(actionsRef.current, { y: 14, opacity: 0, duration: 0.5 }, "-=0.32")
          .from(pillarsRef.current, { y: 12, opacity: 0, duration: 0.45 }, "-=0.3");

        const paths = [backPathRef.current, frontPathRef.current].filter(
          (el): el is SVGPathElement => Boolean(el),
        );
        for (const pathEl of paths) {
          const length = pathEl.getTotalLength();
          gsap.set(pathEl, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
          gsap.to(pathEl, {
            strokeDashoffset: 0,
            duration: 1.45,
            ease: "power2.inOut",
            delay: 0.15,
          });
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-wordmark"
      className="relative -mx-4 overflow-hidden px-4 pb-16 pt-6 sm:-mx-6 sm:px-6 sm:pb-20 sm:pt-10 lg:-mx-8 lg:px-8 lg:pb-24 lg:pt-12"
    >
      {/* Centered architectural dot-grid canvas inspired by reference */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-[26rem] max-w-4xl bg-dot-matrix opacity-90 sm:h-[31rem] md:h-[34rem]"
        style={{
          maskImage: "radial-gradient(ellipse 72% 72% at 50% 48%, black 52%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 72% 72% at 50% 48%, black 52%, transparent 100%)",
        }}
      />

      {/* Soft ambient palette halos */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/4 top-16 h-56 w-56 -translate-x-1/2 rounded-full bg-coral/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-1/4 top-14 h-60 w-60 translate-x-1/2 rounded-full bg-violet/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-28 h-48 w-64 -translate-x-1/2 rounded-full bg-aqua/8 blur-3xl"
      />

      {/* Top minimal release badge */}
      <div className="relative z-20 flex justify-center">
        <AppLink
          href="/releases"
          className="inline-flex items-center gap-2 rounded-full border border-zinc-200/90 bg-white/95 px-3.5 py-1.5 text-xs font-medium text-zinc-600 shadow-2xs backdrop-blur-xs transition-colors hover:border-magenta/40 hover:text-ink"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-aqua opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-aqua" />
          </span>
          <span className="font-semibold text-ink">v1.0 GA</span>
          <span className="text-zinc-300">•</span>
          <span>v2.0 Change-Safety Core Active</span>
        </AppLink>
      </div>

      {/* Centerpiece Wordmark + Weaving Flowing Ribbon */}
      <div className="relative mx-auto mt-8 flex max-w-6xl flex-col items-center justify-center py-6 sm:mt-10 sm:py-10 md:py-12">
        {/* Back Ribbon Layer (passes behind wordmark) */}
        <svg
          aria-hidden
          viewBox="0 0 1440 280"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-x-0 top-1/2 z-10 h-44 w-full -translate-y-1/2 overflow-visible sm:h-56 md:h-64"
        >
          <defs>
            <linearGradient id={gradId} x1="0" y1="140" x2="1440" y2="140" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f79f79" />
              <stop offset="28%" stopColor="#f47463" />
              <stop offset="52%" stopColor="#df488e" />
              <stop offset="76%" stopColor="#9333ea" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
            <filter id={glowId} x="-10%" y="-40%" width="120%" height="180%">
              <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#df488e" floodOpacity="0.22" />
            </filter>
            <clipPath id={weaveClipId}>
              {/* Segments where the spline weaves in front of the iConfigly. letters */}
              <rect x="445" y="0" width="142" height="280" />
              <rect x="700" y="0" width="182" height="280" />
            </clipPath>
          </defs>
          <path
            ref={backPathRef}
            d={RIBBON_PATH}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="8.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter={`url(#${glowId})`}
          />
        </svg>

        {/* Eyebrow + Giant Wordmark Layer */}
        <div className="relative z-20 inline-flex flex-col items-start px-2">
          <span
            ref={eyebrowRef}
            className="mb-1 ml-1 text-sm font-bold tracking-tight text-coral-hover sm:mb-1.5 sm:text-base md:text-xl"
          >
            Control Plane
          </span>
          <h1
            id="hero-wordmark"
            ref={wordmarkRef}
            className="select-none text-[3.75rem] font-extrabold leading-[0.94] tracking-[-0.045em] text-ink sm:text-[5.75rem] md:text-[7.25rem] lg:text-[8.5rem]"
          >
            iConfigly.
          </h1>
        </div>

        {/* Front Ribbon Layer (passes cleanly in front of select letter strokes for depth) */}
        <svg
          aria-hidden
          viewBox="0 0 1440 280"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-x-0 top-1/2 z-30 h-44 w-full -translate-y-1/2 overflow-visible sm:h-56 md:h-64"
        >
          <defs>
            <linearGradient id={`${gradId}-front`} x1="0" y1="140" x2="1440" y2="140" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f79f79" />
              <stop offset="28%" stopColor="#f47463" />
              <stop offset="52%" stopColor="#df488e" />
              <stop offset="76%" stopColor="#9333ea" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
            <clipPath id={weaveClipId}>
              {/* Segments where the spline weaves in front of the iConfigly. letters */}
              <rect x="445" y="0" width="142" height="280" />
              <rect x="700" y="0" width="182" height="280" />
            </clipPath>
          </defs>
          <path
            ref={frontPathRef}
            d={RIBBON_PATH}
            fill="none"
            stroke={`url(#${gradId}-front)`}
            strokeWidth="8.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            clipPath={`url(#${weaveClipId})`}
          />
        </svg>
      </div>

      {/* Concise Description + Signature Gradient Pill CTA */}
      <div className="relative z-20 mx-auto flex max-w-2xl flex-col items-center text-center">
        <p ref={descRef} className="mt-1 text-sm leading-relaxed text-zinc-600 sm:text-base">
          {site.description}
        </p>

        <div ref={actionsRef} className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
          <AppLink
            href="/docs"
            className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-hero-gradient px-7 text-xs font-bold tracking-wide text-white shadow-[0_12px_28px_-6px_rgba(223,72,142,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-6px_rgba(124,58,237,0.52)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magenta focus-visible:ring-offset-2 sm:h-12 sm:px-8 sm:text-sm"
          >
            <span>Explore Docs</span>
            <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </AppLink>

          <AppLink
            href={site.links.console}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-6 text-xs font-semibold text-ink shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-aqua/60 hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua focus-visible:ring-offset-2 sm:h-12 sm:px-7 sm:text-sm"
          >
            <span className="size-2 rounded-full bg-aqua" />
            <span>Open Console</span>
            <ArrowUpRight className="size-3.5 text-zinc-500" />
          </AppLink>
        </div>

        {/* Minimal 4-color architecture strip */}
        <div
          ref={pillarsRef}
          className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-zinc-500"
        >
          {HERO_PILLARS.map((pillar) => (
            <span key={pillar.label} className="inline-flex items-center gap-2">
              <span className={`size-2 rounded-full ${pillar.dotClass}`} />
              <span>{pillar.label}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
