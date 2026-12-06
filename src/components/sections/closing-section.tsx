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
      className="relative mt-16 flex flex-col items-center gap-6 overflow-hidden rounded-3xl px-4 pb-10 pt-12 text-center"
    >
      {/* Centered dot-grid fade mirroring hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 mx-auto max-w-2xl bg-dot-matrix opacity-70"
        style={{
          maskImage: "radial-gradient(ellipse 70% 70% at 50% 50%, black 45%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 70% at 50% 50%, black 45%, transparent 100%)",
        }}
      />

      {/* Delicate spline wave echoing hero */}
      <svg
        aria-hidden
        viewBox="0 0 800 80"
        fill="none"
        className="pointer-events-none relative z-10 h-10 w-64 opacity-80 sm:w-80"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="40" x2="800" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f47463" />
            <stop offset="45%" stopColor="#df488e" />
            <stop offset="78%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <path
          d="M 10 48 C 140 8, 250 76, 400 38 C 540 2, 660 72, 790 28"
          stroke={`url(#${gradId})`}
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>

      <p
        ref={quoteRef}
        className="relative z-10 text-3xl font-bold leading-snug tracking-tight text-ink md:text-4xl will-change-transform"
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
