import { isInProgressPhase, isLivePhase, type RoadmapPhase } from "@/domain/roadmap";
import type { ReleaseVersion } from "@/domain/release";
import { architectureDecisions, boundedContexts } from "./architecture";
import { releases } from "./release-notes";
import { roadmapPhases } from "./roadmap";

/**
 * DERIVED FACTS. Do not edit by hand and do not hard-code these numbers in pages.
 * Everything here is computed from ./roadmap, ./release-notes and ./architecture,
 * so adding a phase updates every page that shows a count, a range or a "next phase".
 */

export const totalPhases = roadmapPhases.length;
export const livePhases: readonly RoadmapPhase[] = roadmapPhases.filter(isLivePhase);
export const upcomingPhases: readonly RoadmapPhase[] = roadmapPhases.filter((p) => !isLivePhase(p));

/** The phase being worked on, or the first planned one. Undefined once every phase has shipped. */
export const nextPhase: RoadmapPhase | undefined = upcomingPhases.find(isInProgressPhase) ?? upcomingPhases[0];

/** The last stop on the roadmap. */
export const finalPhase: RoadmapPhase = roadmapPhases[roadmapPhases.length - 1];

/** The newest shipped release (the registry is ordered newest first). */
export const latestRelease: ReleaseVersion = releases[0];

export const adrCount = architectureDecisions.length;
export const contextCount = boundedContexts.length;

/** "ADR-031 to ADR-039" for a release, taken from the decisions it lists. */
export function adrRangeLabel(release: ReleaseVersion): string | undefined {
  const ids = release.adrs?.map((adr) => adr.id);
  if (!ids || ids.length === 0) return undefined;
  return ids.length === 1 ? ids[0] : `${ids[0]} to ${ids[ids.length - 1]}`;
}

export function releaseForPhase(phase: number): ReleaseVersion | undefined {
  return releases.find((release) => release.phase === phase);
}
