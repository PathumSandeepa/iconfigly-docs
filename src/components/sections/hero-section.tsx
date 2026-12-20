"use client";

import { useRef } from "react";
import { Activity, ArrowUpRight, CheckCircle2, KeyRound, Layers, ShieldCheck, Terminal } from "lucide-react";
import { ensureGsapRegistered, gsap, REDUCED_MOTION_QUERY, useGSAP } from "@/lib/gsap";
import { site } from "@/content/site";
import { useAppVersion } from "@/components/providers/version-provider";
import { AppLink } from "@/components/ui/app-link";

const MARQUEE_ITEMS = [
  "Go 1.27 Monolith",
  "PostgreSQL 18 UUIDv7",
  "OpenBao 2.1 Secrets",
  "Next.js 16 Console",
  "iconfigly-cli Zero-Disk Run",
  "@iconfigly/sdk (Node.js / TS)",
  "iconfigly-sdk-go (Stdlib)",
  "iconfigly-sdk-ja (Java 21 / Spring Boot 3.4)",
  "304 ETag Runtime Bundles",
  "SHA-256 Audit Ledger",
  "Docker Compose Ready",
] as const;

export function HeroSection() {
  const appVersion = useAppVersion();
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (!sectionRef.current) return;

      const targets = [
        eyebrowRef.current,
        titleRef.current,
        subtitleRef.current,
        ctaRef.current,
        stageRef.current,
      ].filter(Boolean);

      const mm = gsap.matchMedia();
      mm.add(REDUCED_MOTION_QUERY, () => {
        gsap.set(targets, { clearProps: "all" });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(targets, {
          y: 20,
          opacity: 0,
          stagger: 0.08,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "transform",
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
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-affinity-glow" />

      <div className="relative z-10 mx-auto flex w-full max-w-[90rem] flex-col items-center px-6 pb-16 pt-14 text-center sm:px-10 sm:pb-20 sm:pt-20 lg:px-14 lg:pt-24">
        <div
          ref={eyebrowRef}
          className="inline-flex flex-wrap items-center justify-center gap-2.5 rounded-[6px] border border-hairline bg-elevated px-3.5 py-1.5 text-xs font-medium text-[#D8D8D8]"
        >
          <span className="size-2 rounded-full bg-lime" />
          <span className="font-mono font-semibold text-lime">v{appVersion} GA</span>
          <span className="text-hairline">|</span>
          <span>Open-Source Developer Control Plane</span>
          <span className="hidden text-hairline sm:inline">|</span>
          <span className="hidden text-[#B0A79E] sm:inline">Self-Hosted &amp; Zero Cloud Cost</span>
        </div>

        <h1
          id="hero-heading"
          ref={titleRef}
          className="mt-7 max-w-5xl font-display text-[3.5rem] font-bold leading-[0.98] tracking-[-0.03em] text-white sm:text-[5.5rem] lg:text-[7.75rem]"
        >
          Control{" "}
          <span className="italic font-semibold text-white">freely.</span>
        </h1>

        <p
          ref={subtitleRef}
          className="mt-6 max-w-2xl text-base leading-relaxed text-[#C4C4C4] sm:text-xl sm:leading-relaxed"
        >
          Map microservices and shared resources across every environment, rotate OpenBao secrets and dynamic SQL
          leases, deliver runtime bundles via CLI and polyglot SDKs, and track live fleet convergence — all from one
          self-hosted platform.
        </p>

        <div ref={ctaRef} className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <AppLink
            href="/docs"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-[12px] bg-lime px-7 text-base font-medium text-ink transition-colors duration-200 hover:bg-lime-hover active:bg-lime-active"
          >
            <span>Explore Docs</span>
            <ArrowUpRight className="size-4" strokeWidth={2.2} />
          </AppLink>
          <AppLink
            href={site.links.console}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-[12px] bg-stone px-7 text-base font-medium text-ink transition-colors duration-200 hover:bg-stone-hover active:bg-muted"
          >
            <span>Launch Console</span>
          </AppLink>
          <AppLink
            href="/architecture"
            className="inline-flex h-12 items-center justify-center rounded-[12px] border border-hairline bg-elevated px-6 text-sm font-medium text-white transition-colors hover:border-muted hover:bg-hairline/60"
          >
            39 ADRs &amp; Architecture
          </AppLink>
        </div>

        {/* Architectural Control Plane Command Stage */}
        <div
          ref={stageRef}
          className="mt-14 w-full max-w-6xl overflow-hidden rounded-[20px] border border-hairline bg-elevated text-left shadow-[0_24px_80px_-24px_rgba(0,0,0,0.9)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-charcoal/80 px-5 py-3.5">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5" aria-hidden>
                <span className="size-2.5 rounded-full bg-studio-coral" />
                <span className="size-2.5 rounded-full bg-lime" />
                <span className="size-2.5 rounded-full bg-studio-cyan" />
              </div>
              <span className="font-mono text-xs font-medium text-[#ECECEC]">
                iconfigly control plane &mdash; core-banking / payment-service (UAT)
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-[6px] bg-lime/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-lime">
                ETag 304 (&lt;2ms)
              </span>
              <span className="rounded-[6px] border border-hairline bg-void px-2.5 py-0.5 font-mono text-[11px] text-[#C4C4C4]">
                OpenBao 2.1 Connected
              </span>
            </div>
          </div>

          <div className="grid divide-y divide-hairline lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Left: Zero-disk CLI runtime terminal */}
            <div className="flex flex-col justify-between gap-5 p-6 lg:col-span-7">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-lime">
                    <Terminal className="size-3.5" />
                    Zero-Disk Runtime Injection
                  </span>
                  <span className="font-mono text-[11px] text-muted">0 .env files written</span>
                </div>

                <div className="mt-3 rounded-[14px] border border-hairline bg-void p-4 font-mono text-xs leading-relaxed">
                  <div className="text-[#B0A79E]">$ iconfigly run --project core-banking --service payment-service --env uat -- npm start</div>
                  <div className="mt-2.5 flex flex-col gap-1 text-[#D8D8D8]">
                    <div>
                      <span className="text-lime">[bundle]</span> GET /api/v1/runtime/bundle &rarr; <span className="text-studio-cyan">200 OK</span> (v15, sha256:9f2c41a)
                    </div>
                    <div>
                      <span className="text-studio-orchid">[openbao]</span> resolved 2 KV v2 refs in memory (<span className="text-[#B0A79E]">[REDACTED]</span>)
                    </div>
                    <div>
                      <span className="text-studio-periwinkle">[fleet]</span> heartbeat IN_SYNC &middot; next poll 30s (&plusmn;15% jitter)
                    </div>
                    <div>
                      <span className="text-studio-coral">[audit]</span> sealed #0419 runtime.bundle_resolved (SHA-256 verified)
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: "8 Repos", label: "CLI + JS, Go & Java SDKs", accent: "text-lime" },
                  { value: "39 ADRs", label: "Phases 1 to 4 Shipped", accent: "text-studio-cyan" },
                  { value: "0 Files", label: "Secrets Never Hit Disk", accent: "text-studio-orchid" },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-[12px] border border-hairline bg-charcoal/55 px-3.5 py-3">
                    <div className={`font-display text-xl font-bold sm:text-2xl ${stat.accent}`}>{stat.value}</div>
                    <div className="mt-0.5 text-[11px] text-[#C4C4C4]">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Live 4-pillar status + fleet convergence */}
            <div className="flex flex-col justify-between gap-5 bg-charcoal/40 p-6 lg:col-span-5">
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-white">
                    <Activity className="size-3.5 text-lime" />
                    Live Rollout Convergence
                  </span>
                  <span className="font-mono text-xs font-semibold text-lime">4 / 4 IN_SYNC</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-void">
                  <div className="h-full w-full rounded-full bg-lime" />
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                {[
                  {
                    icon: Layers,
                    label: "Service Topology",
                    detail: "payments-db · session-cache · events-bus",
                    pill: "4 Tiers",
                    color: "text-studio-cyan bg-studio-cyan/15",
                  },
                  {
                    icon: KeyRound,
                    label: "OpenBao Secrets",
                    detail: "KV v2 Rotated · Dynamic SQL Leases",
                    pill: "Active",
                    color: "text-studio-orchid bg-studio-orchid/15",
                  },
                  {
                    icon: ShieldCheck,
                    label: "Audit Hash Chain",
                    detail: "PostgreSQL Trigger-Locked Ledger",
                    pill: "Verified",
                    color: "text-studio-coral bg-studio-coral/15",
                  },
                  {
                    icon: CheckCircle2,
                    label: "Polyglot Fleet",
                    detail: "CLI · SDK_JS · SDK_GO · SDK_JAVA",
                    pill: "v15 Synced",
                    color: "text-lime bg-lime/15",
                  },
                ].map((row) => {
                  const Icon = row.icon;
                  return (
                    <div
                      key={row.label}
                      className="flex items-center justify-between gap-3 rounded-[12px] border border-hairline bg-void/70 px-3.5 py-2.5"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className={`inline-flex size-8 shrink-0 items-center justify-center rounded-[8px] ${row.color}`}>
                          <Icon className="size-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-white">{row.label}</div>
                          <div className="truncate font-mono text-[11px] text-[#B0A79E]">{row.detail}</div>
                        </div>
                      </div>
                      <span className={`shrink-0 rounded-[6px] px-2 py-0.5 font-mono text-[10px] font-semibold ${row.color}`}>
                        {row.pill}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Signature Affinity-style high-contrast Lime Marquee Ribbon */}
      <div className="relative z-10 w-full overflow-hidden bg-lime py-4 text-ink">
        <div className="animate-affinity-marquee flex w-max items-center gap-10 whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={`${item}-${idx}`} className="inline-flex items-center gap-10">
              <span className="font-sans text-sm font-bold tracking-tight text-ink sm:text-base">{item}</span>
              <span aria-hidden className="size-1.5 rounded-full bg-ink/40" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
