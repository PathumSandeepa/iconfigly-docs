"use client";

import { useRef } from "react";
import { ensureGsapRegistered, gsap, REDUCED_MOTION_QUERY, useGSAP } from "@/lib/gsap";
import { site } from "@/content/site";
import { AsteriskDecoration, SparkleDecoration } from "@/components/brand/decorations";
import { Badge } from "@/components/ui/badge";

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
      className="relative mt-16 flex flex-col items-center gap-6 px-4 pb-4 pt-8 text-center"
    >
      <SparkleDecoration className="absolute bottom-0 left-0 hidden md:block lg:left-12" />
      <AsteriskDecoration className="absolute bottom-0 right-0 hidden md:block lg:right-12" />
      <p
        ref={quoteRef}
        className="text-3xl font-semibold leading-snug tracking-tight text-ink md:text-4xl will-change-transform"
      >
        Keep <Badge variant="highlight" className="px-5 py-0.5 text-3xl md:text-4xl">shipping</Badge> until you
        <br />
        own your <span className="text-brand">platform.</span>
      </p>
      <p ref={authorRef} className="text-sm text-ink/70">
        {site.author.name}
        <br />
        {site.author.role}
      </p>
    </section>
  );
}
