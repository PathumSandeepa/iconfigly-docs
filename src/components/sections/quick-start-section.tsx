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
  "bg-aqua text-ink",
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
        gsap.set([intro, ...Array.from(steps)], { clearProps: "all" });
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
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
            { y: 24, opacity: 0 },
            {
              y: 0,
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
      className="relative w-full scroll-mt-8 overflow-hidden bg-white bg-dot-matrix py-16 text-ink md:py-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/95 via-white/75 to-white/95"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[96rem] gap-10 px-6 sm:px-10 lg:grid-cols-12 lg:items-center lg:px-16">
        <div data-qs-intro className="flex flex-col items-start gap-5 lg:col-span-5 will-change-transform">
          <span className="inline-flex items-center gap-2 rounded-full border border-aqua/30 bg-aqua/10 px-3 py-1 text-xs font-semibold text-aqua-hover">
            <span className="size-1.5 rounded-full bg-aqua" />
            Self-Hosted Docker Stack
          </span>
          <h2 id="quick-start-heading" className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Up and Running in Three Steps
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-zinc-600 sm:text-base">
            iconfigly runs entirely on Docker Compose. No cloud account, no license key, and no data leaving your
            machine.
          </p>
          <ButtonLink href={site.links.console} variant="gradient" size="lg">
            <ArrowBadge tone="ink" className="size-9" />
            Open Console
          </ButtonLink>
        </div>

        <ol className="flex flex-col gap-4 lg:col-span-7">
          {quickStartSteps.map((step, index) => (
            <li
              key={step.title}
              data-qs-step
              className="flex items-start gap-4 rounded-2xl border border-zinc-200/90 bg-white/95 p-5 shadow-2xs will-change-transform"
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
      </div>
    </section>
  );
}
