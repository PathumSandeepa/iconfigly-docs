import type { RoadmapPhase } from "@/domain/roadmap";

export const roadmapPhases: readonly RoadmapPhase[] = [
  {
    version: "v1",
    title: "Foundation Core",
    summary:
      "Go modular monolith, multi-environment service and resource catalog, scoped RBAC engine, and SHA-256 hash-chained audit ledger.",
    status: "live",
  },
  {
    version: "v2",
    title: "Change Safety & Impact",
    summary:
      "Graph-based blast-radius impact analysis, versioned key-value configs, multi-approver governance, temporary access leases, and transactional outbox notifications.",
    status: "live",
  },
  {
    version: "v3",
    title: "Secrets Engine & Dynamic Leases",
    summary:
      "OpenBao KV v2 secret rotation, ephemeral PostgreSQL credential leases with automatic revocation, emergency break-glass access with post-incident review, and type-level log redaction.",
    status: "live",
  },
  {
    version: "v4",
    title: "Developer CLI & Polyglot SDKs",
    summary:
      "Go CLI (iconfigly-cli), Node.js/TypeScript (iconfigly-sdk-js), Go (iconfigly-sdk-go), and Java 21 / Spring Boot 3.4 (iconfigly-sdk-ja) SDKs with ETag bundle caching, live rollout convergence, and drift detection.",
    status: "live",
  },
  {
    version: "v5",
    title: "Kubernetes Operator & Helm",
    summary:
      "Kubernetes deployment via Helm and kind, cluster workload state inspector, and the iconfigly-operator controller.",
    status: "planned",
  },
  {
    version: "v6",
    title: "Enterprise Identity & GitOps",
    summary:
      "SAML and OIDC SSO, GitHub repository and CI/CD sync, Argo CD GitOps correlation, and Slack / Teams notifications.",
    status: "planned",
  },
  {
    version: "v7",
    title: "Production Observability & Hardening",
    summary:
      "Prometheus metrics, OpenTelemetry distributed tracing, Grafana operational dashboards, disaster recovery runbooks, and k6 load tests.",
    status: "planned",
  },
  {
    version: "v8",
    title: "Open-Source Launch & Packaging",
    summary:
      "Multi-arch GHCR container distribution, GoReleaser artifacts, OCI Helm registries, interactive demo sandbox, and SLSA supply-chain signing.",
    status: "planned",
  },
  {
    version: "v9",
    title: "Policy Engine & Incident Lock-Down",
    summary:
      "Policy-as-code governance rules, scheduled change-freeze windows, one-click incident lock-down mode, and guided troubleshooting.",
    status: "planned",
  },
];
