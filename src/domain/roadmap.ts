export type RoadmapStatus = "live" | "in_progress" | "planned";

/**
 * One stop on the roadmap. Phases are numbered 1..N with no gaps.
 * The `title` and `summary` are shown publicly, so write them in plain language.
 */
export interface RoadmapPhase {
  readonly phase: number;
  readonly title: string;
  readonly summary: string;
  readonly status: RoadmapStatus;
}

export function isLivePhase(phase: RoadmapPhase): boolean {
  return phase.status === "live";
}

export function isInProgressPhase(phase: RoadmapPhase): boolean {
  return phase.status === "in_progress";
}

export function phaseLabel(phase: RoadmapPhase): string {
  return `v${phase.phase}`;
}
