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
      className="relative w-full scroll-mt-8 overflow-hidden       bg-charcoal py-28 text-white md:py-40"
    >
            <div className="relative z-10 mx-auto w-full max-w-[96rem] px-6 sm:px-10 lg:px-16">
              <div data-qs-intro className="mx-auto max-w-4xl text-center will-change-transform">
                <span className="font-mono text-sm font-semibold uppercase tracking-[0.18em] text-lime">
                  Zero cloud cost, Docker Compose ready
          </span>
          <h2
            id="quick-start-heading"
                  className="mt-6 font-display text-5xl font-bold leading-[1.02] tracking-[-0.03em] text-white sm:text-7xl"
          >
            Up and running in{" "}
            <span className="italic font-semibold text-lime">three steps.</span>
          </h2>
                <p className="mx-auto mt-8 max-w-2xl text-lg leading-[1.7] text-[#C4C4C4] sm:text-xl sm:leading-[1.7]">
            No cloud account, no license key, and no secrets leaving your machine. Boot PostgreSQL 18, OpenBao 2.1,
            Go API, Next.js Console, and Docs locally with{" "}
            <AppLink href="/docs#os-matrix" className="text-lime underline underline-offset-4 hover:text-lime-hover">
              macOS, Linux, and Windows guides
            </AppLink>
            .
          </p>
        </div>

        {/* Stacked horizontal cards matching Affinity's download cards */}
        <ol className="mx-auto mt-20 flex max-w-4xl flex-col gap-6">
          {quickStartSteps.map((step, index) => (
            <li
              key={step.title}
              data-qs-step
              className="flex flex-col gap-6 rounded-[28px] border border-hairline bg-elevated p-8 sm:flex-row sm:items-center sm:p-10 will-change-transform"
            >
              <span
                className={`inline-flex size-14 shrink-0 items-center justify-center rounded-[16px] font-mono text-lg font-bold ${
                  stepBadgeStyles[index] ?? "bg-lime text-ink"
                }`}
              >
                0{index + 1}
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-4">
                <span className="text-xl font-semibold text-white">{step.title}</span>
                <code className="flex items-center gap-3 overflow-x-auto rounded-[14px] border border-hairline bg-void px-5 py-4 font-mono text-sm text-lime sm:text-base">
                  <Terminal className="size-4 shrink-0 text-muted" />
                  <span>{step.command}</span>
                </code>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-4">
          <AppLink
            href={site.links.console}
            className="inline-flex h-14 items-center gap-2.5 rounded-[14px] bg-lime px-8 text-base font-semibold text-ink transition-colors hover:bg-lime-hover"
          >
            <span>Open Console</span>
            <ArrowUpRight className="size-5" />
          </AppLink>
          <AppLink
            href="/docs"
            className="inline-flex h-14 items-center gap-2 rounded-[14px] bg-stone px-8 text-base font-medium text-ink transition-colors hover:bg-stone-hover"
          >
            <span>Read Full Setup Manual</span>
          </AppLink>
        </div>
      </div>
    </section>
  );
}
