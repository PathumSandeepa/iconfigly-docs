"use client";

import { useRef } from "react";
import { ensureGsapRegistered, gsap, REDUCED_MOTION_QUERY, useGSAP } from "@/lib/gsap";
import { quickStartSteps } from "@/content/quick-start";
import { site } from "@/content/site";
import { ArrowBadge } from "@/components/brand/arrow-badge";
import { ButtonLink } from "@/components/ui/button-link";

export function QuickStartSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (!sectionRef.current) return;

      const intro = sectionRef.current.querySelector("[data-qs-intro]");
      const steps = sectionRef.current.querySelectorAll("[data-qs-step]");

      const mm = gsap.matchMedia();
      mm.add(REDUCED_MOTION_QUERY, () => {
        gsap.set([sectionRef.current, intro, ...Array.from(steps)], { clearProps: "all" });
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          sectionRef.current,
          { scale: 0.97, y: 36 },
          {
            scale: 1,
            y: 0,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 90%",
              end: "top 58%",
              scrub: 0.75,
            },
          },
        );

        if (intro) {
          gsap.fromTo(
            intro,
            { x: -24, opacity: 0.2 },
            {
              x: 0,
              opacity: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 86%",
                end: "top 55%",
                scrub: 0.75,
              },
            },
          );
        }

        if (steps.length > 0) {
          gsap.fromTo(
            steps,
            { x: 28, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              stagger: 0.14,
              ease: "power3.out",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 84%",
                end: "top 46%",
                scrub: 0.85,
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
      id="quick-start"
      aria-labelledby="quick-start-heading"
      className="mt-12 grid scroll-mt-8 gap-8 rounded-[2.5rem] bg-brand p-6 text-white md:grid-cols-2 md:p-10 will-change-transform"
    >
      <div data-qs-intro className="flex flex-col items-start gap-5 will-change-transform">
        <h2 id="quick-start-heading" className="text-3xl font-semibold tracking-tight">
          Up and Running in Three Steps
        </h2>
        <p className="max-w-sm text-sm leading-relaxed text-white/80">
          iconfigly runs entirely on Docker Compose. No cloud account, no license key and no data leaving your
          machine.
        </p>
        <ButtonLink href={site.links.console} variant="lime" size="lg">
          Open Console
          <ArrowBadge tone="brand" />
        </ButtonLink>
      </div>
      <ol className="flex flex-col gap-4">
        {quickStartSteps.map((step, index) => (
          <li key={step.title} data-qs-step className="flex items-start gap-4 will-change-transform">
            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-lime text-sm font-bold text-ink">
              {index + 1}
            </span>
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <span className="text-sm font-semibold">{step.title}</span>
              <code className="block overflow-x-auto rounded-xl bg-ink px-4 py-3 font-mono text-sm text-lime">
                {step.command}
              </code>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
