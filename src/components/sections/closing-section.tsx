"use client";

import { useId, useRef } from "react";
import { ensureGsapRegistered, gsap, REDUCED_MOTION_QUERY, useGSAP } from "@/lib/gsap";
import { site } from "@/content/site";

export function ClosingSection() {
  const gradId = useId().replace(/:/g, "");
  const sectionRef = useRef<HTMLElement>(null);
  const quoteRef = useRef<HTMLParagraphElement>(null);
  const authorRef = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (!sectionRef.current) return;

      const mm = gsap.matchMedia();
      mm.add(REDUCED_MOTION_QUERY, () => {
        gsap.set([quoteRef.current, authorRef.current], { clearProps: "all" });
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (quoteRef.current) {
          gsap.fromTo(
            quoteRef.current,
            { y: 36, scale: 0.94, opacity: 0.15 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 92%",
                end: "top 58%",
                scrub: 0.8,
              },
            },
          );
        }

        if (authorRef.current) {
          gsap.fromTo(
            authorRef.current,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 86%",
                end: "top 56%",
                scrub: 0.7,
              },
            },
          );
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="relative flex w-full flex-col items-center gap-6 overflow-hidden border-t border-zinc-200/80 bg-zinc-50/50 px-6 py-20 text-center sm:px-10 md:py-28 lg:px-16"
    >
      {/* Centered dot-grid fade mirroring hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 mx-auto max-w-3xl bg-dot-matrix opacity-75"
        style={{
          maskImage: "radial-gradient(ellipse 70% 70% at 50% 50%, black 45%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 70% at 50% 50%, black 45%, transparent 100%)",
        }}
      />

      {/* Edge-to-edge gentle spline wave echoing hero */}
      <svg
        aria-hidden
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-1/2 h-24 w-full -translate-y-1/2 opacity-40"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="45" x2="1440" y2="45" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f47463" />
            <stop offset="45%" stopColor="#df488e" />
            <stop offset="78%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <path
          d="M -20 58 C 280 6, 540 86, 760 40 C 990 -6, 1220 78, 1460 24"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>

      <p
        ref={quoteRef}
        className="relative z-10 text-3xl font-extrabold leading-snug tracking-tight text-ink sm:text-4xl md:text-5xl will-change-transform"
      >
        Keep{" "}
        <span className="inline-flex items-center rounded-full border-2 border-coral/60 bg-white px-5 py-0.5 text-ink shadow-2xs">
          shipping
        </span>{" "}
        until you
        <br />
        own your <span className="text-hero-gradient">platform.</span>
      </p>

      <p ref={authorRef} className="relative z-10 text-sm text-zinc-600">
        <span className="font-semibold text-ink">{site.author.name}</span>
        <br />
        <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
          <span className="size-1.5 rounded-full bg-aqua" />
          {site.author.role}
        </span>
      </p>
    </section>
  );
}
