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
            { y: 28, opacity: 0.2 },
            {
              y: 0,
              opacity: 1,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 90%",
                end: "top 58%",
                scrub: 0.8,
              },
            },
          );
        }

        if (authorRef.current) {
          gsap.fromTo(
            authorRef.current,
            { y: 16, opacity: 0 },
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
      className="relative flex w-full flex-col items-center gap-7 overflow-hidden bg-void px-6 py-24 text-center text-white sm:px-10 md:py-32 lg:px-16"
    >
      <p
        ref={quoteRef}
        className="relative z-10 max-w-4xl font-display text-4xl font-bold leading-[1.06] tracking-[-0.025em] text-white sm:text-6xl md:text-7xl will-change-transform"
      >
        Keep <span className="italic font-semibold text-lime">shipping</span> until you
        <br />
        own your platform.
      </p>

      <p ref={authorRef} className="relative z-10 text-sm text-[#C4C4C4]">
        <span className="font-semibold text-white">{site.author.name}</span>
        <span className="mx-2 text-hairline">&middot;</span>
        <span className="inline-flex items-center gap-1.5 text-xs text-muted">
          <span className="size-1.5 rounded-full bg-lime" />
          {site.author.role}
        </span>
      </p>
    </section>
  );
}
