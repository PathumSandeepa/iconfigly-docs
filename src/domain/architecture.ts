export type AdrPhase = "Phase 1" | "Phase 2" | "Phase 3" | "Phase 4";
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
  readonly category:
    | "Core"
    | "Catalog"
    | "Governance"
    | "Change Safety"
    | "Secrets Engine"
    | "Runtime & Fleet"
    | "Shared";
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
