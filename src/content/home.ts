/**
 * HOME PAGE EDITORIAL COPY. Hand-written highlights that only the home page uses.
 * Everything else on the home page (latest release band, counts) is derived from the other content files.
 */

export interface FeaturedDecision {
  readonly id: string;
  readonly tag: string;
  readonly title: string;
  readonly summary: string;
}

/** Four decisions shown on the home page. Link text points at the architecture page. */
export const featuredDecisions: readonly FeaturedDecision[] = [
  {
    id: "ADR-031 / 032",
    tag: "Phase 4 CLI",
    title: "Fast config updates, no .env files",
    summary:
      "One bundle endpoint answers 304 Not Modified before OpenBao is even called, and iconfigly run keeps secrets in memory.",
  },
  {
    id: "ADR-034 / 035",
    tag: "Fleet tracking",
    title: "Catching drift without flooding the API",
    summary:
      "Drift checks cover config, resources and secrets together, and random jitter keeps every instance from polling at once.",
  },
  {
    id: "ADR-037 / 038",
    tag: "SDKs",
    title: "SDKs for JS, Go and Spring Boot",
    summary:
      "Node.js and Go SDKs with no dependencies, plus a Java 21 Spring Boot starter that fills your @Value settings automatically.",
  },
  {
    id: "ADR-023 / 030",
    tag: "OpenBao",
    title: "Short-lived logins, no leaked passwords",
    summary:
      "Temporary OpenBao PostgreSQL roles disappear when they expire, and passwords are scrubbed from logs, JSON and audit rows.",
  },
];
