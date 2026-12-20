import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { finalPhase, latestRelease, nextPhase, totalPhases } from "@/content/facts";
import { releases } from "@/content/release-notes";
import { site } from "@/content/site";
import { PageLayout } from "@/components/layout/page-layout";
import { ReleaseSection } from "@/components/releases/release-section";
import { AppLink } from "@/components/ui/app-link";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: `Release Notes | ${site.name}`,
  description: `Changelogs for every iconfigly release, from v${releases[releases.length - 1].version} to v${latestRelease.version}: deliverables, architecture decisions and API additions.`,
};

const CONTAINER = "mx-auto w-full max-w-[84rem] px-6 sm:px-10 lg:px-16";

const TONES = ["charcoal", "void"] as const;

export default function ReleasesPage() {
  const upNextTone = TONES[releases.length % TONES.length];

  return (
    <PageLayout>
      <section className="relative w-full overflow-hidden border-b border-hairline/70 bg-void py-28 text-white md:py-40">
        <div className={`${CONTAINER} relative z-10`}>
          <span className="inline-flex items-center gap-3 rounded-full border border-hairline bg-elevated/80 px-5 py-2 text-sm text-[#D8D8D8]">
            <span className="size-2 rounded-full bg-lime" />
            Release notes
          </span>
          <h1 className="mt-10 max-w-5xl font-display text-5xl font-bold leading-[1.02] tracking-[-0.035em] text-white sm:text-7xl lg:text-[5.5rem]">
            What shipped, and <span className="italic font-semibold text-lime">when.</span>
          </h1>
          <p className="mt-10 max-w-3xl text-xl leading-[1.75] text-[#C4C4C4] sm:text-2xl sm:leading-[1.7]">
            {releases.length} milestones so far. Each release lists its deliverables, architecture decisions and REST API
            additions.
          </p>
        </div>
      </section>

      <nav
        aria-label="Releases"
        className="sticky top-24 z-40 border-b border-hairline bg-void/95 backdrop-blur-md"
      >
        <div className={`${CONTAINER} flex gap-2 overflow-x-auto py-4`}>
          {releases.map((release) => (
            <a
              key={release.version}
              href={`#v${release.version}`}
              className="shrink-0 rounded-full px-5 py-2.5 font-mono text-[15px] font-medium text-[#D8D8D8] transition-colors hover:bg-elevated hover:text-lime"
            >
              v{release.version}
            </a>
          ))}
          {nextPhase && (
            <a
              href="#up-next"
              className="shrink-0 rounded-full px-5 py-2.5 text-[15px] font-medium text-[#D8D8D8] transition-colors hover:bg-elevated hover:text-lime"
            >
              Up next
            </a>
          )}
        </div>
      </nav>

      {releases.map((release, index) => (
        <ReleaseSection key={release.version} release={release} tone={TONES[index % TONES.length]} featured={index === 0} />
      ))}

      {nextPhase && (
        <section
          id="up-next"
          className={cn(
            "w-full scroll-mt-44 border-t border-hairline/70 py-28 text-white md:py-40",
            upNextTone === "void" ? "bg-void" : "bg-charcoal",
          )}
        >
          <div className={`${CONTAINER} flex flex-col gap-10`}>
            <span className="font-mono text-sm font-semibold uppercase tracking-[0.18em] text-lime">Up next</span>
            <h2 className="max-w-4xl font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-6xl">
              Phase {nextPhase.phase}: {nextPhase.title}
            </h2>
            <p className="max-w-3xl text-xl leading-[1.75] text-[#C4C4C4]">
              {nextPhase.summary}{" "}
              {nextPhase.phase < finalPhase.phase
                ? `The road continues to phase ${totalPhases}, ${finalPhase.title.toLowerCase()}.`
                : "This is the last phase on the roadmap."}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <AppLink
                href="/roadmap"
                className="inline-flex h-14 items-center gap-2.5 rounded-[14px] bg-lime px-8 text-base font-semibold text-ink transition-colors hover:bg-lime-hover"
              >
                <span>See the full roadmap</span>
                <ArrowUpRight className="size-5" />
              </AppLink>
              <AppLink
                href="/docs"
                className="inline-flex h-14 items-center rounded-[14px] bg-stone px-8 text-base font-medium text-ink transition-colors hover:bg-stone-hover"
              >
                Platform guides
              </AppLink>
            </div>
          </div>
        </section>
      )}
    </PageLayout>
  );
}
