import { ArrowUpRight } from "lucide-react";
import { ScrollScrubBand, StaggeredContainer } from "@/components/brand/animated-elements";
import { PageLayout } from "@/components/layout/page-layout";
import { CapabilitiesSection } from "@/components/sections/capabilities-section";
import { ClosingSection } from "@/components/sections/closing-section";
import { HeroSection } from "@/components/sections/hero-section";
import { QuickStartSection } from "@/components/sections/quick-start-section";
import { ShowcaseSection } from "@/components/sections/showcase-section";
import { AppLink } from "@/components/ui/app-link";
import { Badge } from "@/components/ui/badge";

export default function HomePage() {
  return (
    <PageLayout>
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 md:py-12 lg:px-8">
        <HeroSection />
        <ShowcaseSection />
        <CapabilitiesSection />

        <ScrollScrubBand yOffset={36} initialScale={0.975} scrub={0.8}>
          <section className="relative mt-16 overflow-hidden rounded-3xl border border-zinc-200/80 bg-white bg-dot-matrix p-8 shadow-2xs md:p-12">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/90 via-white/70 to-violet/5"
            />
            <div className="relative z-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-wider text-hero-gradient">
                  Architecture & Engineering
                </span>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                  Built from First Principles: DDD, Go 1.27 & PostgreSQL 18
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  A single deployable modular monolith in Go with strict package boundaries in internal/, zero
                  reflection-heavy routers, native time-ordered UUIDv7 primary keys, and an append-only cryptographic
                  audit chain.
                </p>
              </div>
              <AppLink
                href="/architecture"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-hero-gradient px-5 py-2.5 text-xs font-semibold text-white shadow-[0_8px_22px_-6px_rgba(223,72,142,0.45)] transition-transform duration-200 hover:-translate-y-0.5"
              >
                Explore Architecture & ADRs
                <ArrowUpRight className="size-4" />
              </AppLink>
            </div>

            <StaggeredContainer
              selector="[data-home-adr]"
              stagger={0.12}
              scrub={0.75}
              className="relative z-10 mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              <div
                data-home-adr
                className="rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-2xs transition-colors hover:border-coral/50"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-coral-hover">ADR-001 / ADR-002</span>
                  <Badge variant="coral">Go Core</Badge>
                </div>
                <h3 className="mt-3 text-sm font-bold text-ink">Standard Library net/http</h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                  Native path and method routing without third-party frameworks, keeping handlers 100% compatible with
                  standard Go contexts.
                </p>
              </div>

              <div
                data-home-adr
                className="rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-2xs transition-colors hover:border-magenta/50"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-magenta">ADR-003 / ADR-004</span>
                  <Badge variant="magenta">Storage</Badge>
                </div>
                <h3 className="mt-3 text-sm font-bold text-ink">PostgreSQL 18 Native uuidv7()</h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                  Time-ordered UUIDv7 keys prevent B-tree page fragmentation under heavy insert loads, queried via
                  thread-safe pgxpool.
                </p>
              </div>

              <div
                data-home-adr
                className="rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-2xs transition-colors hover:border-aqua/60"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-aqua-hover">ADR-009 / ADR-010</span>
                  <Badge variant="aqua">Governance</Badge>
                </div>
                <h3 className="mt-3 text-sm font-bold text-ink">Scoped RBAC & SHA-256 Chains</h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                  Hierarchical scope evaluation with ancestor inheritance, verified by append-only trigger-enforced
                  cryptographic audit hashes.
                </p>
              </div>
            </StaggeredContainer>
          </section>
        </ScrollScrubBand>

        <ScrollScrubBand yOffset={34} initialScale={0.97} scrub={0.8}>
          <section className="relative mt-16 overflow-hidden rounded-3xl border border-zinc-800 bg-ink bg-dot-matrix-dark p-8 text-white shadow-md md:p-12">
            {/* Ambient coral-magenta-violet-aqua glows matching hero palette */}
            <div
              aria-hidden
              className="pointer-events-none absolute -left-16 -top-16 size-64 rounded-full bg-coral/20 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute right-12 -bottom-20 size-72 rounded-full bg-violet/25 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute right-1/3 top-0 size-48 rounded-full bg-aqua/15 blur-3xl"
            />

            <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="relative flex size-3">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-aqua opacity-75" />
                    <span className="relative inline-flex size-3 rounded-full bg-aqua" />
                  </span>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-aqua">
                    Active Engineering Milestone
                  </span>
                </div>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  v2.0.0 Change-Safety Core & Blast-Radius Engine
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                  Engineering has commenced on Phase 2. We are building directed-graph blast radius impact calculations,
                  versioned key-value configurations, multi-approver workflows, and transactional outbox event delivery.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <AppLink
                  href="/releases"
                  className="inline-flex items-center gap-2 rounded-full bg-hero-gradient px-5 py-2.5 text-xs font-bold text-white shadow-[0_10px_26px_-6px_rgba(223,72,142,0.5)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  View v1.0 Notes & v2.0 Scope
                  <ArrowUpRight className="size-4" />
                </AppLink>
                <AppLink
                  href="/roadmap"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white backdrop-blur-xs transition-colors hover:border-aqua/60 hover:bg-white/15"
                >
                  See 9-Phase Roadmap
                </AppLink>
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
