import { ArrowUpRight } from "lucide-react";
import { ScrollScrubBand, StaggeredContainer } from "@/components/brand/animated-elements";
import { PageLayout } from "@/components/layout/page-layout";
import { CapabilitiesSection } from "@/components/sections/capabilities-section";
import { ClosingSection } from "@/components/sections/closing-section";
import { EditorialStatementBand } from "@/components/sections/editorial-statement-band";
import { HeroSection } from "@/components/sections/hero-section";
import { QuickStartSection } from "@/components/sections/quick-start-section";
import { SecuritySection } from "@/components/sections/security-section";
import { ShowcaseSection } from "@/components/sections/showcase-section";
import { AppLink } from "@/components/ui/app-link";
import { Badge } from "@/components/ui/badge";

const V4_SCOPE_PILLS = [
  { label: "Developer CLI (iconfigly-cli)", dotClass: "bg-signal" },
  { label: "JS, Go & Java 21 SDKs", dotClass: "bg-amber" },
  { label: "Runtime Bundle & 304 ETag", dotClass: "bg-mint" },
  { label: "Live Fleet Rollouts & Drift", dotClass: "bg-ice" },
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

        <ScrollScrubBand yOffset={30} initialScale={0.985} scrub={0.8}>
          <section className="relative w-full overflow-hidden border-t border-zinc-200/80 bg-white py-16 md:py-24">
            <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14">
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div className="max-w-2xl">
                  <span className="text-xs font-bold uppercase tracking-wider text-signal">
                    Architecture &amp; Engineering
                  </span>
                  <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                    Built from First Principles: Go 1.27, PostgreSQL 18 &amp; OpenBao
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base">
                    A single Go modular monolith with strict package boundaries under internal/, standard net/http
                    routing, PostgreSQL 18 native UUIDv7 keys, OpenBao dynamic secret leases, and an append-only
                    SHA-256 audit ledger.
                  </p>
                </div>
                <AppLink
                  href="/architecture"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-6 py-3 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-signal"
                >
                  Explore 39 ADRs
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
                    Native path and method routing with zero third-party web frameworks, keeping handlers compatible
                    with standard Go contexts.
                  </p>
                </div>

                <div
                  data-home-adr
                  className="rounded-3xl border border-zinc-200/90 bg-canvas p-6 shadow-2xs transition-colors hover:border-amber/70"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-amber-700">ADR-023 / ADR-027</span>
                    <Badge variant="amber">OpenBao</Badge>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-ink">Dynamic Ephemeral SQL Leases</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                    Temporary database access provisions short-lived PostgreSQL users in OpenBao and drops them
                    automatically when leases expire or revoke.
                  </p>
                </div>

                <div
                  data-home-adr
                  className="rounded-3xl border border-zinc-200/90 bg-canvas p-6 shadow-2xs transition-colors hover:border-mint/60"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-mint-hover">ADR-029 / ADR-030</span>
                    <Badge variant="mint">Governance</Badge>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-ink">Break-Glass &amp; Zero-Leakage</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                    60-minute max emergency access requires an incident ticket and peer review, while SecretString
                    redacts passwords from all logs and audit rows.
                  </p>
                </div>
              </StaggeredContainer>
            </div>
          </section>
        </ScrollScrubBand>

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

            <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-14">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center rounded-md bg-live px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white">
                    SHIPPED
                  </span>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-amber">
                    Phase 4 General Availability
                  </span>
                </div>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  v4.0 Developer CLI, Polyglot SDKs &amp; Live Fleet Drift
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  Phases 1 to 4 are live. Inject OpenBao secrets into child process memory with iconfigly-cli, embed
                  Node.js, Go, or Java 21 / Spring Boot SDKs with SHA-256 ETag caching, and watch real-time rollout
                  convergence across your fleet.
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
                    href="/roadmap"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-xs font-semibold text-white backdrop-blur-xs transition-colors hover:border-amber/70 hover:bg-white/15"
                  >
                    See 9-Phase Roadmap
                  </AppLink>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:w-[28rem]">
                {V4_SCOPE_PILLS.map((item) => (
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
