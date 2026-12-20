import { architectureDecisions, boundedContexts } from "./architecture";
import { releases } from "./release-notes";
import { roadmapPhases } from "./roadmap";

/**
 * CONTENT INTEGRITY CHECKS. Runs when the site builds and in dev, so a mistake in the content
 * fails loudly with a message that says exactly what to fix, instead of shipping a broken page.
 */
export function findContentProblems(): string[] {
  const problems: string[] = [];

  roadmapPhases.forEach((phase, index) => {
    if (phase.phase !== index + 1) {
      problems.push(`roadmap: entry ${index + 1} has phase ${phase.phase}. Phases must be numbered 1, 2, 3 with no gaps.`);
    }
  });

  const livePhaseNumbers = new Set(roadmapPhases.filter((p) => p.status === "live").map((p) => p.phase));
  const seenReleasePhases = new Set<number>();

  releases.forEach((release, index) => {
    if (seenReleasePhases.has(release.phase)) {
      problems.push(`releases: phase ${release.phase} appears more than once.`);
    }
    seenReleasePhases.add(release.phase);

    if (!livePhaseNumbers.has(release.phase)) {
      problems.push(`releases: v${release.version} is for phase ${release.phase}, but that phase is not "live" in roadmap.ts.`);
    }
    if (!release.version.startsWith(`${release.phase}.`)) {
      problems.push(`releases: version ${release.version} should start with "${release.phase}." to match its phase.`);
    }
    const previous = releases[index - 1];
    if (previous && previous.phase <= release.phase) {
      problems.push(`releases: the registry must list releases newest first (phase ${release.phase} comes after phase ${previous.phase}).`);
    }
    release.subPhases.forEach((sub) => {
      if (!sub.code.startsWith(`Sub-Phase ${release.phase}.`)) {
        problems.push(`releases: "${sub.code}" in v${release.version} should start with "Sub-Phase ${release.phase}.".`);
      }
    });
  });

  livePhaseNumbers.forEach((phase) => {
    if (!seenReleasePhases.has(phase)) {
      problems.push(`roadmap: phase ${phase} is "live" but has no release in release-notes.ts.`);
    }
  });

  const decisionIds = new Set<string>();
  architectureDecisions.forEach((adr, index) => {
    const expected = `ADR-${String(index + 1).padStart(3, "0")}`;
    if (adr.id !== expected) {
      problems.push(`architecture: decision ${index + 1} is "${adr.id}" but should be "${expected}". Keep ADR numbers in order with no gaps.`);
    }
    decisionIds.add(adr.id);
    const phaseNumber = Number(adr.phase.replace("Phase ", ""));
    if (!roadmapPhases.some((p) => p.phase === phaseNumber)) {
      problems.push(`architecture: ${adr.id} uses "${adr.phase}", which is not in roadmap.ts.`);
    }
  });

  releases.forEach((release) => {
    release.adrs?.forEach((adr) => {
      if (!decisionIds.has(adr.id)) {
        problems.push(`releases: v${release.version} lists ${adr.id}, which is missing from architecture.ts.`);
      }
    });
  });

  boundedContexts.forEach((context) => {
    const phaseNumber = Number(context.phase.replace("Phase ", ""));
    if (!roadmapPhases.some((p) => p.phase === phaseNumber)) {
      problems.push(`architecture: context "${context.name}" uses "${context.phase}", which is not in roadmap.ts.`);
    }
  });

  return problems;
}

export function assertContentIntegrity(): void {
  const problems = findContentProblems();
  if (problems.length > 0) {
    throw new Error(`Content problems found (see CONTENT.md):\n- ${problems.join("\n- ")}`);
  }
}
