import { ArrowUpRight, Radio } from "lucide-react";
import { ScrollScrubBand, StaggeredContainer } from "@/components/brand/animated-elements";
import { PageLayout } from "@/components/layout/page-layout";
import { CapabilitiesSection } from "@/components/sections/capabilities-section";
import { ClosingSection } from "@/components/sections/closing-section";
import { EditorialStatementBand } from "@/components/sections/editorial-statement-band";
import { EditorialTooltipBand } from "@/components/sections/editorial-tooltip-band";
import { HeroSection } from "@/components/sections/hero-section";
import { QuickStartSection } from "@/components/sections/quick-start-section";
import { SecuritySection } from "@/components/sections/security-section";
import { ShowcaseSection } from "@/components/sections/showcase-section";
import { AppLink } from "@/components/ui/app-link";
import { Badge } from "@/components/ui/badge";

const V2_SCOPE_PILLS = [
  { label: "Directed-Graph Blast Radius", dotClass: "bg-signal" },
  { label: "Versioned Key-Value Config", dotClass: "bg-amber" },
  { label: "Multi-Approver Workflows", dotClass: "bg-mint" },
  { label: "Transactional Outbox Delivery", dotClass: "bg-ice" },
] as const;

export default function HomePage() {
  return (
    <PageLayout>
      <div className="flex w-full flex-col">
        <HeroSection />
        <EditorialStatementBand />
        <ShowcaseSection />
        <SecuritySection />
        <CapabilitiesSection />
        <EditorialTooltipBand />

        {/* Full-bleed Architecture & Engineering Band */}
        <ScrollScrubBand yOffset={30} initialScale={0.985} scrub={0.8}>
          <section className="relative w-full overflow-hidden bg-white py-16 md:py-24">
            <div className="relative z-10 w-full px-6 sm:px-10 lg:px-14 xl:px-20">
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div className="max-w-2xl">
                  <span className="text-xs font-bold uppercase tracking-wider text-signal">
                    Architecture &amp; Engineering
                  </span>
                  <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                    Built from First Principles: DDD, Go 1.27 &amp; PostgreSQL 18
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base">
                    A single deployable modular monolith in Go with strict package boundaries in internal/, zero
                    reflection-heavy routers, native time-ordered UUIDv7 primary keys, and an append-only cryptographic
                    audit chain.
                  </p>
                </div>
                <AppLink
                  href="/architecture"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-6 py-3 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-signal"
                >
                  Explore Architecture &amp; ADRs
                  <ArrowUpRight className="size-4" />
                </AppLink>
              </div>

              <StaggeredContainer
                selector="[data-home-adr]"
                stagger={0.12}
                scrub={0.75}
                className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                <div
                  data-home-adr
                  className="rounded-3xl border border-zinc-200/90 bg-canvas p-6 shadow-2xs transition-colors hover:border-signal/60"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-signal">ADR-001 / ADR-002</span>
                    <Badge variant="signal">Go Core</Badge>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-ink">Standard Library net/http</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                    Native path and method routing without third-party frameworks, keeping handlers 100% compatible with
                    standard Go contexts.
                  </p>
                </div>

                <div
                  data-home-adr
                  className="rounded-3xl border border-zinc-200/90 bg-canvas p-6 shadow-2xs transition-colors hover:border-amber/70"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-amber-700">ADR-003 / ADR-004</span>
                    <Badge variant="amber">Storage</Badge>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-ink">PostgreSQL 18 Native uuidv7()</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                    Time-ordered UUIDv7 keys prevent B-tree page fragmentation under heavy insert loads, queried via
                    thread-safe pgxpool.
                  </p>
                </div>

                <div
                  data-home-adr
                  className="rounded-3xl border border-zinc-200/90 bg-canvas p-6 shadow-2xs transition-colors hover:border-mint/60"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-mint-hover">ADR-009 / ADR-010</span>
                    <Badge variant="mint">Governance</Badge>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-ink">Scoped RBAC &amp; SHA-256 Chains</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                    Hierarchical scope evaluation with ancestor inheritance, verified by append-only trigger-enforced
                    cryptographic audit hashes.
                  </p>
                </div>
              </StaggeredContainer>
            </div>
          </section>
        </ScrollScrubBand>

        {/* Full-bleed Obsidian Ink v2.0 Milestone Band */}
        <ScrollScrubBand yOffset={30} initialScale={0.985} scrub={0.8}>
          <section className="relative w-full overflow-hidden bg-ink bg-dot-matrix-dark py-20 text-white md:py-24">
            <div
              aria-hidden
              className="pointer-events-none absolute -left-20 top-0 size-80 rounded-full bg-signal/25 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute right-0 -bottom-24 size-96 rounded-full bg-amber/20 blur-3xl"
            />

            <div className="relative z-10 flex w-full flex-col gap-10 px-6 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-14 xl:px-20">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-live px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white">
                    LIVE
                    <Radio className="size-3 animate-pulse" />
                  </span>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-amber">
                    Active Engineering Milestone
                  </span>
                </div>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  v2.0.0 Change-Safety Core &amp; Blast-Radius Engine
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  Engineering has commenced on Phase 2. We are building directed-graph blast radius impact calculations,
                  versioned key-value configurations, multi-approver workflows, and transactional outbox event delivery.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <AppLink
                    href="/releases"
                    className="inline-flex items-center gap-2 rounded-full bg-hero-gradient px-6 py-3 text-xs font-bold text-white shadow-[0_12px_26px_-6px_rgba(255,72,0,0.5)] transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    View v1.0 Notes &amp; v2.0 Scope
                    <ArrowUpRight className="size-4" />
                  </AppLink>
                  <AppLink
                    href="/roadmap"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-xs font-semibold text-white backdrop-blur-xs transition-colors hover:border-amber/70 hover:bg-white/15"
                  >
                    See 9-Phase Roadmap
                  </AppLink>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:w-[30rem]">
                {V2_SCOPE_PILLS.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm font-medium text-white backdrop-blur-xs"
                  >
                    <span className={`size-2.5 shrink-0 rounded-full ${item.dotClass}`} />
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </ScrollScrubBand>

        <QuickStartSection />
        <ClosingSection />
      </div>
    </PageLayout>
  );
}
