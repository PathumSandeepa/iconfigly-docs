export interface SubPhaseRelease {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly scope: string;
  readonly deliverable: string;
}

export interface ReleaseMetric {
  readonly value: string;
  readonly label: string;
}

export interface ReleaseAdrSummary {
  readonly id: string;
  readonly area: string;
  readonly decision: string;
  readonly rationale: string;
}

export interface ReleaseRepoScope {
  readonly repo: string;
  readonly status: "Active" | "Dormant";
  readonly role: string;
}

export interface ReleaseEndpointGroup {
  readonly group: string;
  readonly basePath: string;
  readonly endpoints: readonly string[];
}

export interface ReleaseVersion {
  readonly version: string;
  readonly title: string;
  readonly label: string;
  readonly status: "shipped" | "in_progress" | "planned";
  readonly releaseDate: string;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly subPhases: readonly SubPhaseRelease[];
  readonly metrics?: readonly ReleaseMetric[];
  readonly adrs?: readonly ReleaseAdrSummary[];
  readonly repositories?: readonly ReleaseRepoScope[];
  readonly endpointGroups?: readonly ReleaseEndpointGroup[];
}
