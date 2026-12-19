import type { Metadata } from "next";
import { ArrowUpRight, Layers, Lock, ShieldCheck, Terminal } from "lucide-react";
import {
  architectureDecisions,
  boundedContexts,
  dddLayers,
  requestLifecycleSteps,
  securityControls,
  verificationGates,
} from "@/content/architecture";
import { site } from "@/content/site";
import { PageLayout } from "@/components/layout/page-layout";
import { ArchitectureAdrCatalog } from "@/components/sections/architecture-adr-catalog";
import { AppLink } from "@/components/ui/app-link";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: `Architecture & ADRs | ${site.name}`,
  description:
    "Domain-Driven Design (DDD) 4-layer anatomy, 10 bounded contexts, request lifecycle, OpenBao secret engine architecture, runtime bundles, and 39 Architectural Decision Records (ADR-001 to ADR-039).",
};

const QUICK_LINKS = [
  { href: "#ddd-layers", label: "4-Layer DDD" },
  { href: "#request-flow", label: "Request Flow" },
  { href: "#bounded-contexts", label: "Bounded Contexts" },
  { href: "#security-model", label: "Security Model" },
  { href: "#adrs", label: "39 ADRs" },
  { href: "#verification", label: "Test Gates" },
] as const;

const ARCH_PILLARS = [
  { label: "Go 1.27.2 Modular Monolith", dotClass: "bg-signal" },
  { label: "PostgreSQL 18 + OpenBao 2.1", dotClass: "bg-amber" },
  { label: "10 DDD Bounded Contexts", dotClass: "bg-ink" },
  { label: "39 Documented ADRs", dotClass: "bg-mint" },
] as const;

const layerToneClasses = {
  signal: {
    badge: "bg-signal text-white",
    border: "hover:border-signal/60",
    rule: "text-signal",
  },
  amber: {
    badge: "bg-amber text-ink",
    border: "hover:border-amber/70",
    rule: "text-amber-700",
  },
  ink: {
    badge: "bg-ink text-white",
    border: "hover:border-ink/50",
    rule: "text-ink",
  },
  mint: {
    badge: "bg-mint text-white",
    border: "hover:border-mint/60",
    rule: "text-mint-hover",
  },
} as const;

const contextBadgeVariant = {
  Core: "signal",
  Catalog: "amber",
  Governance: "ink",
  "Change Safety": "mint",
  "Secrets Engine": "brand",
  "Runtime & Fleet": "signal",
  Shared: "outline",
} as const;

const securityToneClasses = {
  signal: "border-signal/25 bg-signal/10 text-signal",
  amber: "border-amber/35 bg-amber/15 text-amber-800",
  ink: "border-ink/20 bg-ink/10 text-ink",
  mint: "border-mint/30 bg-mint/12 text-mint-hover",
} as const;

const gateDotClasses = {
  signal: "bg-signal",
  amber: "bg-amber",
  ink: "bg-ice",
  mint: "bg-mint",
} as const;

export default function ArchitecturePage() {
  return (
    <PageLayout>
      <div className="flex w-full flex-col">
        <section className="relative w-full overflow-hidden bg-white px-6 py-16 sm:px-10 md:py-24 lg:px-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 m-auto max-w-5xl bg-dot-matrix opacity-55"
            style={{
              maskImage: "radial-gradient(ellipse 75% 75% at 50% 50%, black 45%, transparent 100%)",
              WebkitMaskImage: "radial-gradient(ellipse 75% 75% at 50% 50%, black 45%, transparent 100%)",
            }}
          />

          <div className="relative z-10 mx-auto flex w-full max-w-[96rem] flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex max-w-3xl flex-col items-start gap-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200/90 bg-white px-4 py-1.5 text-xs font-medium text-zinc-600 shadow-2xs">
                <span className="size-2 rounded-full bg-mint" />
                <span className="font-bold text-ink">Engineering Blueprint</span>
                <span className="text-zinc-300">/</span>
                <span>Clean Architecture &amp; DDD</span>
              </div>

              <div>
                <span className="inline-flex items-center rounded-full bg-signal px-3.5 py-1 text-xs font-bold text-white">
                  System Architecture
                </span>
                <h1 className="mt-3 text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-ink sm:text-6xl lg:text-7xl">
                  Platform Architecture &amp; <span className="text-hero-gradient">ADRs.</span>
                </h1>
              </div>

              <p className="text-sm leading-relaxed text-zinc-600 sm:text-base">
                Technical reference for how iconfigly is built across Phases 1 to 4: a 4-layer Domain-Driven modular
                monolith in Go 1.27.2, standard net/http routing, PostgreSQL 18 with UUIDv7 primary keys, OpenBao
                secret rotation and dynamic SQL leases, ETag runtime bundles, polyglot CLI and SDKs, and an append-only
                SHA-256 audit ledger.
              </p>

              <nav aria-label="Architecture sections" className="flex flex-wrap items-center gap-2">
                {QUICK_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-700 shadow-2xs transition-colors hover:border-signal hover:text-signal"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs font-medium text-zinc-500">
                {ARCH_PILLARS.map((pillar) => (
                  <span key={pillar.label} className="inline-flex items-center gap-2">
                    <span className={`size-2 rounded-full ${pillar.dotClass}`} />
                    <span>{pillar.label}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="hidden shrink-0 flex-col items-end gap-3 lg:flex" aria-hidden>
              <div className="flex items-center gap-2 rounded-full bg-signal p-1.5 pr-5 text-white shadow-md">
                <span className="flex size-10 items-center justify-center rounded-full bg-white text-xs font-extrabold text-ink">
                  01
                </span>
                <span className="text-sm font-bold">net/http ServeMux</span>
              </div>
              <div className="mr-6 flex items-center gap-2 rounded-full bg-ink p-1.5 pr-5 text-white shadow-md">
                <span className="flex size-10 items-center justify-center rounded-full bg-amber text-xs font-extrabold text-ink">
                  02
                </span>
                <span className="text-sm font-bold">OpenBao 2.1 + PostgreSQL 18</span>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-zinc-200 bg-sand p-1.5 pr-5 text-ink shadow-xs">
                <span className="flex size-10 items-center justify-center rounded-full bg-mint text-xs font-extrabold text-white">
                  03
                </span>
                <span className="text-sm font-bold">SHA-256 Audit Ledger</span>
              </div>
            </div>
          </div>
        </section>

        <section
          id="ddd-layers"
          className="w-full scroll-mt-20 border-y border-zinc-200/80 bg-canvas py-16 md:py-24"
        >
          <div className="mx-auto flex w-full max-w-[96rem] flex-col gap-16 px-6 sm:px-10 lg:px-16">
            <div>
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-wider text-signal">
                  Inward Dependency Rule
                </span>
                <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                  4-Layer DDD Anatomy Inside Every Module
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base">
                  Every domain directory under{" "}
                  <code className="rounded bg-zinc-200/70 px-1.5 py-0.5 font-mono text-xs text-ink">
                    internal/&lt;module&gt;/
                  </code>{" "}
                  follows Clean Architecture. Transport, SQL, and OpenBao adapters depend inward on pure domain
                  interfaces, never the reverse.
                </p>
              </div>

              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {dddLayers.map((layer) => {
                  const tone = layerToneClasses[layer.tone];
                  return (
                    <div
                      key={layer.step}
                      className={cn(
                        "flex flex-col justify-between rounded-[1.75rem] border border-zinc-200/90 bg-white p-6 shadow-2xs transition-all duration-200 hover:-translate-y-0.5",
                        tone.border,
                      )}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={cn(
                              "inline-flex size-8 items-center justify-center rounded-full font-mono text-xs font-bold",
                              tone.badge,
                            )}
                          >
                            {layer.step}
                          </span>
                          <span className={cn("text-[11px] font-semibold", tone.rule)}>{layer.rule}</span>
                        </div>
                        <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">{layer.name}</h3>
                        <p className="mt-1 font-mono text-xs text-zinc-500">{layer.files}</p>
                        <p className="mt-3 text-sm leading-relaxed text-zinc-600">{layer.summary}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div
              id="request-flow"
              className="scroll-mt-24 rounded-[2rem] border border-zinc-200/90 bg-white bg-dot-matrix p-6 shadow-xs md:p-10"
            >
              <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-signal">
                    End-to-End Request Flow
                  </span>
                  <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                    From Browser Click to Atomic Audit Commit
                  </h3>
                </div>
                <span className="font-mono text-xs font-medium text-zinc-500">
                  Same-Origin Proxy / Zero CORS / Context Cancellation
                </span>
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {requestLifecycleSteps.map((item, idx) => (
                  <div
                    key={item.step}
                    className="relative flex flex-col gap-2 rounded-2xl border border-zinc-200/80 bg-canvas p-5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-extrabold text-signal">STEP {item.step}</span>
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-zinc-700 ring-1 ring-zinc-200/80">
                        {item.actor}
                      </span>
                    </div>
                    <h4 className="mt-1 text-sm font-bold text-ink">{item.action}</h4>
                    <p className="text-xs leading-relaxed text-zinc-600">{item.detail}</p>
                    {idx < requestLifecycleSteps.length - 1 && (
                      <span
                        aria-hidden
                        className="mt-auto hidden pt-2 text-[11px] font-semibold text-zinc-400 lg:block"
                      >
                        Next -&gt;
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="bounded-contexts" className="w-full scroll-mt-20 bg-white py-16 md:py-24">
          <div className="mx-auto flex w-full max-w-[96rem] flex-col gap-16 px-6 sm:px-10 lg:px-16">
            <div>
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <span className="text-xs font-bold uppercase tracking-wider text-signal">
                    Domain-Driven Design
                  </span>
                  <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                    Bounded Contexts &amp; Internal Package Boundaries
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base">
                    Package isolation enforced by Go&apos;s{" "}
                    <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-xs text-ink">internal/</code>{" "}
                    compiler boundary across Phase 1 Foundation, Phase 2 Change-Safety, Phase 3 OpenBao Secrets, and
                    Phase 4 Runtime &amp; Telemetry modules.
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-canvas px-4 py-2 text-xs font-bold text-ink">
                  <Layers className="size-4 text-signal" />
                  <span>{boundedContexts.length} Autonomous Contexts</span>
                </div>
              </div>

              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {boundedContexts.map((ctx) => (
                  <article
                    key={ctx.name}
                    className="flex flex-col justify-between rounded-[1.5rem] border border-zinc-200/90 bg-white p-6 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-signal/50"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant={contextBadgeVariant[ctx.category]}>{ctx.category}</Badge>
                        <span className="font-mono text-[11px] font-semibold text-zinc-400">{ctx.phase}</span>
                      </div>

                      <h3 className="mt-4 text-base font-bold text-ink">{ctx.name}</h3>
                      <p className="mt-1 font-mono text-[11px] text-zinc-500">{ctx.pkg}</p>
                      <p className="mt-2.5 text-xs leading-relaxed text-zinc-600">{ctx.summary}</p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-zinc-100 pt-4">
                      {ctx.keyArtifacts.map((art) => (
                        <span
                          key={art}
                          className="rounded-md bg-sand/70 px-2 py-0.5 font-mono text-[10px] font-semibold text-ink"
                        >
                          {art}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div id="security-model" className="scroll-mt-24">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-wider text-mint-hover">
                  Zero-Trust &amp; Tamper Evidence
                </span>
                <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                  Security &amp; Cryptographic Architecture
                </h2>
                <p className="mt-1.5 text-sm text-zinc-600">
                  Defense in depth across browser sessions, ephemeral OpenBao SQL leases, redacted secret strings,
                  break-glass review, and append-only audit ledgers.
                </p>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {securityControls.map((ctrl) => (
                  <div
                    key={ctrl.title}
                    className="flex flex-col gap-3 rounded-[1.5rem] border border-zinc-200/90 bg-canvas p-6"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold",
                          securityToneClasses[ctrl.tone],
                        )}
                      >
                        {ctrl.tone === "mint" ? (
                          <ShieldCheck className="size-3.5" />
                        ) : (
                          <Lock className="size-3.5" />
                        )}
                        {ctrl.mechanism}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-ink">{ctrl.title}</h3>
                    <p className="text-xs leading-relaxed text-zinc-600">{ctrl.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="adrs"
          className="w-full scroll-mt-20 border-y border-zinc-200/80 bg-canvas py-16 md:py-24"
        >
          <div className="mx-auto flex w-full max-w-[96rem] flex-col gap-8 px-6 sm:px-10 lg:px-16">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-wider text-signal">
                Architecture Decision Records
              </span>
              <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Technical Choices &amp; Tradeoffs (ADR-001 to ADR-039)
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base">
                Filter by domain or search across all Phase 1 through Phase 4 engineering decisions, including the
                alternatives evaluated and why they were rejected.
              </p>
            </div>

            <ArchitectureAdrCatalog decisions={architectureDecisions} />
          </div>
        </section>

        <section
          id="verification"
          className="relative w-full scroll-mt-20 overflow-hidden bg-ink bg-dot-matrix-dark py-20 text-white md:py-24"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -left-20 top-0 size-80 rounded-full bg-signal/25 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute right-0 -bottom-24 size-96 rounded-full bg-amber/20 blur-3xl"
          />

          <div className="relative z-10 mx-auto flex w-full max-w-[96rem] flex-col gap-10 px-6 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-16">
            <div className="max-w-xl">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center rounded-md bg-live px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white">
                  VERIFIED
                </span>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-amber">
                  Verification &amp; Testing
                </span>
              </div>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Automated Multi-Layer Quality Gates
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                Every bounded context includes table-driven Go unit tests, race-detector sweeps, OpenBao and
                PostgreSQL 18 container integration tests, and Playwright end-to-end specs.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <AppLink
                  href="/releases"
                  className="inline-flex items-center gap-2 rounded-full bg-hero-gradient px-6 py-3 text-xs font-bold text-white shadow-[0_12px_26px_-6px_rgba(255,72,0,0.5)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  View Release Notes
                  <ArrowUpRight className="size-4" />
                </AppLink>
                <AppLink
                  href="/docs"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-xs font-semibold text-white backdrop-blur-xs transition-colors hover:border-amber/70 hover:bg-white/15"
                >
                  Platform Guides
                </AppLink>
              </div>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 lg:w-[40rem]">
              {verificationGates.map((gate) => (
                <div
                  key={gate.label}
                  className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xs"
                >
                  <div className="flex items-center gap-2">
                    <span className={`size-2 shrink-0 rounded-full ${gateDotClasses[gate.tone]}`} />
                    <span className="text-xs font-bold text-white">{gate.label}</span>
                  </div>
                  <code className="flex items-center gap-2 rounded-lg bg-black/50 px-3 py-2 font-mono text-[11px] text-amber">
                    <Terminal className="size-3.5 shrink-0 text-zinc-400" />
                    <span className="truncate">{gate.command}</span>
                  </code>
                  <p className="text-[11px] leading-relaxed text-zinc-300">{gate.scope}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
