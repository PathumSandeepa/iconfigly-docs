import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { livePhases, nextPhase, totalPhases } from "@/content/facts";
import { roadmapPhases } from "@/content/roadmap";
import { site } from "@/content/site";
import { PageLayout } from "@/components/layout/page-layout";
import { RoadmapRoad } from "@/components/roadmap/roadmap-road";
import { AppLink } from "@/components/ui/app-link";

export const metadata: Metadata = {
  title: `Roadmap | ${site.name}`,
  description: `${totalPhases} phases for iconfigly. ${livePhases.length} are live today${nextPhase ? `, and phase ${nextPhase.phase} (${nextPhase.title.toLowerCase()}) is next` : ""}.`,
};

const CONTAINER = "mx-auto w-full max-w-[72rem] px-6 sm:px-10 lg:px-16";

export default function RoadmapPage() {
  const ahead = totalPhases - livePhases.length;

  return (
    <PageLayout>
      <section className="relative w-full overflow-hidden bg-void pb-12 pt-28 text-white md:pt-40">
        <div className={`${CONTAINER} relative z-10`}>
          <h1 className="max-w-4xl font-display text-6xl font-bold leading-[0.98] tracking-[-0.035em] sm:text-8xl">
            <span className="block text-lime">{totalPhases} phases,</span>
            <span className="block text-white">one clear road ahead.</span>
          </h1>
          <p className="mt-10 max-w-xl text-xl leading-[1.75] text-[#C4C4C4]">
            {livePhases.length} of {totalPhases} phases are live today. Here is where iconfigly started and where it is
            heading next.
          </p>
          <span className="mt-10 inline-flex h-11 items-center rounded-full bg-lime px-6 text-base font-semibold text-ink">
            {livePhases.length} shipped, {ahead} to go
          </span>
        </div>
      </section>

      <section aria-label="Roadmap" className="w-full bg-void pb-8 text-white">
        <div className="pt-16 lg:pt-8">
          <RoadmapRoad phases={roadmapPhases} />
        </div>
      </section>

      <section className="w-full border-t border-hairline/70 bg-charcoal py-28 text-white md:py-40">
        <div className={`${CONTAINER} flex flex-col gap-10`}>
          <h2 className="max-w-3xl font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-6xl">
            Try the live phases <span className="italic font-semibold text-lime">today.</span>
          </h2>
          <p className="max-w-2xl text-xl leading-[1.75] text-[#C4C4C4]">
            Clone iconfigly-infra and run docker compose up -d. PostgreSQL, OpenBao, the API, the web console and these
            docs start together in about a minute.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <AppLink
              href="/docs"
              className="inline-flex h-14 items-center gap-2.5 rounded-[14px] bg-lime px-8 text-base font-semibold text-ink transition-colors hover:bg-lime-hover"
            >
              <span>Read the docs</span>
              <ArrowUpRight className="size-5" />
            </AppLink>
            <AppLink
              href={site.links.console}
              className="inline-flex h-14 items-center rounded-[14px] bg-stone px-8 text-base font-medium text-ink transition-colors hover:bg-stone-hover"
            >
              Launch console
            </AppLink>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
