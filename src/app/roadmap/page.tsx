import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { roadmapPhases } from "@/content/roadmap";
import { site } from "@/content/site";
import { isInProgressPhase, isLivePhase } from "@/domain/roadmap";
import { PageLayout } from "@/components/layout/page-layout";
import { AppLink } from "@/components/ui/app-link";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: `Roadmap | ${site.name}`,
  description:
    "The 9-phase engineering roadmap for iconfigly, from Phase 1 Foundation through Phase 4 Developer CLI and Polyglot SDKs and upcoming Kubernetes Operator.",
};

export default function RoadmapPage() {
  return (
    <PageLayout>
      <div className="relative overflow-hidden border-b border-hairline/70 bg-void py-16 text-white md:py-20">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-affinity-glow" />
        <div className="relative z-10 mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col gap-4">
            <div className="inline-flex w-fit items-center gap-2 rounded-[6px] border border-hairline bg-elevated px-3 py-1 font-mono text-xs font-semibold text-lime">
              <span>Platform Strategy</span>
              <span className="text-hairline">/</span>
              <span className="text-[#C4C4C4]">Phase 1 to Phase 9</span>
            </div>
            <h1 className="font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl">
              Multi-Phase Engineering{" "}
              <span className="italic font-semibold text-lime">Roadmap.</span>
            </h1>
            <p className="max-w-3xl text-base leading-relaxed text-[#C4C4C4] sm:text-lg">
              Phases 1 to 4 are live today with catalog governance, blast-radius safety, OpenBao secret rotation,
              dynamic SQL leases, Break-Glass review, iconfigly-cli, and Node.js, Go, and Java 21 SDKs. Phase 5
              Kubernetes Operator &amp; Helm is next.
            </p>
          </div>
        </div>
      </div>

      <div className="w-full bg-charcoal text-white">
        <div className="mx-auto max-w-[90rem] px-6 py-16 sm:px-10 lg:px-14">
          <div className="flex flex-col gap-12">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {roadmapPhases.map((phase) => {
                const live = isLivePhase(phase);
                const inProgress = isInProgressPhase(phase);

                return (
                  <div
                    key={phase.version}
                    className={cn(
                      "flex flex-col justify-between gap-4 rounded-[20px] border p-6 transition-colors",
                      live
                        ? "border-lime/50 bg-void text-white"
                        : inProgress
                          ? "border-studio-cyan/60 bg-elevated text-white"
                          : "border-hairline bg-elevated text-white hover:border-muted",
                    )}
                  >
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant={live ? "lime" : inProgress ? "ice" : "soft"} className="font-mono">
                          {phase.version}
                        </Badge>
                        <Badge variant={live ? "signal" : inProgress ? "ice" : "outline"}>
                          {live ? "Live" : inProgress ? "In Progress" : "Planned"}
                        </Badge>
                      </div>
                      <h2 className="font-display text-xl font-bold text-white">{phase.title}</h2>
                      <p className="text-sm leading-relaxed text-[#C4C4C4]">{phase.summary}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <section className="rounded-[20px] border border-lime/35 bg-void p-8 text-white md:p-10">
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-lime">
                    Phases 1 to 4 Live
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                    Deploy Your Local Control Plane Today
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#C4C4C4]">
                    Clone iconfigly-infra and run docker compose up -d to boot PostgreSQL 18, OpenBao 2.1, Mailpit, Go
                    API, Web Console, and Docs in under a minute.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <AppLink
                    href="/docs"
                    className="inline-flex h-12 items-center gap-2 rounded-[12px] bg-lime px-6 text-sm font-medium text-ink transition-colors hover:bg-lime-hover"
                  >
                    <span>Read Docs &amp; Commands</span>
                    <ArrowUpRight className="size-4" />
                  </AppLink>
                  <AppLink
                    href={site.links.console}
                    className="inline-flex h-12 items-center gap-2 rounded-[12px] bg-stone px-6 text-sm font-medium text-ink transition-colors hover:bg-stone-hover"
                  >
                    <span>Launch Console</span>
                  </AppLink>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
