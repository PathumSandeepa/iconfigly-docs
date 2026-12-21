"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { ensureGsapRegistered, gsap, REDUCED_MOTION_QUERY, useGSAP } from "@/lib/gsap";
import { site } from "@/content/site";
import { useAppVersion } from "@/components/providers/version-provider";
import { AppLink } from "@/components/ui/app-link";
import { cn } from "@/lib/utils";

const MARQUEE_ITEMS = [
  "Go 1.27 backend",
  "PostgreSQL 18",
  "OpenBao 2.1 secrets",
  "Next.js 16 console",
  "Zero-disk CLI",
  "Node.js, Go and Java SDKs",
  "304 ETag bundles",
  "SHA-256 audit log",
  "Docker Compose ready",
] as const;

interface HeroCard {
  readonly step: string;
  readonly word: string;
  readonly line: string;
  readonly bg: string;
  readonly graphic: "map" | "rotate" | "ship" | "watch";
}

const HERO_CARDS: readonly HeroCard[] = [
  { step: "01", word: "Map", line: "your services and resources", bg: "bg-card-aqua", graphic: "map" },
  { step: "02", word: "Rotate", line: "secrets without downtime", bg: "bg-lime", graphic: "rotate" },
  { step: "03", word: "Ship", line: "config to running apps", bg: "bg-cream", graphic: "ship" },
  { step: "04", word: "Watch", line: "every instance catch up", bg: "bg-studio-coral", graphic: "watch" },
];

function HeroCardGraphic({ kind }: { readonly kind: HeroCard["graphic"] }) {
  if (kind === "map") {
    return (
      <svg viewBox="0 0 64 48" fill="none" aria-hidden className="h-11 w-14 text-ink/75 sm:h-12 sm:w-16">
        <path d="M14 14L32 24M32 24L50 12M32 24L48 36M32 24L14 36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="32" cy="24" r="6" fill="currentColor" />
        <circle cx="14" cy="14" r="4.5" stroke="currentColor" strokeWidth="2" fill="none" />
        <circle cx="50" cy="12" r="4.5" stroke="currentColor" strokeWidth="2" fill="none" />
        <circle cx="48" cy="36" r="4.5" stroke="currentColor" strokeWidth="2" fill="none" />
        <circle cx="14" cy="36" r="4.5" stroke="currentColor" strokeWidth="2" fill="none" />
      </svg>
    );
  }
  if (kind === "rotate") {
    return (
      <svg viewBox="0 0 64 48" fill="none" aria-hidden className="h-11 w-14 text-ink/75 sm:h-12 sm:w-16">
        <path d="M22 14A14 14 0 1 1 18 28" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M18 10V17H25" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="32" cy="24" r="4" stroke="currentColor" strokeWidth="2.2" />
        <path d="M36 24H42M40 24V27.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === "ship") {
    return (
      <svg viewBox="0 0 64 48" fill="none" aria-hidden className="h-11 w-14 text-ink/75 sm:h-12 sm:w-16">
        <rect x="10" y="20" width="28" height="20" rx="5" stroke="currentColor" strokeWidth="2.2" />
        <path d="M17 28H31M17 34H25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M38 14L52 14L52 28" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M52 14L34 32" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 48" fill="none" aria-hidden className="h-11 w-14 text-ink/75 sm:h-12 sm:w-16">
      <rect x="10" y="28" width="8" height="12" rx="2.5" fill="currentColor" fillOpacity="0.35" />
      <rect x="22" y="22" width="8" height="18" rx="2.5" fill="currentColor" fillOpacity="0.55" />
      <rect x="34" y="15" width="8" height="25" rx="2.5" fill="currentColor" fillOpacity="0.78" />
      <rect x="46" y="8" width="8" height="32" rx="2.5" fill="currentColor" />
    </svg>
  );
}

export function HeroSection() {
  const appVersion = useAppVersion();
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const root = sectionRef.current;
      if (!root) return;

      const targets = Array.from(root.querySelectorAll("[data-hero-in]"));

      const mm = gsap.matchMedia();
      mm.add(REDUCED_MOTION_QUERY, () => {
        gsap.set(targets, { clearProps: "all" });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(targets, {
          y: 28,
          opacity: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative flex w-full flex-col overflow-hidden bg-void text-white"
    >
      <div className="mx-auto flex w-full max-w-[96rem] flex-col items-center px-6 pb-24 pt-24 text-center sm:px-10 md:pt-32 lg:px-16">
        <span
          data-hero-in
          className="inline-flex items-center rounded-full border border-hairline bg-elevated py-2 pl-2 pr-5 text-sm text-[#D8D8D8]"
        >
          <span className="mr-3 rounded-full bg-lime px-3 py-1 font-mono text-xs font-bold text-ink">v{appVersion}</span>
          Open-source and self-hosted
        </span>

        <h1
          id="hero-heading"
          data-hero-in
          className="mt-10 max-w-6xl font-display text-[3.5rem] font-bold leading-[0.98] tracking-[-0.035em] text-white sm:text-[5.5rem] xl:text-[7.5rem]"
        >
          Every config,
          <br />
          <span className="italic font-semibold text-lime">under control.</span>
        </h1>

        <p data-hero-in className="mt-10 max-w-2xl text-xl leading-[1.7] text-[#C4C4C4] sm:text-2xl sm:leading-[1.65]">
          Map your services, rotate secrets, ship config to running apps and watch every instance catch up, all from one
          platform that stays inside your network.
        </p>

        <div data-hero-in className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <AppLink
            href={site.links.console}
            className="inline-flex h-14 items-center justify-center gap-2.5 rounded-[14px] bg-lime px-8 text-base font-semibold text-ink transition-colors duration-200 hover:bg-lime-hover active:bg-lime-active"
          >
            <span>Launch console</span>
            <ArrowUpRight className="size-5" strokeWidth={2.2} />
          </AppLink>
          <AppLink
            href="/docs"
            className="inline-flex h-14 items-center justify-center rounded-[14px] bg-stone px-8 text-base font-medium text-ink transition-colors hover:bg-stone-hover"
          >
            Read the docs
          </AppLink>
        </div>

        <ul
          data-hero-in
          className="mt-24 grid w-full max-w-6xl grid-cols-2 gap-4 text-left lg:grid-cols-4 lg:gap-5"
        >
          {HERO_CARDS.map((card) => (
            <li
              key={card.word}
              className={cn(
                "flex h-[15rem] flex-col justify-between rounded-[28px] p-7 text-ink sm:h-[20rem] sm:p-9",
                card.bg,
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="font-mono text-base font-semibold opacity-60">{card.step}</span>
                <HeroCardGraphic kind={card.graphic} />
              </div>
              <div>
                <p className="font-display text-5xl font-bold leading-none tracking-[-0.02em] sm:text-6xl">{card.word}</p>
                <p className="mt-4 min-h-[3rem] text-base leading-snug sm:text-lg">{card.line}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative z-10 w-full overflow-hidden bg-lime py-6 text-ink">
        <div className="animate-affinity-marquee flex w-max items-center gap-14 whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={`${item}-${idx}`} className="inline-flex items-center gap-14">
              <span className="font-display text-xl font-semibold italic tracking-tight text-ink sm:text-2xl">{item}</span>
              <span aria-hidden className="size-2 rounded-full bg-ink/40" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
