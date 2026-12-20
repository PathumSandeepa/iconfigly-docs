import { ArrowRight, ArrowUpRight } from "lucide-react";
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

const V4_SCOPE_PILLS = [
  { label: "Developer CLI (iconfigly-cli)", dotClass: "bg-lime" },
  { label: "JS, Go & Java 21 SDKs", dotClass: "bg-studio-cyan" },
  { label: "Runtime Bundle & 304 ETag", dotClass: "bg-studio-orchid" },
  { label: "Live Fleet Rollouts & Drift", dotClass: "bg-studio-coral" },
] as const;

const FEATURED_ADRS = [
  {
    id: "ADR-031 / ADR-032",
    tag: "Phase 4 CLI",
    title: "ETag Bundles & Zero-Disk Run",
    summary:
      "One atomic bundle endpoint short-circuits 304 Not Modified before OpenBao, while iconfigly run injects secrets in memory with zero .env files on disk.",
  },
  {
    id: "ADR-034 / ADR-035",
    tag: "Fleet Drift",
    title: "VersionVector & ±15% Jitter",
    summary:
      "Multi-dimensional drift catches config, resource, and secret rotations while uniform ±15% timer jitter prevents thundering-herd poll spikes.",
  },
  {
    id: "ADR-037 / ADR-038",
    tag: "Polyglot SDKs",
    title: "JS, Go & Spring Boot 3.4",
    summary:
      "Zero-dependency Node.js and Go SDKs plus a Java 21 Spring Boot EnvironmentPostProcessor that binds @Value keys automatically.",
  },
  {
    id: "ADR-023 / ADR-030",
    tag: "OpenBao",
    title: "Dynamic Leases & Zero-Leakage",
    summary:
      "Short-lived OpenBao PostgreSQL roles drop on expiry while SecretString redacts passwords from all logs, JSON, and audit rows.",
  },
] as const;

export default function HomePage() {
  return (
    <PageLayout>
      <div className="flex w-full flex-col">
        <HeroSection />
        <ShowcaseSection />
        <EditorialStatementBand />
        <CapabilitiesSection />
        <SecuritySection />

        {/* Pure White Editorial Break matching Affinity's Inspired.af magazine reset */}
        <ScrollScrubBand yOffset={24} initialScale={0.99} scrub={0.8}>
          <section className="relative w-full overflow-hidden bg-white py-20 text-void md:py-28">
            <div className="mx-auto w-full max-w-[90rem] px-6 sm:px-10 lg:px-14">
              <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                <div className="max-w-3xl">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#505050]">
                    Architecture &amp; Engineering
                  </span>
                  <h2 className="mt-2 font-display text-4xl font-bold leading-[1.02] tracking-[-0.025em] text-void sm:text-6xl">
                    Built from <span className="italic font-semibold">first principles.</span>
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#373434]">
                    Go 1.27 modular monolith, PostgreSQL 18 native UUIDv7 keys, OpenBao dynamic secret leases, SHA-256
                    ETag runtime bundles across CLI and JS/Go/Java SDKs, and an append-only audit ledger.
                  </p>
                </div>
                <AppLink
                  href="/architecture"
                  className="inline-flex h-12 shrink-0 items-center gap-2 rounded-[12px] bg-void px-6 text-sm font-medium text-white transition-colors hover:bg-charcoal"
                >
                  <span>Explore all 39 ADRs</span>
                  <ArrowUpRight className="size-4" />
                </AppLink>
              </div>

              <StaggeredContainer
                selector="[data-home-adr]"
                stagger={0.1}
                scrub={0.75}
                className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
              >
                {FEATURED_ADRS.map((adr) => (
                  <AppLink
                    key={adr.id}
                    href="/architecture#adrs"
                    data-home-adr
                    className="group flex flex-col justify-between gap-5 rounded-[20px] bg-[#F6F6F6] p-6 transition-colors hover:bg-[#ECECEC]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-[#505050]">{adr.id}</span>
                        <span className="inline-flex h-7 items-center rounded-[6px] border border-[#505050] px-2.5 text-xs font-medium text-void">
                          {adr.tag}
                        </span>
                      </div>
                      <h3 className="mt-4 flex items-center justify-between gap-2 text-lg font-semibold leading-snug text-void">
                        <span>{adr.title}</span>
                        <ArrowRight className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#373434]">{adr.summary}</p>
                    </div>
                  </AppLink>
                ))}
              </StaggeredContainer>
            </div>
          </section>
        </ScrollScrubBand>

        {/* Phase 4 GA Release Spotlight on Pure Black */}
        <ScrollScrubBand yOffset={24} initialScale={0.99} scrub={0.8}>
          <section className="relative w-full overflow-hidden bg-void py-20 text-white md:py-28">
            <div className="mx-auto flex w-full max-w-[90rem] flex-col gap-10 px-6 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-14">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center rounded-[6px] bg-lime px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-ink">
                    SHIPPED
                  </span>
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#C4C4C4]">
                    Phase 4 General Availability
                  </span>
                </div>
                <h2 className="mt-4 font-display text-4xl font-bold leading-[1.04] tracking-[-0.025em] text-white sm:text-5xl">
                  v4.0 Developer CLI, Polyglot SDKs &amp;{" "}
                  <span className="italic font-semibold text-lime">Live Fleet Drift.</span>
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#C4C4C4] sm:text-base">
                  Phases 1 to 4 are live. Inject OpenBao secrets into child process memory with iconfigly-cli, embed
                  Node.js, Go, or Java 21 / Spring Boot SDKs with SHA-256 ETag caching, and watch real-time rollout
                  convergence across your fleet.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <AppLink
                    href="/releases"
                    className="inline-flex h-12 items-center gap-2 rounded-[12px] bg-lime px-6 text-sm font-medium text-ink transition-colors hover:bg-lime-hover"
                  >
                    <span>View Release Notes</span>
                    <ArrowUpRight className="size-4" />
                  </AppLink>
                  <AppLink
                    href="/roadmap"
                    className="inline-flex h-12 items-center gap-2 rounded-[12px] bg-stone px-6 text-sm font-medium text-ink transition-colors hover:bg-stone-hover"
                  >
                    <span>See 9-Phase Roadmap</span>
                  </AppLink>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:w-[29rem]">
                {V4_SCOPE_PILLS.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 rounded-[16px] border border-hairline bg-elevated px-4 py-4 text-sm font-medium text-white"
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
