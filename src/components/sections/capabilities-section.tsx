"use client";

import { useRef, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AppLink } from "@/components/ui/app-link";
import { cn } from "@/lib/utils";

interface Capability {
  readonly title: string;
  readonly body: string;
  readonly href: string;
  readonly shell: string;
  readonly muted: string;
  readonly visual: ReactNode;
}

const CAPABILITIES: readonly Capability[] = [
  {
    title: "Service catalog",
    body: "Register every service and shared resource across DEV, QA, UAT and PROD, then see each binding and OpenBao secret pointer in one place.",
    href: "/docs#catalog-management",
    shell: "bg-charcoal text-white",
    muted: "text-[#C4C4C4]",
    visual: (
      <div className="absolute inset-x-0 bottom-0 flex h-[15rem] items-end justify-center overflow-hidden">
        {[
          { name: "payments-api", kind: "Go service", bg: "bg-lime", rotate: "-rotate-[12deg] translate-x-2 translate-y-10" },
          { name: "payments-db", kind: "PostgreSQL 18", bg: "bg-card-aqua", rotate: "rotate-0 -translate-y-1 z-10" },
          { name: "session-cache", kind: "Redis", bg: "bg-card-pink", rotate: "rotate-[12deg] -translate-x-2 translate-y-10" },
        ].map((tile) => (
          <div
            key={tile.name}
            className={cn(
                "-mx-2 flex h-[13rem] w-[10.5rem] shrink-0 flex-col justify-between rounded-[18px] p-4 text-ink",
              tile.bg,
              tile.rotate,
            )}
          >
            <span className="font-mono text-xs font-semibold opacity-70">{tile.kind}</span>
              <span className="break-words font-display text-xl font-bold leading-tight">{tile.name}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    title: "Scoped access",
    body: "Give roles at the Org, Project or Environment level and hand out temporary OpenBao credentials that expire on their own.",
    href: "/docs#rbac-governance",
    shell: "bg-cream text-ink",
    muted: "text-[#373434]",
    visual: (
      <div className="absolute inset-x-8 bottom-0 overflow-hidden rounded-t-[20px] bg-white p-5 shadow-[0_-10px_40px_-20px_rgba(0,0,0,0.25)]">
        <div className="grid grid-cols-[1fr_auto] gap-y-3 text-sm">
          {[
            ["Platform", "Write", "bg-[#22c55e]"],
            ["Payments", "Read", "bg-[#f59e0b]"],
            ["Security", "Review", "bg-[#B0A79E]"],
            ["Support", "Read", "bg-[#f59e0b]"],
          ].map(([team, level, dot]) => (
            <div key={team} className="contents">
              <span className="font-semibold text-void">{team}</span>
              <span className="inline-flex items-center gap-2 font-mono text-void">
                <span className={cn("size-2.5 rounded-full", dot)} />
                {level}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    title: "Audit and impact",
    body: "Before a change goes out, iconfigly shows how far it could spread. Every applied change is written to a log that can't be edited.",
    href: "/docs#audit-trail",
    shell: "bg-card-crimson text-ink",
    muted: "text-[#2a0f12]",
    visual: (
      <div className="absolute inset-x-8 bottom-0 flex flex-col gap-3 overflow-hidden rounded-t-[20px] bg-void p-5 text-white">
        {[
          ["secret_ref.rotated", "8f3c91a4"],
          ["access.lease_issued", "4d21e80b"],
          ["runtime.bundle_resolved", "9c4a12b0"],
        ].map(([action, hash]) => (
          <div key={hash} className="flex items-center justify-between gap-4 border-b border-hairline pb-3 last:border-0">
            <span className="font-mono text-sm">{action}</span>
            <span className="font-mono text-xs text-lime">{hash}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    title: "CLI and SDKs",
    body: "Run apps with iconfigly run so secrets stay in memory, or use the Node.js, Go and Java SDKs and watch each instance catch up.",
    href: "/docs#cli-sdks-fleet",
    shell: "bg-card-aqua text-ink",
    muted: "text-[#1a2b2d]",
    visual: (
      <div className="absolute inset-x-8 bottom-0 flex flex-col gap-3 overflow-hidden rounded-t-[20px] bg-void p-5 text-white">
        {[
          ["iconfigly-cli", "Go"],
          ["@iconfigly/sdk", "Node.js"],
          ["iconfigly-sdk-go", "Go"],
          ["iconfigly-sdk-ja", "Java 21"],
        ].map(([name, lang]) => (
          <div key={name} className="flex items-center justify-between gap-4 border-b border-hairline pb-3 last:border-0">
            <span className="font-mono text-sm">{name}</span>
            <span className="font-mono text-xs text-card-aqua">{lang}</span>
          </div>
        ))}
      </div>
    ),
  },
];

export function CapabilitiesSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  function scrollByCard(direction: 1 | -1) {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("article");
    const step = (card?.clientWidth ?? 440) + 24;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  }

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="relative w-full scroll-mt-24 bg-void py-28 text-white md:py-40"
    >
      <div className="mx-auto flex w-full max-w-[96rem] items-center justify-between gap-6 px-6 sm:px-10 lg:px-16">
        <h2
          id="capabilities-heading"
          className="font-display text-5xl font-bold leading-[1.02] tracking-[-0.03em] text-white sm:text-7xl"
        >
          Core platform capabilities.
        </h2>
        <div className="hidden shrink-0 items-center gap-3 sm:flex">
          <button
            type="button"
            aria-label="Previous capability"
            onClick={() => scrollByCard(-1)}
            className="flex size-14 items-center justify-center rounded-full border border-hairline text-[#C4C4C4] transition-colors hover:border-white hover:text-white"
          >
            <ArrowLeft className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Next capability"
            onClick={() => scrollByCard(1)}
            className="flex size-14 items-center justify-center rounded-full border border-white text-white transition-colors hover:bg-white hover:text-void"
          >
            <ArrowRight className="size-5" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="mt-16 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-4 scroll-px-6 sm:px-10 sm:scroll-px-10 lg:px-16 lg:scroll-px-16 min-[1536px]:px-[calc((100vw_-_96rem)/2_+_4rem)] min-[1536px]:scroll-px-[calc((100vw_-_96rem)/2_+_4rem)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {CAPABILITIES.map((cap, i) => (
          <article
            key={cap.title}
            className={cn(
              "relative flex h-[37rem] w-[min(88vw,28rem)] shrink-0 snap-start flex-col overflow-hidden rounded-[28px] p-10",
              cap.shell,
            )}
          >
            <span className="font-mono text-base">
              {i + 1}/{CAPABILITIES.length}
            </span>
            <h3 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-[-0.02em] sm:text-[2.6rem]">
              {cap.title}
            </h3>
            <p className={cn("mt-6 text-lg leading-[1.7]", cap.muted)}>
              {cap.body}{" "}
              <AppLink href={cap.href} className="font-semibold underline underline-offset-4">
                Learn more
              </AppLink>
            </p>
            {cap.visual}
          </article>
        ))}
        <span aria-hidden className="w-1 shrink-0" />
      </div>
    </section>
  );
}
