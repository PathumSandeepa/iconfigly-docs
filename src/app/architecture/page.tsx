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
  title: `Architecture & ADRs — ${site.name}`,
  description:
    "Domain-Driven Design (DDD) 4-layer anatomy, 8 bounded contexts, request lifecycle, security model, and 22 Architectural Decision Records (ADR-001 to ADR-022).",
};

const QUICK_LINKS = [
  { href: "#ddd-layers", label: "4-Layer DDD" },
  { href: "#request-flow", label: "Request Flow" },
  { href: "#bounded-contexts", label: "Bounded Contexts" },
  { href: "#security-model", label: "Security Model" },
  { href: "#adrs", label: "22 ADRs" },
  { href: "#verification", label: "Test Gates" },
] as const;

const ARCH_PILLARS = [
  { label: "Go 1.27.2 Modular Monolith", dotClass: "bg-coral" },
  { label: "PostgreSQL 18 + Native uuidv7()", dotClass: "bg-magenta" },
  { label: "8 DDD Bounded Contexts", dotClass: "bg-violet" },
  { label: "22 Documented ADRs", dotClass: "bg-aqua" },
] as const;

const layerToneClasses = {
  coral: {
    badge: "bg-coral text-white",
    border: "hover:border-coral/50",
    rule: "text-coral-hover",
  },
  magenta: {
    badge: "bg-magenta text-white",
    border: "hover:border-magenta/50",
    rule: "text-magenta",
  },
  violet: {
    badge: "bg-violet text-white",
    border: "hover:border-violet/50",
    rule: "text-violet",
  },
  aqua: {
    badge: "bg-aqua text-ink",
    border: "hover:border-aqua/60",
    rule: "text-aqua-hover",
  },
} as const;

const contextBadgeVariant = {
  Core: "coral",
  Catalog: "magenta",
  Governance: "soft",
  "Change Safety": "aqua",
  Shared: "outline",
} as const;

const securityToneClasses = {
  coral: "border-coral/25 bg-coral/10 text-coral-hover",
  magenta: "border-magenta/25 bg-magenta/10 text-magenta",
  violet: "border-violet/25 bg-violet/10 text-violet",
  aqua: "border-aqua/30 bg-aqua/10 text-aqua-hover",
} as const;

const gateDotClasses = {
  coral: "bg-coral",
  magenta: "bg-magenta",
  violet: "bg-violet",
  aqua: "bg-aqua",
} as const;

export default function ArchitecturePage() {
  return (
    <PageLayout>
      <div className="flex w-full flex-col">
        {/* Band 1: Full-Width Architecture Hero matching Home Page aesthetic */}
        <section className="relative w-full overflow-hidden bg-white px-6 py-16 sm:px-10 md:py-24 lg:px-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 m-auto max-w-5xl bg-dot-matrix opacity-90"
            style={{
              maskImage: "radial-gradient(ellipse 75% 75% at 50% 50%, black 50%, transparent 100%)",
              WebkitMaskImage: "radial-gradient(ellipse 75% 75% at 50% 50%, black 50%, transparent 100%)",
            }}
          />

          {/* Edge-to-edge Coral -> Magenta -> Violet -> Aqua ribbon */}
          <svg
            aria-hidden
            viewBox="0 0 1440 160"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 top-1/2 h-40 w-full -translate-y-1/2 opacity-30"
          >
            <defs>
              <linearGradient id="arch-hero-grad" x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="#f47463" />
                <stop offset="38%" stopColor="#df488e" />
                <stop offset="72%" stopColor="#7c3aed" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
            <path
              d="M -40 112 C 260 18, 520 148, 780 62 C 1020 -10, 1240 132, 1480 42"
              fill="none"
              stroke="url(#arch-hero-grad)"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative z-10 mx-auto flex w-full max-w-[96rem] flex-col items-start gap-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200/90 bg-white/95 px-4 py-1.5 text-xs font-medium text-zinc-600 shadow-2xs">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-aqua opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-aqua" />
              </span>
              <span className="font-semibold text-ink">Engineering Blueprint</span>
              <span className="text-zinc-300">•</span>
              <span>Clean Architecture & DDD</span>
            </div>

            <div>
              <span className="text-sm font-bold tracking-tight text-coral-hover sm:text-base">
                System Architecture
              </span>
              <h1 className="mt-1 text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-ink sm:text-6xl lg:text-7xl">
                Platform Architecture &amp; <span className="text-hero-gradient">ADRs.</span>
              </h1>
            </div>

            <p className="max-w-3xl text-sm leading-relaxed text-zinc-600 sm:text-base">
              A complete technical guide to how iconfigly is engineered from first principles: a 4-layer Domain-Driven
              modular monolith in Go 1.27.2, zero external routing wrappers, PostgreSQL 18 with native time-ordered
              UUIDv7 keys, transactional outbox delivery, and an append-only SHA-256 audit ledger.
            </p>

            {/* Quick Section Jump Pills */}
            <nav aria-label="Architecture sections" className="flex flex-wrap items-center gap-2">
              {QUICK_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-full border border-zinc-200 bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-zinc-700 shadow-2xs transition-colors hover:border-magenta/40 hover:text-ink"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-medium text-zinc-500">
              {ARCH_PILLARS.map((pillar) => (
                <span key={pillar.label} className="inline-flex items-center gap-2">
                  <span className={`size-2 rounded-full ${pillar.dotClass}`} />
                  <span>{pillar.label}</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Band 2: 4-Layer DDD Anatomy & Request Lifecycle (Full-Bleed Soft Band) */}
        <section
          id="ddd-layers"
          className="w-full scroll-mt-20 border-y border-zinc-200/80 bg-zinc-50/70 py-16 md:py-24"
        >
          <div className="mx-auto flex w-full max-w-[96rem] flex-col gap-16 px-6 sm:px-10 lg:px-16">
            <div>
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-wider text-hero-gradient">
                  Inward Dependency Rule
                </span>
                <h2 className="mt-1 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  4-Layer DDD Anatomy Inside Every Module
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base">
                  Every domain directory under <code className="rounded bg-zinc-200/70 px-1.5 py-0.5 font-mono text-xs text-ink">internal/&lt;module&gt;/</code> enforces Clean Architecture. Transport and SQL depend inward on pure Domain interfaces—never the reverse.
                </p>
              </div>

              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {dddLayers.map((layer) => {
                  const tone = layerToneClasses[layer.tone];
                  return (
                    <div
                      key={layer.step}
                      className={cn(
                        "flex flex-col justify-between rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-2xs transition-all duration-200 hover:-translate-y-0.5",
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

            {/* End-to-End Request Lifecycle */}
            <div
              id="request-flow"
              className="scroll-mt-24 rounded-3xl border border-zinc-200/90 bg-white bg-dot-matrix p-6 shadow-xs md:p-10"
            >
              <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-aqua-hover">
                    End-to-End Request Flow
                  </span>
                  <h3 className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                    From Browser Click to Atomic Audit Commit
                  </h3>
                </div>
                <span className="font-mono text-xs font-medium text-zinc-500">
                  Same-Origin Proxy · Zero CORS · Context Cancellation
                </span>
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {requestLifecycleSteps.map((item, idx) => (
                  <div
                    key={item.step}
                    className="relative flex flex-col gap-2 rounded-2xl border border-zinc-200/80 bg-zinc-50/90 p-5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-extrabold text-magenta">STEP {item.step}</span>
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
                        Next →
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Band 3: Bounded Contexts & Security Model (Full-Bleed White Band) */}
        <section id="bounded-contexts" className="w-full scroll-mt-20 bg-white py-16 md:py-24">
          <div className="mx-auto flex w-full max-w-[96rem] flex-col gap-16 px-6 sm:px-10 lg:px-16">
            <div>
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <span className="text-xs font-bold uppercase tracking-wider text-hero-gradient">
                    Domain-Driven Design
                  </span>
                  <h2 className="mt-1 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                    Bounded Contexts &amp; Internal Package Boundaries
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base">
                    Strict package isolation enforced by Go&apos;s <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-xs text-ink">internal/</code> compiler boundary across both Phase 1 Foundation and Phase 2 Change-Safety modules.
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-xs font-semibold text-zinc-700">
                  <Layers className="size-4 text-magenta" />
                  <span>{boundedContexts.length} Autonomous Contexts</span>
                </div>
              </div>

              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {boundedContexts.map((ctx) => (
                  <article
                    key={ctx.name}
                    className="flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-magenta/40"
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
                          className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-zinc-700"
                        >
                          {art}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Security & Cryptographic Guarantees */}
            <div id="security-model" className="scroll-mt-24">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-wider text-aqua-hover">
                  Zero-Trust &amp; Tamper Evidence
                </span>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                  Security &amp; Cryptographic Architecture
                </h2>
                <p className="mt-1.5 text-sm text-zinc-600">
                  Defense-in-depth across browser sessions, machine PATs, encrypted webhook secrets, and immutable database ledgers.
                </p>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {securityControls.map((ctrl) => (
                  <div
                    key={ctrl.title}
                    className="flex flex-col gap-3 rounded-2xl border border-zinc-200/90 bg-zinc-50/70 p-6"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold",
                          securityToneClasses[ctrl.tone],
                        )}
                      >
                        {ctrl.tone === "aqua" ? (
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

        {/* Band 4: Complete Filterable ADRs (ADR-001 to ADR-022) */}
        <section
          id="adrs"
          className="w-full scroll-mt-20 border-y border-zinc-200/80 bg-zinc-50/70 bg-dot-matrix py-16 md:py-24"
        >
          <div className="mx-auto flex w-full max-w-[96rem] flex-col gap-8 px-6 sm:px-10 lg:px-16">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-wider text-hero-gradient">
                Architecture Decision Records
              </span>
              <h2 className="mt-1 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Every Technical Choice &amp; Tradeoff (ADR-001 – ADR-022)
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base">
                Filter by domain or search across all Phase 1 and Phase 2 engineering decisions, including the exact alternatives evaluated and why they were rejected.
              </p>
            </div>

            <ArchitectureAdrCatalog decisions={architectureDecisions} />
          </div>
        </section>

        {/* Band 5: Full-Bleed Dark-Ink Verification & Quality Gates */}
        <section
          id="verification"
          className="relative w-full scroll-mt-20 overflow-hidden bg-ink bg-dot-matrix-dark py-20 text-white md:py-24"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -left-20 top-0 size-80 rounded-full bg-coral/20 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute right-0 -bottom-24 size-96 rounded-full bg-violet/25 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 size-64 -translate-x-1/2 rounded-full bg-aqua/15 blur-3xl"
          />

          <div className="relative z-10 mx-auto flex w-full max-w-[96rem] flex-col gap-10 px-6 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-16">
            <div className="max-w-xl">
              <div className="flex items-center gap-3">
                <span className="relative flex size-3">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-aqua opacity-75" />
                  <span className="relative inline-flex size-3 rounded-full bg-aqua" />
                </span>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-aqua">
                  Verification &amp; Testing
                </span>
              </div>

              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                100% Automated Multi-Layer Quality Gates
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                Every bounded context includes table-driven Go unit tests, race-detector sweeps, transactional
                PostgreSQL 18 integration tests with native UUIDv7 fixtures, and Playwright end-to-end specs.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <AppLink
                  href="/releases"
                  className="inline-flex items-center gap-2 rounded-full bg-hero-gradient px-6 py-3 text-xs font-bold text-white shadow-[0_10px_26px_-6px_rgba(223,72,142,0.5)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  View Release Notes
                  <ArrowUpRight className="size-4" />
                </AppLink>
                <AppLink
                  href="/docs"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-xs font-semibold text-white backdrop-blur-xs transition-colors hover:border-aqua/60 hover:bg-white/15"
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
                  <code className="flex items-center gap-2 rounded-lg bg-black/50 px-3 py-2 font-mono text-[11px] text-aqua">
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
