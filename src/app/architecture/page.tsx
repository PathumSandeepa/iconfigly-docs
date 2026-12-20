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
  { label: "Go 1.27.2 Modular Monolith", dotClass: "bg-lime" },
  { label: "PostgreSQL 18 + OpenBao 2.1", dotClass: "bg-studio-cyan" },
  { label: "10 DDD Bounded Contexts", dotClass: "bg-studio-orchid" },
  { label: "39 Documented ADRs", dotClass: "bg-studio-coral" },
] as const;

const layerToneClasses = {
  signal: { badge: "bg-lime text-ink", border: "hover:border-lime/60", rule: "text-lime" },
  amber: { badge: "bg-studio-coral text-ink", border: "hover:border-studio-coral/60", rule: "text-studio-coral" },
  ink: { badge: "bg-studio-cyan text-ink", border: "hover:border-studio-cyan/60", rule: "text-studio-cyan" },
  mint: { badge: "bg-studio-orchid text-ink", border: "hover:border-studio-orchid/60", rule: "text-studio-orchid" },
} as const;

const contextBadgeVariant = {
  Core: "signal",
  Catalog: "ice",
  Governance: "orchid",
  "Change Safety": "amber",
  "Secrets Engine": "brand",
  "Runtime & Fleet": "periwinkle",
  Shared: "outline",
} as const;

const securityToneClasses = {
  signal: "border-studio-cyan/30 bg-studio-cyan/10 text-studio-cyan",
  amber: "border-studio-coral/30 bg-studio-coral/10 text-studio-coral",
  ink: "border-studio-orchid/30 bg-studio-orchid/10 text-studio-orchid",
  mint: "border-lime/30 bg-lime/10 text-lime",
} as const;

const gateDotClasses = {
  signal: "bg-lime",
  amber: "bg-studio-coral",
  ink: "bg-studio-cyan",
  mint: "bg-studio-orchid",
} as const;

export default function ArchitecturePage() {
  return (
    <PageLayout>
      <div className="flex w-full flex-col">
        {/* Hero on Pure Black */}
        <section className="relative w-full overflow-hidden bg-void px-6 py-16 text-white sm:px-10 md:py-24 lg:px-14">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-affinity-glow" />

          <div className="relative z-10 mx-auto flex w-full max-w-[90rem] flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex max-w-3xl flex-col items-start gap-6">
              <div className="inline-flex items-center gap-2 rounded-[6px] border border-hairline bg-elevated px-3.5 py-1.5 text-xs font-medium text-[#C4C4C4]">
                <span className="size-2 rounded-full bg-lime" />
                <span className="font-semibold text-white">Engineering Blueprint</span>
                <span className="text-hairline">/</span>
                <span>Clean Architecture &amp; DDD</span>
              </div>

              <h1 className="font-display text-5xl font-bold leading-[0.98] tracking-[-0.03em] text-white sm:text-7xl">
                Platform Architecture &amp;{" "}
                <span className="italic font-semibold text-lime">ADRs.</span>
              </h1>

              <p className="text-base leading-relaxed text-[#C4C4C4] sm:text-lg">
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
                    className="rounded-[10px] border border-hairline bg-elevated px-3.5 py-2 text-xs font-medium text-[#ECECEC] transition-colors hover:border-lime hover:text-lime"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs font-medium text-[#B0A79E]">
                {ARCH_PILLARS.map((pillar) => (
                  <span key={pillar.label} className="inline-flex items-center gap-2">
                    <span className={`size-2 rounded-full ${pillar.dotClass}`} />
                    <span>{pillar.label}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="hidden shrink-0 flex-col items-end gap-3 lg:flex" aria-hidden>
              {[
                { num: "01", label: "net/http ServeMux", badge: "bg-lime text-ink" },
                { num: "02", label: "OpenBao 2.1 + PostgreSQL 18", badge: "bg-studio-cyan text-ink" },
                { num: "03", label: "SHA-256 Audit Ledger", badge: "bg-studio-coral text-ink" },
                { num: "04", label: "ETag Bundles & Polyglot SDKs", badge: "bg-studio-periwinkle text-ink" },
              ].map((pill, idx) => (
                <div
                  key={pill.num}
                  className={cn(
                    "flex items-center gap-3 rounded-full border border-hairline bg-elevated p-1.5 pr-5 text-white",
                    idx % 2 === 1 && "mr-6",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-9 items-center justify-center rounded-full font-mono text-xs font-bold",
                      pill.badge,
                    )}
                  >
                    {pill.num}
                  </span>
                  <span className="text-sm font-medium">{pill.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4-Layer DDD + Request Flow on Warm Charcoal */}
        <section id="ddd-layers" className="w-full scroll-mt-20 border-t border-hairline/70 bg-charcoal py-20 text-white md:py-24">
          <div className="mx-auto flex w-full max-w-[90rem] flex-col gap-16 px-6 sm:px-10 lg:px-14">
            <div>
              <div className="max-w-2xl">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-lime">
                  Inward Dependency Rule
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                  4-Layer DDD Anatomy Inside Every Module
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#C4C4C4] sm:text-base">
                  Every domain directory under{" "}
                  <code className="rounded bg-void px-1.5 py-0.5 font-mono text-xs text-lime">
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
                        "flex flex-col justify-between rounded-[20px] border border-hairline bg-elevated p-6 transition-colors",
                        tone.border,
                      )}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={cn(
                              "inline-flex size-8 items-center justify-center rounded-[8px] font-mono text-xs font-bold",
                              tone.badge,
                            )}
                          >
                            {layer.step}
                          </span>
                          <span className={cn("font-mono text-[11px] font-semibold", tone.rule)}>{layer.rule}</span>
                        </div>
                        <h3 className="mt-4 font-display text-xl font-bold text-white">{layer.name}</h3>
                        <p className="mt-1 font-mono text-xs text-muted">{layer.files}</p>
                        <p className="mt-3 text-sm leading-relaxed text-[#C4C4C4]">{layer.summary}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div
              id="request-flow"
              className="scroll-mt-24 rounded-[20px] border border-hairline bg-elevated p-6 md:p-10"
            >
              <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-studio-cyan">
                    End-to-End Request Flow
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-white sm:text-4xl">
                    From Browser Click to Atomic Audit Commit
                  </h3>
                </div>
                <span className="font-mono text-xs text-muted">
                  Same-Origin Proxy / Zero CORS / Context Cancellation
                </span>
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {requestLifecycleSteps.map((item, idx) => (
                  <div
                    key={item.step}
                    className="relative flex flex-col gap-2 rounded-[16px] border border-hairline bg-void/70 p-5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-lime">STEP {item.step}</span>
                      <span className="rounded-[6px] border border-hairline bg-elevated px-2.5 py-0.5 text-[11px] font-medium text-[#D8D8D8]">
                        {item.actor}
                      </span>
                    </div>
                    <h4 className="mt-1 text-sm font-semibold text-white">{item.action}</h4>
                    <p className="text-xs leading-relaxed text-[#C4C4C4]">{item.detail}</p>
                    {idx < requestLifecycleSteps.length - 1 && (
                      <span aria-hidden className="mt-auto hidden pt-2 font-mono text-[11px] text-muted lg:block">
                        Next -&gt;
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Bounded Contexts & Security Model on Pure Black */}
        <section id="bounded-contexts" className="w-full scroll-mt-20 bg-void py-20 text-white md:py-24">
          <div className="mx-auto flex w-full max-w-[90rem] flex-col gap-16 px-6 sm:px-10 lg:px-14">
            <div>
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-lime">
                    Domain-Driven Design
                  </span>
                  <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                    Bounded Contexts &amp; Package Boundaries
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#C4C4C4] sm:text-base">
                    Package isolation enforced by Go&apos;s{" "}
                    <code className="rounded bg-elevated px-1.5 py-0.5 font-mono text-xs text-lime">internal/</code>{" "}
                    compiler boundary across Phase 1 Foundation, Phase 2 Change-Safety, Phase 3 OpenBao Secrets, and
                    Phase 4 Runtime &amp; Telemetry modules.
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 rounded-[10px] border border-hairline bg-elevated px-4 py-2 text-xs font-semibold text-white">
                  <Layers className="size-4 text-lime" />
                  <span>{boundedContexts.length} Autonomous Contexts</span>
                </div>
              </div>

              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {boundedContexts.map((ctx) => (
                  <article
                    key={ctx.name}
                    className="flex flex-col justify-between rounded-[20px] border border-hairline bg-elevated p-6 transition-colors hover:border-muted"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant={contextBadgeVariant[ctx.category]}>{ctx.category}</Badge>
                        <span className="font-mono text-[11px] font-medium text-muted">{ctx.phase}</span>
                      </div>

                      <h3 className="mt-4 text-base font-semibold text-white">{ctx.name}</h3>
                      <p className="mt-1 font-mono text-[11px] text-[#B0A79E]">{ctx.pkg}</p>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#C4C4C4]">{ctx.summary}</p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-hairline pt-4">
                      {ctx.keyArtifacts.map((art) => (
                        <span
                          key={art}
                          className="rounded-[6px] border border-hairline bg-void px-2 py-0.5 font-mono text-[10px] font-medium text-[#D8D8D8]"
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
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-lime">
                  Zero-Trust &amp; Tamper Evidence
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                  Security &amp; Cryptographic Architecture
                </h2>
                <p className="mt-2 text-sm text-[#C4C4C4]">
                  Defense in depth across browser sessions, ephemeral OpenBao SQL leases, redacted secret strings,
                  break-glass review, and append-only audit ledgers.
                </p>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {securityControls.map((ctrl) => (
                  <div
                    key={ctrl.title}
                    className="flex flex-col gap-3 rounded-[20px] border border-hairline bg-elevated p-6"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-[6px] border px-2.5 py-1 text-[11px] font-semibold",
                          securityToneClasses[ctrl.tone],
                        )}
                      >
                        {ctrl.tone === "mint" ? <ShieldCheck className="size-3.5" /> : <Lock className="size-3.5" />}
                        {ctrl.mechanism}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-white">{ctrl.title}</h3>
                    <p className="text-xs leading-relaxed text-[#C4C4C4]">{ctrl.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pure White Editorial Break for the 39 ADRs Catalog */}
        <section id="adrs" className="w-full scroll-mt-20 bg-white py-20 text-void md:py-24">
          <div className="mx-auto flex w-full max-w-[90rem] flex-col gap-8 px-6 sm:px-10 lg:px-14">
            <div className="max-w-3xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#505050]">
                Architecture Decision Records
              </span>
              <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-void sm:text-5xl">
                Technical Choices &amp; Tradeoffs{" "}
                <span className="italic font-semibold">(ADR-001 to ADR-039)</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#373434] sm:text-base">
                Filter by domain or search across all Phase 1 through Phase 4 engineering decisions, including the
                alternatives evaluated and why they were rejected.
              </p>
            </div>

            <ArchitectureAdrCatalog decisions={architectureDecisions} />
          </div>
        </section>

        {/* Verification Gates on Warm Charcoal */}
        <section id="verification" className="relative w-full scroll-mt-20 bg-charcoal py-20 text-white md:py-24">
          <div className="mx-auto flex w-full max-w-[90rem] flex-col gap-10 px-6 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-14">
            <div className="max-w-xl">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center rounded-[6px] bg-lime px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-ink">
                  VERIFIED
                </span>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#C4C4C4]">
                  Verification &amp; Testing
                </span>
              </div>

              <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-5xl">
                Automated Multi-Layer Quality Gates
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#C4C4C4] sm:text-base">
                Every bounded context includes table-driven Go unit tests, race-detector sweeps, OpenBao and
                PostgreSQL 18 container integration tests, polyglot SDK contract suites, and Playwright end-to-end
                specs.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <AppLink
                  href="/releases"
                  className="inline-flex h-12 items-center gap-2 rounded-[12px] bg-lime px-6 text-sm font-medium text-ink transition-colors hover:bg-lime-hover"
                >
                  <span>View Release Notes</span>
                  <ArrowUpRight className="size-4" />
                </AppLink>
                <AppLink
                  href="/docs"
                  className="inline-flex h-12 items-center gap-2 rounded-[12px] bg-stone px-6 text-sm font-medium text-ink transition-colors hover:bg-stone-hover"
                >
                  <span>Platform Guides</span>
                </AppLink>
              </div>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 lg:w-[40rem]">
              {verificationGates.map((gate) => (
                <div
                  key={gate.label}
                  className="flex flex-col gap-2.5 rounded-[16px] border border-hairline bg-elevated p-4"
                >
                  <div className="flex items-center gap-2">
                    <span className={`size-2 shrink-0 rounded-full ${gateDotClasses[gate.tone]}`} />
                    <span className="text-xs font-semibold text-white">{gate.label}</span>
                  </div>
                  <code className="flex items-center gap-2 rounded-[10px] border border-hairline bg-void px-3 py-2 font-mono text-[11px] text-lime">
                    <Terminal className="size-3.5 shrink-0 text-muted" />
                    <span className="truncate">{gate.command}</span>
                  </code>
                  <p className="text-[11px] leading-relaxed text-[#C4C4C4]">{gate.scope}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
