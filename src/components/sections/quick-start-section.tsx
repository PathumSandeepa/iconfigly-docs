"use client";

import { useRef } from "react";
import { ensureGsapRegistered, gsap, REDUCED_MOTION_QUERY, useGSAP } from "@/lib/gsap";
import { quickStartSteps } from "@/content/quick-start";
import { site } from "@/content/site";
import { ArrowBadge } from "@/components/brand/arrow-badge";
import { ButtonLink } from "@/components/ui/button-link";

const stepBadgeGradients: readonly string[] = [
  "bg-coral text-white",
  "bg-magenta text-white",
  "bg-violet text-white",
];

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
      className="relative mt-16 grid scroll-mt-8 gap-8 overflow-hidden rounded-[2rem] border border-zinc-200/80 bg-white bg-dot-matrix p-6 text-ink shadow-2xs md:grid-cols-2 md:p-10 will-change-transform"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/90 via-white/75 to-coral/5"
      />

      <div data-qs-intro className="relative z-10 flex flex-col items-start justify-center gap-5 will-change-transform">
        <span className="inline-flex items-center gap-2 rounded-full border border-aqua/30 bg-aqua/10 px-3 py-1 text-xs font-semibold text-aqua-hover">
          <span className="size-1.5 rounded-full bg-aqua" />
          Self-Hosted Docker Stack
        </span>
        <h2 id="quick-start-heading" className="text-3xl font-bold tracking-tight text-ink">
          Up and Running in Three Steps
        </h2>
        <p className="max-w-sm text-sm leading-relaxed text-zinc-600">
          iconfigly runs entirely on Docker Compose. No cloud account, no license key, and no data leaving your
          machine.
        </p>
        <ButtonLink href={site.links.console} variant="gradient" size="lg">
          <ArrowBadge tone="ink" className="size-9" />
          Open Console
        </ButtonLink>
      </div>

      <ol className="relative z-10 flex flex-col gap-4">
        {quickStartSteps.map((step, index) => (
          <li
            key={step.title}
            data-qs-step
            className="flex items-start gap-4 rounded-2xl border border-zinc-200/80 bg-white/95 p-4 shadow-2xs will-change-transform"
          >
            <span
              className={`inline-flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-bold shadow-xs ${
                stepBadgeGradients[index] ?? "bg-hero-gradient text-white"
              }`}
            >
              {index + 1}
            </span>
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <span className="text-sm font-semibold text-ink">{step.title}</span>
              <code className="block overflow-x-auto rounded-xl bg-ink px-4 py-3 font-mono text-sm text-aqua">
                {step.command}
              </code>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
