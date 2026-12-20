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
import { latestRelease } from "@/content/facts";
import { featuredDecisions } from "@/content/home";

const PILL_DOTS = ["bg-lime", "bg-studio-cyan", "bg-studio-orchid", "bg-studio-coral"] as const;

export default function HomePage() {
  const spotlight = latestRelease.spotlight;
  const FEATURED_ADRS = featuredDecisions;

  return (
    <PageLayout>
      <div className="flex w-full flex-col">
        <HeroSection />
        <ShowcaseSection />
        <EditorialStatementBand />
        <CapabilitiesSection />
        <SecuritySection />

        <ScrollScrubBand yOffset={24} initialScale={0.99} scrub={0.8}>
          <section className="relative w-full overflow-hidden bg-charcoal py-28 text-white md:py-40">
            <div className="mx-auto w-full max-w-[96rem] px-6 sm:px-10 lg:px-16">
              <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
                <div className="max-w-3xl">
                  <span className="font-mono text-sm font-semibold uppercase tracking-[0.18em] text-lime">
                    Architecture and engineering
                  </span>
                  <h2 className="mt-6 font-display text-5xl font-bold leading-[1.02] tracking-[-0.03em] text-white sm:text-7xl">
                    Built carefully, <span className="italic font-semibold">and written down.</span>
                  </h2>
                  <p className="mt-8 max-w-2xl text-lg leading-[1.7] text-[#C4C4C4] sm:text-xl sm:leading-[1.7]">
                    A Go modular monolith, PostgreSQL 18 UUIDv7 keys, OpenBao dynamic secrets and an append-only audit
                    log. Every decision is written down.
                  </p>
                </div>
                <AppLink
                  href="/architecture"
                  className="inline-flex h-14 shrink-0 items-center gap-2.5 rounded-[14px] bg-lime px-8 text-base font-semibold text-ink transition-colors hover:bg-lime-hover"
                >
                  <span>Explore the architecture</span>
                  <ArrowUpRight className="size-5" />
                </AppLink>
              </div>

              <StaggeredContainer
                selector="[data-home-adr]"
                stagger={0.1}
                scrub={0.75}
                className="mt-20 grid gap-6 md:grid-cols-2 lg:gap-8"
              >
                {FEATURED_ADRS.map((adr) => (
                  <AppLink
                    key={adr.id}
                    href="/architecture#adrs"
                    data-home-adr
                    className="group flex flex-col gap-8 rounded-[28px] border border-hairline bg-elevated p-10 transition-colors hover:border-muted lg:p-12"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-sm font-semibold text-lime">{adr.id}</span>
                      <span className="inline-flex h-8 items-center rounded-full border border-hairline px-4 text-sm font-medium text-[#D8D8D8]">
                        {adr.tag}
                      </span>
                    </div>
                    <div>
                      <h3 className="flex items-start justify-between gap-4 font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
                        <span>{adr.title}</span>
                        <ArrowRight className="mt-2 size-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1.5" />
                      </h3>
                      <p className="mt-4 text-base leading-[1.75] text-[#C4C4C4]">{adr.summary}</p>
                    </div>
                  </AppLink>
                ))}
              </StaggeredContainer>
            </div>
          </section>
        </ScrollScrubBand>

        <ScrollScrubBand yOffset={24} initialScale={0.99} scrub={0.8}>
          <section className="relative w-full overflow-hidden bg-void py-28 text-white md:py-40">
            <div className="mx-auto grid w-full max-w-[96rem] gap-16 px-6 sm:px-10 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-24 lg:px-16">
              <div className="max-w-2xl">
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center rounded-full bg-lime px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-ink">
                    Shipped
                  </span>
                  <span className="font-mono text-sm font-semibold uppercase tracking-[0.14em] text-[#C4C4C4]">
                    Phase {latestRelease.phase} is live
                  </span>
                </div>
                <h2 className="mt-8 font-display text-5xl font-bold leading-[1.04] tracking-[-0.03em] text-white sm:text-6xl">
                  {spotlight ? spotlight.headline : `v${latestRelease.version}:`}{" "}
                  <span className="italic font-semibold text-lime">{spotlight ? spotlight.emphasis : latestRelease.label}</span>
                </h2>
                <p className="mt-8 text-lg leading-[1.75] text-[#C4C4C4]">{spotlight ? spotlight.body : latestRelease.summary}</p>

                <div className="mt-12 flex flex-wrap items-center gap-4">
                  <AppLink
                    href="/releases"
                    className="inline-flex h-14 items-center gap-2.5 rounded-[14px] bg-lime px-8 text-base font-semibold text-ink transition-colors hover:bg-lime-hover"
                  >
                    <span>View release notes</span>
                    <ArrowUpRight className="size-5" />
                  </AppLink>
                  <AppLink
                    href="/roadmap"
                    className="inline-flex h-14 items-center gap-2 rounded-[14px] bg-stone px-8 text-base font-medium text-ink transition-colors hover:bg-stone-hover"
                  >
                    <span>See the roadmap</span>
                  </AppLink>
                </div>
              </div>

              <div className="grid gap-4">
                {(spotlight?.pills ?? []).map((label, index) => (
                  <div
                    key={label}
                    className="flex items-center gap-5 rounded-[20px] border border-hairline bg-elevated px-8 py-7 text-lg font-medium text-white"
                  >
                    <span className={`size-3 shrink-0 rounded-full ${PILL_DOTS[index % PILL_DOTS.length]}`} />
                    <span>{label}</span>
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
