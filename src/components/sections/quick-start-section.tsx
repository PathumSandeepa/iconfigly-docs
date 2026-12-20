"use client";

import { useRef } from "react";
import { ArrowUpRight, Terminal } from "lucide-react";
import { ensureGsapRegistered, gsap, REDUCED_MOTION_QUERY, useGSAP } from "@/lib/gsap";
import { quickStartSteps } from "@/content/quick-start";
import { site } from "@/content/site";
import { AppLink } from "@/components/ui/app-link";

const stepBadgeStyles: readonly string[] = [
  "bg-lime text-ink",
  "bg-studio-cyan text-ink",
  "bg-studio-orchid text-ink",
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
            { y: 20, opacity: 0.2 },
            {
              y: 0,
              opacity: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 86%",
                end: "top 58%",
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
                end: "top 48%",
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
      className="relative w-full scroll-mt-8 overflow-hidden bg-charcoal py-20 text-white md:py-28"
    >
      <div className="relative z-10 mx-auto w-full max-w-[90rem] px-6 sm:px-10 lg:px-14">
        {/* Affinity "Zero bucks given" centered editorial header */}
        <div data-qs-intro className="mx-auto max-w-3xl text-center will-change-transform">
          <span className="inline-flex items-center gap-2 rounded-[6px] border border-lime/30 bg-lime/10 px-3 py-1 font-mono text-xs font-semibold text-lime">
            <span className="size-1.5 rounded-full bg-lime" />
            Zero Cloud Cost &middot; Docker Compose Ready
          </span>
          <h2
            id="quick-start-heading"
            className="mt-4 font-display text-4xl font-bold leading-[1.02] tracking-[-0.025em] text-white sm:text-6xl"
          >
            Up and running in{" "}
            <span className="italic font-semibold text-lime">three steps.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#C4C4C4]">
            No cloud account, no license key, and no secrets leaving your machine. Boot PostgreSQL 18, OpenBao 2.1,
            Go API, Next.js Console, and Docs locally with{" "}
            <AppLink href="/docs#os-matrix" className="text-lime underline underline-offset-4 hover:text-lime-hover">
              macOS, Linux, and Windows guides
            </AppLink>
            .
          </p>
        </div>

        {/* Stacked horizontal cards matching Affinity's download cards */}
        <ol className="mx-auto mt-12 flex max-w-4xl flex-col gap-4">
          {quickStartSteps.map((step, index) => (
            <li
              key={step.title}
              data-qs-step
              className="flex flex-col gap-4 rounded-[20px] border border-hairline bg-elevated p-6 sm:flex-row sm:items-center sm:justify-between will-change-transform"
            >
              <div className="flex min-w-0 flex-1 items-start gap-4">
                <span
                  className={`inline-flex size-10 shrink-0 items-center justify-center rounded-[12px] font-mono text-sm font-bold ${
                    stepBadgeStyles[index] ?? "bg-lime text-ink"
                  }`}
                >
                  0{index + 1}
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <span className="text-base font-semibold text-white">{step.title}</span>
                  <code className="flex items-center gap-2.5 overflow-x-auto rounded-[12px] border border-hairline bg-void px-4 py-3 font-mono text-xs text-lime sm:text-sm">
                    <Terminal className="size-3.5 shrink-0 text-muted" />
                    <span>{step.command}</span>
                  </code>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
          <AppLink
            href={site.links.console}
            className="inline-flex h-12 items-center gap-2 rounded-[12px] bg-lime px-7 text-base font-medium text-ink transition-colors hover:bg-lime-hover"
          >
            <span>Open Console</span>
            <ArrowUpRight className="size-4" />
          </AppLink>
          <AppLink
            href="/docs"
            className="inline-flex h-12 items-center gap-2 rounded-[12px] bg-stone px-7 text-base font-medium text-ink transition-colors hover:bg-stone-hover"
          >
            <span>Read Full Setup Manual</span>
          </AppLink>
        </div>
      </div>
    </section>
  );
}
