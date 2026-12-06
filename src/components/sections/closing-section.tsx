"use client";

import { useRef } from "react";
import { ensureGsapRegistered, gsap, REDUCED_MOTION_QUERY, useGSAP } from "@/lib/gsap";
import { site } from "@/content/site";

export function ClosingSection() {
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
      className="relative flex w-full flex-col items-center gap-6 overflow-hidden border-t border-zinc-200/80 bg-canvas px-6 py-20 text-center sm:px-10 md:py-28 lg:px-16"
    >
      {/* Balanced tactile confetti dots matching hero */}
      <span aria-hidden className="pointer-events-none absolute left-12 top-16 size-3 rounded-full bg-signal/80" />
      <span aria-hidden className="pointer-events-none absolute left-24 bottom-16 size-2 rounded-full bg-mint" />
      <span aria-hidden className="pointer-events-none absolute right-14 top-20 size-2.5 rounded-full bg-amber" />
      <span aria-hidden className="pointer-events-none absolute right-24 bottom-14 size-3 rounded-full bg-signal" />

      <p
        ref={quoteRef}
        className="relative z-10 text-3xl font-extrabold leading-snug tracking-tight text-ink sm:text-4xl md:text-5xl will-change-transform"
      >
        Keep{" "}
        <span className="inline-flex items-center rounded-full border-2 border-signal bg-white px-5 py-0.5 text-ink shadow-xs">
          shipping
        </span>{" "}
        until you
        <br />
        own your <span className="text-hero-gradient">platform.</span>
      </p>

      <p ref={authorRef} className="relative z-10 text-sm text-zinc-600">
        <span className="font-bold text-ink">{site.author.name}</span>
        <br />
        <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
          <span className="size-1.5 rounded-full bg-mint" />
          {site.author.role}
        </span>
      </p>
    </section>
  );
}
