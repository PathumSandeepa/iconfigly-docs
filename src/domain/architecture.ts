/** "Phase 5", "Phase 6" and so on. Must match a phase number in content/roadmap.ts. */
export type AdrPhase = `Phase ${number}`;

/**
 * Grouping used by the decision filter. To add a new category, add it here,
 * then add its label to `adrCategoryLabels` in content/architecture.ts (TypeScript will remind you).
 */
export type AdrCategory =
  | "core"
  | "security"
  | "change-safety"
  | "secrets-engine"
  | "runtime-sdks";

export interface ArchitectureDecision {
  readonly id: string;
  readonly phase: AdrPhase;
  readonly category: AdrCategory;
  readonly area: string;
  readonly decision: string;
  readonly rationale: string;
  readonly alternative: string;
}

export interface BoundedContextInfo {
  readonly name: string;
  readonly pkg: string;
  readonly category: string;
  readonly phase: AdrPhase;
  readonly summary: string;
  readonly keyArtifacts: readonly string[];
}

export interface DddLayerSpec {
  readonly step: string;
  readonly name: string;
  readonly files: string;
  readonly rule: string;
  readonly summary: string;
  readonly tone: "signal" | "amber" | "ink" | "mint";
}

export interface LifecycleStep {
  readonly step: string;
  readonly actor: string;
  readonly action: string;
  readonly detail: string;
}

export interface SecurityControlSpec {
  readonly title: string;
  readonly mechanism: string;
  readonly summary: string;
  readonly tone: "signal" | "amber" | "ink" | "mint";
}

export interface VerificationGateSpec {
  readonly label: string;
  readonly command: string;
  readonly scope: string;
  readonly tone: "signal" | "amber" | "ink" | "mint";
}
