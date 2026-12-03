import type { ReleaseVersion } from "@/domain/release";

export const v1ReleaseNotes: ReleaseVersion = {
  version: "1.0.0",
  title: "Foundation, Microservice Catalog, Scoped RBAC & Immutable Audit",
  label: "General Availability",
  status: "shipped",
  releaseDate: "November 2026",
  summary:
    "The initial production release of iconfigly establishes the foundational developer control plane. It delivers a self-hosted, modular monolith API in Go, an enterprise Next.js console, multi-tier environment topology, granular hierarchical access control, and a tamper-evident audit ledger.",
  metrics: [
    { value: "10 / 10", label: "Sub-Phases Verified" },
    { value: "20 Packages", label: "Go Modular Monolith" },
    { value: "15 Tables", label: "PostgreSQL 18 UUIDv7" },
    { value: "100%", label: "Integration & E2E Pass" },
  ],
  highlights: [
    "Zero-Cloud-Cost Local Stack: PostgreSQL 18, Go 1.27.2 API, and Next.js 16.4.5 in Docker Compose",
    "Go Standard Library net/http Router: High-throughput routing with sub-millisecond response latency",
    "PostgreSQL 18 Native uuidv7(): Time-ordered primary keys eliminating B-tree index page splits",
    "Multi-Tier Topology: DEV, QA, UAT, and PROD environments with service-to-resource binding matrices",
    "Granular Scoped RBAC: Hierarchical evaluation engine with ancestor inheritance and reverse-lookup inspection",
    "Cryptographic Audit Ledger: Trigger-enforced append-only PostgreSQL table with SHA-256 hash chains",
    "Same-Origin BFF Gateway: Next.js route proxy eliminating cross-origin cookie complexity",
  ],
  subPhases: [
    {
      id: "sub-1.0",
      code: "Sub-Phase 1.0",
      title: "Containerized Infrastructure & Environment Bootstrap",
      scope: "iconfigly-infra",
      deliverable:
        "Docker Compose orchestration with healthcheck-gated PostgreSQL 18, Go 1.27.2 API server, Next.js web console, golang-migrate runner, and persistent volume topology.",
    },
    {
      id: "sub-1.1",
      code: "Sub-Phase 1.1",
      title: "Core Go API Engine & Clean Architecture Bootstrap",
      scope: "iconfigly-api",
      deliverable:
        "Go Modular Monolith skeleton adhering to Clean Architecture with strict package boundaries in internal/, implicit interface contracts, and standard library net/http routing.",
    },
    {
      id: "sub-1.2",
      code: "Sub-Phase 1.2",
      title: "Shared Kernel, Middleware & RFC 9457 Problem Details",
      scope: "iconfigly-api/internal/shared",
      deliverable:
        "Standardized RFC 7807 / 9457 error serialization, contextual deadline propagation, structured logger, and atomic transaction manager abstraction.",
    },
    {
      id: "sub-1.3",
      code: "Sub-Phase 1.3",
      title: "Relational Data Model & PostgreSQL Migrations",
      scope: "iconfigly-api/migrations",
      deliverable:
        "Fifteen relational tables with UUIDv7 primary keys, check constraints, foreign keys with cascade policies, and pgxpool thread-safe connection pooling.",
    },
    {
      id: "sub-1.4",
      code: "Sub-Phase 1.4",
      title: "Organization & Identity Bounded Contexts",
      scope: "iconfigly-api/internal/{organization,user,auth}",
      deliverable:
        "Multi-tenant tenant isolation, Argon2id password hashing, revocable server-side PostgreSQL sessions with sliding expiration, HttpOnly cookies, and prefix-indexed PATs.",
    },
    {
      id: "sub-1.5",
      code: "Sub-Phase 1.5",
      title: "Team Bounded Context & Member Rosters",
      scope: "iconfigly-api/internal/team",
      deliverable:
        "Collaborative team aggregates, member rosters with LEAD and MEMBER roles, and team-level permission inheritance.",
    },
    {
      id: "sub-1.6",
      code: "Sub-Phase 1.6",
      title: "Service & Infrastructure Resource Catalog",
      scope: "iconfigly-api/internal/{project,environment,service,resource,binding}",
      deliverable:
        "Cross-environment catalog supporting DEV, QA, UAT, PROD lifecycle tiers, cloud infrastructure resources (Postgres, Redis, Kafka, S3, APIs), and many-to-many binding matrices.",
    },
    {
      id: "sub-1.7",
      code: "Sub-Phase 1.7",
      title: "Scoped Hierarchical RBAC & Who-Has-Access Engine",
      scope: "iconfigly-api/internal/access",
      deliverable:
        "Hierarchical authorization engine evaluating Org -> Project -> Environment -> Resource scope trees with ancestor inheritance and reverse-lookup permission inspection.",
    },
    {
      id: "sub-1.8",
      code: "Sub-Phase 1.8",
      title: "Cryptographically Chained Immutable Audit Trail",
      scope: "iconfigly-api/internal/audit",
      deliverable:
        "Append-only PostgreSQL triggers blocking UPDATE and DELETE mutations, SHA-256 hash chains linking each event to its predecessor, and verification endpoints.",
    },
    {
      id: "sub-1.9",
      code: "Sub-Phase 1.9",
      title: "Next.js 16 Developer Control Plane Console",
      scope: "iconfigly-web",
      deliverable:
        "Production dashboard with App Router, Turbopack, Tailwind CSS v4, Lucide React, Shadcn UI primitives, responsive navigation, and same-origin BFF proxying.",
    },
    {
      id: "sub-1.10",
      code: "Sub-Phase 1.10",
      title: "Comprehensive Test Suites & CI Verification",
      scope: "All Repositories",
      deliverable:
        "Complete automated test coverage: Go unit tests, PostgreSQL integration tests, Playwright end-to-end user workflows, and GitHub Actions CI pipelines.",
    },
  ],
};

export const v2DevelopmentMilestone: ReleaseVersion = {
  version: "2.0.0",
  title:
    "Change-Safety Core, Blast-Radius Impact Analysis, Approvals, Temporary Access & Transactional Outbox",
  label: "In Active Development",
  status: "in_progress",
  releaseDate: "Target: Q1 2027",
  summary:
    "Phase 2 transforms iconfigly from a static catalog and RBAC foundation into an active Change-Safety and Access Governance Control Plane. Engineering teams can manage immutable versioned configurations with key-level diffs and forward-only 1-click rollbacks, register external secret pointers (secret_refs), compute exact Blast-Radius Impact across direct and transitive microservice dependencies, enforce multi-approver Separation of Duties, grant time-boxed temporary access leases, and deliver reliable notifications via an atomic PostgreSQL Transactional Outbox.",
  metrics: [
    { value: "11 Sub-Phases", label: "Sub-Phase 2.0 – 2.10 Blueprint" },
    { value: "+8 Go Packages", label: "6 Contexts + SecretProvider + Worker" },
    { value: "+9 Tables", label: "Migrations 000010 – 000015" },
    { value: "24 Endpoints", label: "10 New ADRs (ADR-013 – ADR-022)" },
  ],
  highlights: [
    "Versioned Configuration Core & Diffs: Immutable config_items and config_versions with sensitive-key guardrails, UAT vs PROD comparison matrix, and forward-only 1-click rollbacks (ADR-015)",
    "Secret References & Hexagonal Provider: openbao:// URI pointers (secret_refs) via SecretProvider port and deterministic MockProvider adapter—zero raw secrets in PostgreSQL (ADR-013, ADR-014)",
    "Blast-Radius Impact Analysis: PostgreSQL WITH RECURSIVE CTE (depth <= 5, cycle prevention) traversing service_resource_bindings and service_dependencies with LOW to CRITICAL risk scoring (ADR-016)",
    "Multi-Approver Change Governance: Deterministic 9-state ChangeRequest machine with Idempotency-Key deduplication, CRITICAL-risk quorum elevation, and Separation of Duties (approver != requester, ADR-017)",
    "Time-Boxed Temporary Access Leases: Self-service access_requests (15m–24h) backed by role_bindings.expires_at for microsecond-accurate authorization cutoff and automated ExpiryWorker cleanup",
    "Transactional Outbox & Multi-Channel Delivery: Atomic outbox_events worker (FOR UPDATE SKIP LOCKED) dispatching In-App inbox alerts, Mailpit SMTP emails, and AES-256-GCM encrypted HMAC-SHA256 webhooks",
  ],
  subPhases: [
    {
      id: "sub-2.0",
      code: "Sub-Phase 2.0",
      title: "Infrastructure Additions (Mailpit) & Shared Kernel Envelope Encryption",
      scope: "iconfigly-infra & internal/shared",
      deliverable:
        "Adds axllent/mailpit:v1.22 (Web UI :8025, SMTP :1025) to Docker Compose, SMTP & worker config defaults, AES-256-GCM EnvelopeCipher (internal/shared/crypto/envelope.go) for webhook secrets, and Idempotency-Key validation.",
    },
    {
      id: "sub-2.1",
      code: "Sub-Phase 2.1",
      title: "Relational Data Model & Database Migrations (000010–000015)",
      scope: "iconfigly-api/migrations",
      deliverable:
        "Adds 9 PostgreSQL 18 tables across 6 migration pairs: config_items, config_versions, secret_refs, change_requests, approvals, access_requests, notification_rules, notifications, and outbox_events with partial polling indexes.",
    },
    {
      id: "sub-2.2",
      code: "Sub-Phase 2.2",
      title: "Versioned Configuration Bounded Context",
      scope: "iconfigly-api/internal/configitem",
      deliverable:
        "Immutable append-only config_versions ledger, sensitive key-name rejection (redirecting passwords/tokens to SecretRef), typed value validation (STRING, NUMBER, BOOLEAN, JSON), snapshot/environment diffing, and forward-only rollbacks.",
    },
    {
      id: "sub-2.3",
      code: "Sub-Phase 2.3",
      title: "Secret References & Hexagonal Provider Port/Adapter",
      scope: "iconfigly-api/internal/{secretref,secretprovider}",
      deliverable:
        "Defines the SecretProvider port interface (ValidateRef, ResolveSecret, RotateSecret, IssueDynamicLease, RevokeLease) with thread-safe MockProvider, openbao:// URI validation, and RBAC-audited secretref.resolve workflows.",
    },
    {
      id: "sub-2.4",
      code: "Sub-Phase 2.4",
      title: "Blast-Radius Impact Analysis Bounded Context",
      scope: "iconfigly-api/internal/impact",
      deliverable:
        "Single round-trip PostgreSQL WITH RECURSIVE CTE traversal (max depth 5 with visited UUID[] cycle prevention) over direct bindings and upstream service callers, team aggregation, and deterministic RiskScore calculation.",
    },
    {
      id: "sub-2.5",
      code: "Sub-Phase 2.5",
      title: "Change Request & Multi-Approver Governance",
      scope: "iconfigly-api/internal/{change,approval}",
      deliverable:
        "Nine-state ChangeRequest state machine (DRAFT -> PENDING_APPROVAL -> APPROVED -> APPLYING -> APPLIED -> ROLLED_BACK) with live impact snapshots, Idempotency-Key support, no self-approval invariant, and CRITICAL-risk quorum elevation.",
    },
    {
      id: "sub-2.6",
      code: "Sub-Phase 2.6",
      title: "Time-Boxed Temporary Access Bounded Context",
      scope: "iconfigly-api/internal/access",
      deliverable:
        "Time-boxed access_requests (15–1440 min) creating expiring role_bindings rows with zero-lag SQL expiration, Separation-of-Duties approval review, immediate admin revocation, and Phase 2 RBAC permission verbs.",
    },
    {
      id: "sub-2.7",
      code: "Sub-Phase 2.7",
      title: "Transactional Outbox, Background Workers & Notification Engine",
      scope: "iconfigly-api/internal/{notification,worker}",
      deliverable:
        "Atomic outbox_events claimed via FOR UPDATE SKIP LOCKED with 5s × 2^attempts exponential backoff, automatic blast-radius team + custom rule routing, In-App inbox, Mailpit SMTP emails, HMAC-SHA256 webhooks, and ExpiryWorker.",
    },
    {
      id: "sub-2.8",
      code: "Sub-Phase 2.8",
      title: "Server Wiring & Dual-Mode Worker Orchestration",
      scope: "iconfigly-api/cmd/{server,worker} & internal/server",
      deliverable:
        "Runs OutboxWorker and ExpiryWorker as embedded goroutines in cmd/server (ICONFIGLY_RUN_EMBEDDED_WORKER=true) for lightweight local dev alongside a standalone cmd/worker entrypoint for scaled deployments.",
    },
    {
      id: "sub-2.9",
      code: "Sub-Phase 2.9",
      title: "Next.js Web Dashboard Architecture & Phase 2 Console UI",
      scope: "iconfigly-web/src",
      deliverable:
        "Delivers Config Manager & Side-by-Side Diff/Environment Comparator, Interactive Change Request Wizard with live BlastRadiusImpactCard, Approval Quorum Timeline, Temp Access Lease Countdown UI, and Notification Center + Rules.",
    },
    {
      id: "sub-2.10",
      code: "Sub-Phase 2.10",
      title: "Phase 2 REST API Catalog & Comprehensive Verification Suite",
      scope: "All Active Repositories",
      deliverable:
        "Exposes 24 new REST endpoints in openapi.yaml and verifies AES-256-GCM crypto, config diffs, recursive CTE impact scoring, state transitions, concurrent PostgreSQL workers, and Playwright E2E flows with Mailpit.",
    },
  ],
  adrs: [
    {
      id: "ADR-013",
      area: "Config vs. Secret Separation",
      decision: "Distinct config_items (Versioned Values) vs. secret_refs (URI Pointers)",
      rationale:
        "Non-secret settings benefit from inline PostgreSQL diffing, while storing only openbao:// URI pointers eliminates database secret-leak blast radius.",
    },
    {
      id: "ADR-014",
      area: "Secret Engine Decoupling",
      decision: "Hexagonal Port & Adapter (SecretProvider Interface + MockProvider)",
      rationale:
        "Decouples Change Request and rotation workflows from vendor HTTP calls so Phase 2 tests deterministically before OpenBao arrives in Phase 3.",
    },
    {
      id: "ADR-015",
      area: "Immutable Rollback Semantics",
      decision: "Forward-Only Version Append (Rollback v15 -> v14 creates v16)",
      rationale:
        "Preserves a 100% immutable ledger and monotonic version history linked to the rollback Change Request and audit trail.",
    },
    {
      id: "ADR-016",
      area: "Impact Graph Traversal",
      decision: "PostgreSQL WITH RECURSIVE CTE with Cycle Prevention (Depth <= 5)",
      rationale:
        "Computes direct bindings and transitive upstream callers in a single sub-5ms database round-trip using a visited UUID[] path guard.",
    },
    {
      id: "ADR-017",
      area: "Separation of Duties",
      decision: "Domain Invariant Prohibiting Self-Approval (approver_user_id != requested_by)",
      rationale:
        "Enforced in both Domain and Application layers (HTTP 403) so peer review cannot be bypassed even by super admins in multi-user orgs.",
    },
    {
      id: "ADR-018",
      area: "Idempotent Mutations",
      decision: "Idempotency-Key Header Stored on change_requests",
      rationale:
        "Prevents duplicate pending Change Requests and noisy team alerts on network retries or accidental double-clicks.",
    },
    {
      id: "ADR-019",
      area: "Asynchronous Event Delivery",
      decision: "PostgreSQL Transactional Outbox (outbox_events + FOR UPDATE SKIP LOCKED)",
      rationale:
        "Commits domain mutations, audit_logs, and outbox_events in one TxManager.WithTx transaction for at-least-once delivery without Redis or Kafka.",
    },
    {
      id: "ADR-020",
      area: "Worker Deployment Model",
      decision: "Unified Worker Engine Runnable In-Process or Standalone",
      rationale:
        "Runs embedded in cmd/server during local development to conserve memory while offering cmd/worker for dedicated production worker replicas.",
    },
    {
      id: "ADR-021",
      area: "Stored Credential Protection",
      decision: "AES-256-GCM Envelope Encryption (EnvelopeCipher)",
      rationale:
        "Encrypts webhook signing secrets at rest with random 12-byte nonces and ICONFIGLY_MASTER_KEY so workers can compute HMAC-SHA256 signatures safely.",
    },
    {
      id: "ADR-022",
      area: "Local Email Verification",
      decision: "Mailpit (axllent/mailpit:v1.22) in Docker Compose",
      rationale:
        "Provides zero-cost local SMTP capture (port 1025) and a web/REST inbox (port 8025) for E2E notification verification.",
    },
  ],
  repositories: [
    {
      repo: "iconfigly-infra",
      status: "Active",
      role: "Adds local Mailpit SMTP & web catcher container (ports 8025 / 1025) and injects worker & SMTP environment variables.",
    },
    {
      repo: "iconfigly-api",
      status: "Active",
      role: "Adds migrations 000010–000015, 6 bounded contexts, SecretProvider port/adapter, worker engine, and cmd/worker entrypoint.",
    },
    {
      repo: "iconfigly-web",
      status: "Active",
      role: "Adds Config Diff & Rollback UI, Change Request Wizard with live Blast-Radius Preview, Approval Inbox, Temp Leases, and Notification Center.",
    },
    {
      repo: "iconfigly-docs",
      status: "Active",
      role: "Maintains the Phase 2 Engineering Blueprint, ADR specifications, and updated platform release documentation.",
    },
  ],
  endpointGroups: [
    {
      group: "Versioned Configurations",
      basePath: "/api/v1/projects/{projectID}/configs",
      endpoints: [
        "GET /configs",
        "GET /configs/{configItemID}/versions",
        "GET /configs/compare",
      ],
    },
    {
      group: "Secret References",
      basePath: "/api/v1/projects/{projectID}/secret-refs",
      endpoints: [
        "GET /secret-refs",
        "POST /secret-refs",
        "POST /secret-refs/{secretRefID}/resolve",
      ],
    },
    {
      group: "Change Requests & Blast Radius",
      basePath: "/api/v1/projects/{projectID}/change-requests",
      endpoints: [
        "POST /change-requests/preview-impact",
        "GET /change-requests",
        "POST /change-requests",
        "GET /change-requests/{changeID}",
        "POST /change-requests/{changeID}/decisions",
        "POST /change-requests/{changeID}/apply",
        "POST /change-requests/{changeID}/rollback",
        "POST /change-requests/{changeID}/cancel",
      ],
    },
    {
      group: "Temporary Access Leases",
      basePath: "/api/v1/projects/{projectID}/access-requests",
      endpoints: [
        "GET /access-requests",
        "POST /access-requests",
        "POST /access-requests/{reqID}/review",
        "POST /access-requests/{reqID}/revoke",
      ],
    },
    {
      group: "Notifications & Routing Rules",
      basePath: "/api/v1/notifications & /notification-rules",
      endpoints: [
        "GET /notification-rules",
        "POST /notification-rules",
        "DELETE /notification-rules/{ruleID}",
        "GET /api/v1/notifications",
        "PATCH /api/v1/notifications/{notificationID}/read",
        "POST /api/v1/notifications/read-all",
      ],
    },
  ],
};
