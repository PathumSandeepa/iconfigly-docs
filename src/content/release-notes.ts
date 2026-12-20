import type { ReleaseVersion } from "@/domain/release";

export const v4ReleaseNotes: ReleaseVersion = {
  phase: 4,
  version: "4.0.0",
  spotlight: {
    headline: "v4.0: CLI, SDKs and",
    emphasis: "live rollout tracking.",
    body: "Inject OpenBao secrets into process memory with iconfigly-cli, drop in the Node.js, Go or Java 21 SDK, and watch every instance catch up to the latest config.",
    pills: [
      "Developer CLI",
      "JS, Go and Java 21 SDKs",
      "Fast, cached config updates",
      "Live rollout tracking",
    ],
  },
  title:
    "Developer CLI, SDKs for Node.js, Go and Java, ETag Config Bundles & Live Rollout Tracking",
  label: "General Availability",
  status: "shipped",
  releaseDate: "December 2026",
  summary:
    "Phase 4 delivers live configuration and secret consumption across terminals and running microservices. Teams use iconfigly-cli for zero-disk process injection (iconfigly run) alongside zero-dependency Node.js, Go, and Java 21 / Spring Boot 3.4 SDKs with SHA-256 ETag caching (304 Not Modified), jittered instance heartbeats, live Rollout Progress Bars, and stale-instance drift alerts.",
  metrics: [
    { value: "10 / 10", label: "Sub-Phases Verified (4.0 to 4.9)" },
    { value: "9 New ADRs", label: "ADR-031 to ADR-039" },
    { value: "Migrations 18-19", label: "instance_heartbeats & service_rollouts" },
    { value: "8 Active Repos", label: "CLI + JS, Go & Java SDKs" },
  ],
  highlights: [
    "One Runtime Bundle & ETag Caching: A single GET /api/v1/runtime/bundle endpoint assembles config_items, resource metadata, and OpenBao secrets, and answers 304 Not Modified before calling OpenBao (ADR-031)",
    "Zero-Disk CLI Process Injection: iconfigly-cli injects resolved runtime variables directly into child process memory via os/exec without writing .env files to disk (ADR-032, ADR-036)",
    "SDKs for Three Languages: Runtime SDKs for Node.js/TypeScript (@iconfigly/sdk), Go (iconfigly-sdk-go), and a Java 21 + Spring Boot 3.4 starter (iconfigly-sdk-ja) (ADR-037, ADR-038)",
    "Thundering-Herd Jitter & Graceful Deregistration: Every CLI/SDK instance spreads polls and heartbeats with ±15% uniform jitter and deregisters cleanly on SIGTERM/SIGINT (ADR-033, ADR-035)",
    "Drift Detection & Live Rollouts: Tracks SERVICE_CONFIG, RESOURCE_METADATA, and SECRET_REF versions per instance and shows rollouts catching up from 0/3 to 3/3 in iconfigly-web (ADR-034)",
    "Background DriftWorker Sweeper: Marks silent instances STALE after 90s, flags stalled rollouts after 10m with Transactional Outbox alerts, and prunes old heartbeats after 7 days",
    "Containerized Multi-Language CI/CD: Docker Compose tools profile (cli-dev, sdk-test) tests Go 1.27.2, Node.js 26, and Java 21 / Maven 3 without local toolchains (ADR-039)",
  ],
  subPhases: [
    {
      id: "sub-4.0",
      code: "Sub-Phase 4.0",
      title: "Migrations 000018 to 000019 & Containerized Multi-Language Toolchains",
      scope: "iconfigly-api & iconfigly-infra",
      deliverable:
        "Adds instance_heartbeats and service_rollouts PostgreSQL tables plus cli-dev and sdk-test services under Docker Compose tools profile.",
    },
    {
      id: "sub-4.1",
      code: "Sub-Phase 4.1",
      title: "Runtime Bundle Assembler & Conditional ETag Caching",
      scope: "iconfigly-api/internal/runtime",
      deliverable:
        "Computes deterministic SHA-256 VersionVector ETags, short-circuits 304 Not Modified before OpenBao lookups, normalizes flat_env keys, and enforces secretref.resolve RBAC.",
    },
    {
      id: "sub-4.2",
      code: "Sub-Phase 4.2",
      title: "Telemetry, Rollout Progress & Drift Detection Context",
      scope: "iconfigly-api/internal/{telemetry,change}",
      deliverable:
        "Ingests heartbeats and deregistrations, initializes service_rollouts on Change Request apply, evaluates drift across every version dimension, and exposes fleet & rollout endpoints.",
    },
    {
      id: "sub-4.3",
      code: "Sub-Phase 4.3",
      title: "Background Drift & Stale-Instance Sweeper Worker",
      scope: "iconfigly-api/internal/{worker,config}",
      deliverable:
        "Runs DriftWorker every 30s to mark 90s-silent instances STALE, emit WARNING/CRITICAL outbox alerts on 10m-stalled rollouts, and prune 7-day-old stale records.",
    },
    {
      id: "sub-4.4",
      code: "Sub-Phase 4.4",
      title: "Cross-Platform Developer CLI (iconfigly-cli)",
      scope: "iconfigly-cli",
      deliverable:
        "Implements Go 1.27.2 Cobra CLI with 0600 credential storage, service context, config pull/diff, access credentials, and supervised zero-disk iconfigly run execution.",
    },
    {
      id: "sub-4.5",
      code: "Sub-Phase 4.5",
      title: "Zero-Dependency Node.js & TypeScript SDK (@iconfigly/sdk)",
      scope: "iconfigly-sdk-js",
      deliverable:
        "Builds dual ESM/CJS TypeScript client using native fetch and EventEmitter with private #bundle storage, ETag polling, ±15% jittered heartbeats, and SIGTERM cleanup.",
    },
    {
      id: "sub-4.6",
      code: "Sub-Phase 4.6",
      title: "Idiomatic Go SDK (iconfigly-sdk-go)",
      scope: "iconfigly-sdk-go",
      deliverable:
        "Delivers zero-dependency Go SDK using atomic.Pointer[RuntimeBundle] swaps, context cancellation, race-tested OnUpdate callbacks, and graceful deregistration.",
    },
    {
      id: "sub-4.7",
      code: "Sub-Phase 4.7",
      title: "Java 21 LTS & Spring Boot 3.4 Starter SDK (iconfigly-sdk-ja)",
      scope: "iconfigly-sdk-ja",
      deliverable:
        "Ships two-module Maven build (iconfigly-client + iconfigly-spring-boot-starter) with EnvironmentPostProcessor, @Value key normalization, and JVM shutdown hooks.",
    },
    {
      id: "sub-4.8",
      code: "Sub-Phase 4.8",
      title: "Next.js Web Dashboard Live Fleet & Rollout UI",
      scope: "iconfigly-web",
      deliverable:
        "Adds TanStack Query 5s auto-refresh hooks, RolloutProgressBar with drifted instance inspection, FleetInstanceTable, SdkQuickStartDrawer, and Dashboard Fleet Health card.",
    },
    {
      id: "sub-4.9",
      code: "Sub-Phase 4.9",
      title: "Full Fleet, CLI, SDK & Release Verification",
      scope: "All 8 Repositories",
      deliverable:
        "Verifies phase4-rollout-and-drift Playwright E2E, live CLI zero-disk OpenBao injection, JS/Go/Java SDK 304 caching, and central v4.0.0 cross-repo release propagation.",
    },
  ],
  adrs: [
    {
      id: "ADR-031",
      area: "Runtime Bundle Protocol",
      decision: "Single Atomic GET /api/v1/runtime/bundle with SHA-256 ETag",
      rationale:
        "Delivers configs, bound resource metadata, and resolved secrets atomically while 304 Not Modified skips OpenBao calls during unchanged polls.",
    },
    {
      id: "ADR-032",
      area: "CLI Secret Injection",
      decision: "In-Memory Child Process Env Injection via os/exec",
      rationale:
        "Prevents secret leakage onto developer disks or git trees by never writing temporary .env files.",
    },
    {
      id: "ADR-033",
      area: "Instance Identity",
      decision: "Composite Key (environment_id, service_id, instance_id) + Deregister Hook",
      rationale:
        "Prevents NAT IP collisions across local containers and pods, and marks gracefully shutting-down instances DEREGISTERED so deployments never trigger false drift.",
    },
    {
      id: "ADR-034",
      area: "Drift Detection",
      decision: "Comparing Every Version Dimension Together",
      rationale:
        "Compares active ConfigVersion, ResourceVersions, and SecretVersions simultaneously so database credential rotations also trigger reload signals.",
    },
    {
      id: "ADR-035",
      area: "Thundering Herd Prevention",
      decision: "Uniform ±15% Jitter on Poll & Heartbeat Loops",
      rationale:
        "Randomizes interval sleeps across restarted service fleets to prevent synchronized API request spikes.",
    },
    {
      id: "ADR-036",
      area: "CLI Framework & Credentials",
      decision: "Go spf13/cobra + Standard net/http + 0600 Credential Store",
      rationale:
        "Compiles to a single dependency-free cross-platform binary while enforcing strict 0600 permissions on ~/.config/iconfigly/credentials.json.",
    },
    {
      id: "ADR-037",
      area: "Node.js / TypeScript SDK",
      decision: "Zero-Dependency Native fetch + EventEmitter (@iconfigly/sdk)",
      rationale:
        "Eliminates transitive runtime dependencies on Node.js 20 to 26 while supporting private #bundle storage and dual ESM/CJS builds.",
    },
    {
      id: "ADR-038",
      area: "Java & Spring Integration",
      decision: "Java 21 HttpClient Core + Spring Boot 3.4 EnvironmentPostProcessor",
      rationale:
        "Injects iConfigly runtime configs before bean initialization with automatic dot/kebab-case normalization to UPPER_SNAKE_CASE.",
    },
    {
      id: "ADR-039",
      area: "Containerized Multi-Language CI",
      decision: "Docker Compose tools Profile (cli-dev & sdk-test)",
      rationale:
        "Runs Go 1.27.2, Node.js 26, and Java 21 / Maven suites inside reproducible containers without requiring local host toolchains.",
    },
  ],
  repositories: [
    {
      repo: "iconfigly-infra",
      status: "Active",
      role: "Adds cli-dev and sdk-test services under Compose tools profile and orchestrates v4.0.0 platform releases.",
    },
    {
      repo: "iconfigly-api",
      status: "Active",
      role: "Adds migrations 000018 to 000019, internal/runtime, internal/telemetry, and background DriftWorker.",
    },
    {
      repo: "iconfigly-web",
      status: "Active",
      role: "Adds RolloutProgressBar, FleetInstanceTable, SdkQuickStartDrawer, and phase4-rollout-and-drift Playwright specs.",
    },
    {
      repo: "iconfigly-docs",
      status: "Active",
      role: "Publishes Phase 4 CLI/SDK guides, ADR-031 to ADR-039, v4.0.0 changelog, and SemVer tag sync.",
    },
    {
      repo: "iconfigly-cli",
      status: "Active",
      role: "Activated (v1.0.0): Cross-platform Go CLI providing login, service context, config pull/diff, access grants, and zero-disk iconfigly run.",
    },
    {
      repo: "iconfigly-sdk-js",
      status: "Active",
      role: "Activated (v1.0.0): Zero-dependency TypeScript / Node.js SDK (@iconfigly/sdk) with native fetch, ETag caching, and heartbeats.",
    },
    {
      repo: "iconfigly-sdk-go",
      status: "Active",
      role: "Activated (v1.0.0): Idiomatic Go 1.27 SDK using atomic.Pointer snapshots and graceful deregistration.",
    },
    {
      repo: "iconfigly-sdk-ja",
      status: "Active",
      role: "Activated (v1.0.0): Java 21 LTS HttpClient core and Spring Boot 3.4 Starter with EnvironmentPostProcessor integration.",
    },
  ],
  endpointGroups: [
    {
      group: "Runtime Bundle Delivery",
      basePath: "/api/v1/runtime",
      endpoints: ["GET /api/v1/runtime/bundle"],
    },
    {
      group: "Instance Telemetry Ingestion",
      basePath: "/api/v1/telemetry",
      endpoints: [
        "POST /api/v1/telemetry/heartbeat",
        "POST /api/v1/telemetry/deregister",
      ],
    },
    {
      group: "Fleet & Rollout Inspection",
      basePath: "/api/v1/projects/{projectID}",
      endpoints: [
        "GET /services/{serviceSlug}/fleet",
        "GET /change-requests/{changeID}/rollouts",
      ],
    },
  ],
};

export const v3ReleaseNotes: ReleaseVersion = {
  phase: 3,
  version: "3.0.0",
  title:
    "OpenBao Secret Engine, Dynamic Database Leases, Emergency Break-Glass & Zero-Leakage Guardrails",
  label: "General Availability",
  status: "shipped",
  releaseDate: "December 2026",
  summary:
    "Phase 3 connects iconfigly to OpenBao for real secret checks, KV v2 secret rotation, and short-lived PostgreSQL logins that revoke themselves. On-call engineers can also trigger time-capped Break-Glass emergency access with CRITICAL alerts and a required post-incident sign-off, while Go type-level redaction keeps secrets out of logs.",
  metrics: [
    { value: "10 / 10", label: "Sub-Phases Verified (3.0 to 3.9)" },
    { value: "8 New ADRs", label: "ADR-023 to ADR-030" },
    { value: "Migrations 16-17", label: "secret_leases & Break-Glass" },
    { value: "7 Endpoints", label: "Live OpenBao & Review API" },
  ],
  highlights: [
    "Containerized OpenBao 2.1.0 & Auto-Bootstrap: One-shot openbao-init enables KV v2 and Database Dynamic Secrets engines on docker compose up -d (ADR-023, ADR-024)",
    "Zero-Dependency OpenBao Client & ProviderRegistry: Standard net/http adapter routing OPENBAO URIs to OpenBaoProvider and MOCK URIs to MockProvider (ADR-025, ADR-026)",
    "Live Secret Verification & 32-Byte Rotation: Verify secret_refs against OpenBao and rotate KV v2 credentials atomically when a SECRET_ROTATION Change Request applies",
    "Ephemeral PostgreSQL Credential Leases: Approved DB access requests issue on-demand v-token SQL users with live TTL countdowns and zero password storage in PostgreSQL (ADR-027)",
    "Retry-Safe Automated Revocation: ExpiryWorker drops RBAC bindings immediately and retries OpenBao /v1/sys/leases/revoke on REVOCATION_FAILED rows every 30s (ADR-028)",
    "Emergency Break-Glass & Post-Incident Review: Hard 60-minute cap, mandatory incident ticket, CRITICAL notifications, and peer admin review of session audit logs (ADR-029)",
    "Type-Level Secret Redaction: redact.SecretString and recursive SanitizeMap guarantee raw passwords never appear in fmt, JSON, slog, or audit_logs (ADR-030)",
  ],
  subPhases: [
    {
      id: "sub-3.0",
      code: "Sub-Phase 3.0",
      title: "Containerized OpenBao Infrastructure & Automated Bootstrap",
      scope: "iconfigly-infra",
      deliverable:
        "Adds openbao/openbao:2.1.0 (port 8200) and openbao-init bootstrapper to compose.yaml, mounting KV v2 (secret/) and Database Dynamic Secrets (database/) with read-only and read-write PostgreSQL role templates.",
    },
    {
      id: "sub-3.1",
      code: "Sub-Phase 3.1",
      title: "Relational Data Model & Migrations (000016 to 000017)",
      scope: "iconfigly-api/migrations",
      deliverable:
        "Creates the secret_leases lifecycle table (never storing passwords), expands secret_refs with engine_type and dynamic_role_name, and adds Break-Glass and post-incident review columns to access_requests.",
    },
    {
      id: "sub-3.2",
      code: "Sub-Phase 3.2",
      title: "Zero-Leakage Secret Guardrails & Log Redaction",
      scope: "iconfigly-api/internal/shared/redact",
      deliverable:
        "Implements redact.SecretString overriding String, GoString, MarshalJSON, and LogValue to return [REDACTED], plus recursive SanitizeMap applied inside audit.Service.Record.",
    },
    {
      id: "sub-3.3",
      code: "Sub-Phase 3.3",
      title: "OpenBao Hexagonal Adapter & Multi-Provider Registry",
      scope: "iconfigly-api/internal/secretprovider",
      deliverable:
        "Builds OpenBaoProvider on standard net/http with strict timeouts, KV v2 read/rotate, dynamic DB lease issue/revoke, health Ping, and ProviderRegistry routing OPENBAO and MOCK adapters.",
    },
    {
      id: "sub-3.4",
      code: "Sub-Phase 3.4",
      title: "Live Secret Checks & KV v2 Rotation",
      scope: "iconfigly-api/internal/{secretref,change}",
      deliverable:
        "Adds POST /secret-refs/{id}/verify connectivity checks, version-pinned secret resolution, and atomic OpenBao KV v2 rotation updating secret_refs.version_hint and resources.version.",
    },
    {
      id: "sub-3.5",
      code: "Sub-Phase 3.5",
      title: "Dynamic Database Credential Leases & Automated Revocation",
      scope: "iconfigly-api/internal/{access,worker}",
      deliverable:
        "Issues on-demand ephemeral PostgreSQL users tied to ACTIVE access requests, persists secret_leases tracking, drops roles immediately on expiry or revoke, and retries REVOCATION_FAILED leases.",
    },
    {
      id: "sub-3.6",
      code: "Sub-Phase 3.6",
      title: "Emergency Break-Glass Workflow & Post-Incident Governance",
      scope: "iconfigly-api/internal/{access,notification}",
      deliverable:
        "Enforces 15 to 60 minute Break-Glass caps, incident ticket validation, per-user rate limits, immediate CRITICAL outbox alerts, session audit-window queries, and Separation-of-Duties review sign-off.",
    },
    {
      id: "sub-3.7",
      code: "Sub-Phase 3.7",
      title: "Server Wiring, Deep Readiness Probe & OpenAPI Spec",
      scope: "iconfigly-api/cmd/{server,worker} & internal/{health,server}",
      deliverable:
        "Wires OpenBaoProvider and ProviderRegistry into API and worker entrypoints, expands GET /ready to probe PostgreSQL and OpenBao concurrently within 2s, and adds GET /api/v1/integrations/status.",
    },
    {
      id: "sub-3.8",
      code: "Sub-Phase 3.8",
      title: "Phase 3 Web Console UI & Integrations Dashboard",
      scope: "iconfigly-web/src",
      deliverable:
        "Adds Verify in OpenBao actions, EphemeralCredentialModal with copy-once credentials and psql snippets, BreakGlassModal, PostIncidentReviewDrawer, and /settings/integrations live monitor.",
    },
    {
      id: "sub-3.9",
      code: "Sub-Phase 3.9",
      title: "Container Integration & Playwright E2E Verification",
      scope: "All Active Repositories",
      deliverable:
        "Verifies SecretString redaction, OpenBao contract tests, live PostgreSQL dynamic role creation and drop via ExpiryWorker, and Playwright phase3-openbao-leases.spec.ts end-to-end flows.",
    },
  ],
  adrs: [
    {
      id: "ADR-023",
      area: "External Secret Engine",
      decision: "OpenBao 2.1.0 with Vault HTTP API v1 Compatibility",
      rationale:
        "MPL-2.0 open-source secret manager supporting KV v2 and Database Dynamic Secrets so raw passwords stay out of PostgreSQL.",
    },
    {
      id: "ADR-024",
      area: "Zero-Touch Bootstrap",
      decision: "One-Shot openbao-init Container in Docker Compose",
      rationale:
        "Automatically mounts secret/ and database/ engines, creates dynamic SQL roles, and seeds dev secrets on startup.",
    },
    {
      id: "ADR-025",
      area: "OpenBao Client",
      decision: "Zero-Dependency Go net/http Adapter (openbao.go)",
      rationale:
        "Uses standard net/http with strict context timeouts instead of pulling 80+ transitive dependencies from the legacy Vault SDK.",
    },
    {
      id: "ADR-026",
      area: "Provider Routing",
      decision: "ProviderRegistry Composite Adapter (OPENBAO + MOCK)",
      rationale:
        "Routes requests by provider_type so fast unit tests run on MockProvider while live environments execute against OpenBao.",
    },
    {
      id: "ADR-027",
      area: "Dynamic Credentials",
      decision: "On-Demand Ephemeral Fetch (POST /access-requests/{id}/credentials)",
      rationale:
        "Returns temporary OpenBao SQL passwords directly to the requester without storing passwords in PostgreSQL tables.",
    },
    {
      id: "ADR-028",
      area: "Revocation Reliability",
      decision: "Two-Phase Revocation State with REVOCATION_FAILED Retry Queue",
      rationale:
        "Deletes platform RBAC bindings immediately at expiry and retries OpenBao lease revocation every 30s until the SQL role is dropped.",
    },
    {
      id: "ADR-029",
      area: "Emergency Break-Glass",
      decision: "Bounded Break-Glass (<= 60m) + Incident Ticket + Post-Incident Review",
      rationale:
        "Unblocks 3 AM outage recovery with immediate time-boxed access, CRITICAL alerts, and mandatory peer admin sign-off on session audit logs.",
    },
    {
      id: "ADR-030",
      area: "Zero-Leakage Guardrails",
      decision: "redact.SecretString Value Type & Recursive SanitizeMap",
      rationale:
        "Forces fmt, JSON, and slog formatting to output [REDACTED], permitting raw string exposure only via .Expose() at the final response serializer.",
    },
  ],
  repositories: [
    {
      repo: "iconfigly-infra",
      status: "Active",
      role: "Adds openbao (port 8200), openbao-init bootstrapper, OpenBao env config, and central cross-repo release sync.",
    },
    {
      repo: "iconfigly-api",
      status: "Active",
      role: "Adds migrations 000016 to 000017, internal/shared/redact, OpenBaoProvider, ProviderRegistry, dynamic leases, and Break-Glass governance.",
    },
    {
      repo: "iconfigly-web",
      status: "Active",
      role: "Adds EphemeralCredentialModal, BreakGlassModal, PostIncidentReviewDrawer, Verify in OpenBao, and /settings/integrations.",
    },
    {
      repo: "iconfigly-docs",
      status: "Active",
      role: "Documents Phase 3 architecture, ADR-023 to ADR-030, release notes, and dynamic GA tag syncing.",
    },
  ],
  endpointGroups: [
    {
      group: "OpenBao Secret Verification & Leases",
      basePath: "/api/v1/projects/{projectID}",
      endpoints: [
        "POST /secret-refs/{secretRefID}/verify",
        "GET /secret-leases",
      ],
    },
    {
      group: "Ephemeral Credentials & Break-Glass",
      basePath: "/api/v1/projects/{projectID}/access-requests",
      endpoints: [
        "POST /access-requests/{reqID}/credentials",
        "POST /access-requests/break-glass",
        "GET /access-requests/{reqID}/audit-window",
        "POST /access-requests/{reqID}/post-incident-review",
      ],
    },
    {
      group: "Platform Integrations",
      basePath: "/api/v1/integrations",
      endpoints: ["GET /api/v1/integrations/status"],
    },
  ],
};

export const v2ReleaseNotes: ReleaseVersion = {
  phase: 2,
  version: "2.0.0",
  title:
    "Change-Safety Core, Blast-Radius Impact Analysis, Approvals, Temporary Access & Transactional Outbox",
  label: "Shipped",
  status: "shipped",
  releaseDate: "November 2026",
  summary:
    "Phase 2 added change safety and access governance on top of the Phase 1 catalog. Teams manage versioned configurations with key-level diffs and forward-only rollbacks, register external secret pointers (secret_refs), work out exactly what a change affects across direct and indirect dependencies, require approvals from more than one person, grant expiring access, and deliver notifications through a PostgreSQL Transactional Outbox.",
  metrics: [
    { value: "11 / 11", label: "Sub-Phases Verified (2.0 to 2.10)" },
    { value: "+8 Go Packages", label: "6 Contexts, SecretProvider & Worker" },
    { value: "+9 Tables", label: "Migrations 000010 to 000015" },
    { value: "24 Endpoints", label: "10 New ADRs (ADR-013 to ADR-022)" },
  ],
  highlights: [
    "Versioned Configuration Core & Diffs: Append-only config_items and config_versions with sensitive-key guardrails, UAT vs PROD comparison matrix, and forward-only rollbacks (ADR-015)",
    "Secret References & Hexagonal Provider: openbao:// URI pointers via SecretProvider port and deterministic MockProvider adapter with zero raw secrets in PostgreSQL (ADR-013, ADR-014)",
    "Blast-Radius Impact Analysis: PostgreSQL WITH RECURSIVE CTE (depth <= 5, cycle guard) traversing service_resource_bindings and service_dependencies with LOW to CRITICAL risk scoring (ADR-016)",
    "Multi-Approver Change Governance: Deterministic 9-state ChangeRequest machine with Idempotency-Key deduplication, CRITICAL-risk quorum elevation, and Separation of Duties (ADR-017)",
    "Time-Boxed Temporary Access Leases: Self-service access_requests (15m to 24h) backed by role_bindings.expires_at for accurate authorization cutoff and automated ExpiryWorker cleanup",
    "Transactional Outbox & Multi-Channel Delivery: Atomic outbox_events worker (FOR UPDATE SKIP LOCKED) sending In-App alerts, Mailpit SMTP emails, and AES-256-GCM encrypted HMAC-SHA256 webhooks",
  ],
  subPhases: [
    {
      id: "sub-2.0",
      code: "Sub-Phase 2.0",
      title: "Infrastructure Additions (Mailpit) & Shared Kernel Envelope Encryption",
      scope: "iconfigly-infra & internal/shared",
      deliverable:
        "Adds axllent/mailpit:v1.22 (Web UI :8025, SMTP :1025) to Docker Compose, SMTP and worker config defaults, AES-256-GCM EnvelopeCipher for webhook secrets, and Idempotency-Key validation.",
    },
    {
      id: "sub-2.1",
      code: "Sub-Phase 2.1",
      title: "Relational Data Model & Database Migrations (000010 to 000015)",
      scope: "iconfigly-api/migrations",
      deliverable:
        "Adds 9 PostgreSQL 18 tables across 6 migration pairs: config_items, config_versions, secret_refs, change_requests, approvals, access_requests, notification_rules, notifications, and outbox_events.",
    },
    {
      id: "sub-2.2",
      code: "Sub-Phase 2.2",
      title: "Versioned Configuration Bounded Context",
      scope: "iconfigly-api/internal/configitem",
      deliverable:
        "Append-only config_versions history, sensitive key-name rejection redirecting passwords and tokens to SecretRef, typed value validation, environment diffing, and forward-only rollbacks.",
    },
    {
      id: "sub-2.3",
      code: "Sub-Phase 2.3",
      title: "Secret References & Hexagonal Provider Port/Adapter",
      scope: "iconfigly-api/internal/{secretref,secretprovider}",
      deliverable:
        "Defines the SecretProvider port interface (ValidateRef, ResolveSecret, RotateSecret, IssueDynamicLease, RevokeLease) with thread-safe MockProvider and RBAC-audited secret resolution.",
    },
    {
      id: "sub-2.4",
      code: "Sub-Phase 2.4",
      title: "Blast-Radius Impact Analysis Bounded Context",
      scope: "iconfigly-api/internal/impact",
      deliverable:
        "Single round-trip PostgreSQL WITH RECURSIVE CTE traversal (max depth 5 with visited UUID[] cycle guard) over direct bindings and upstream callers, team aggregation, and deterministic RiskScore calculation.",
    },
    {
      id: "sub-2.5",
      code: "Sub-Phase 2.5",
      title: "Change Request & Multi-Approver Governance",
      scope: "iconfigly-api/internal/{change,approval}",
      deliverable:
        "Nine-state ChangeRequest state machine with live impact snapshots, Idempotency-Key support, no self-approval invariant, and CRITICAL-risk quorum elevation.",
    },
    {
      id: "sub-2.6",
      code: "Sub-Phase 2.6",
      title: "Time-Boxed Temporary Access Bounded Context",
      scope: "iconfigly-api/internal/access",
      deliverable:
        "Time-boxed access_requests (15 to 1440 min) creating expiring role_bindings rows with zero-lag SQL expiration, Separation-of-Duties approval review, immediate admin revocation, and Phase 2 RBAC verbs.",
    },
    {
      id: "sub-2.7",
      code: "Sub-Phase 2.7",
      title: "Transactional Outbox, Background Workers & Notification Engine",
      scope: "iconfigly-api/internal/{notification,worker}",
      deliverable:
        "Atomic outbox_events claimed via FOR UPDATE SKIP LOCKED with 5s * 2^attempts exponential backoff, blast-radius team and custom rule routing, In-App inbox, Mailpit SMTP emails, HMAC webhooks, and ExpiryWorker.",
    },
    {
      id: "sub-2.8",
      code: "Sub-Phase 2.8",
      title: "Server Wiring & Dual-Mode Worker Setup",
      scope: "iconfigly-api/cmd/{server,worker} & internal/server",
      deliverable:
        "Runs OutboxWorker and ExpiryWorker as embedded goroutines in cmd/server for lightweight local dev alongside a standalone cmd/worker entrypoint for scaled deployments.",
    },
    {
      id: "sub-2.9",
      code: "Sub-Phase 2.9",
      title: "Next.js Web Dashboard Architecture & Phase 2 Console UI",
      scope: "iconfigly-web/src",
      deliverable:
        "Adds Config Manager and Side-by-Side Diff Comparator, Change Request Wizard with live BlastRadiusImpactCard, Approval Quorum Timeline, Temp Access Lease Countdown UI, and Notification Center.",
    },
    {
      id: "sub-2.10",
      code: "Sub-Phase 2.10",
      title: "Phase 2 REST API Catalog & Verification Suite",
      scope: "All Active Repositories",
      deliverable:
        "Exposes 24 new REST endpoints in openapi.yaml and verifies AES-256-GCM crypto, config diffs, recursive CTE impact scoring, state transitions, concurrent workers, and Playwright E2E flows with Mailpit.",
    },
  ],
  adrs: [
    {
      id: "ADR-013",
      area: "Config vs. Secret Separation",
      decision: "Distinct config_items (Versioned Values) vs. secret_refs (URI Pointers)",
      rationale:
        "Non-secret settings benefit from inline PostgreSQL diffing, while storing only openbao:// URI pointers keeps raw secrets out of the database.",
    },
    {
      id: "ADR-014",
      area: "Secret Engine Decoupling",
      decision: "Hexagonal Port & Adapter (SecretProvider Interface + MockProvider)",
      rationale:
        "Decouples Change Request and rotation workflows from vendor HTTP calls so unit tests stay deterministic alongside OpenBao.",
    },
    {
      id: "ADR-015",
      area: "Rollback Semantics",
      decision: "Forward-Only Version Append (Rolling back v15 to v14 creates v16)",
      rationale:
        "Keeps an append-only ledger and steadily increasing version history linked to the rollback Change Request and audit trail.",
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
        "Enforced in Domain and Application layers (HTTP 403) so peer review cannot be bypassed in multi-user organizations.",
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
        "Commits domain mutations, audit_logs, and outbox_events in one TxManager.WithTx transaction for reliable delivery without Redis or Kafka.",
    },
    {
      id: "ADR-020",
      area: "Worker Deployment Model",
      decision: "One Worker Engine, Runnable In-Process or Standalone",
      rationale:
        "Runs embedded in cmd/server during local development to save memory while offering cmd/worker for dedicated production worker replicas.",
    },
    {
      id: "ADR-021",
      area: "Stored Credential Protection",
      decision: "AES-256-GCM Envelope Encryption (EnvelopeCipher)",
      rationale:
        "Encrypts webhook signing secrets at rest with random 12-byte nonces and ICONFIGLY_MASTER_KEY so workers compute HMAC-SHA256 signatures safely.",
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
      role: "Adds local Mailpit SMTP catcher (ports 8025 / 1025) and injects worker and SMTP environment variables.",
    },
    {
      repo: "iconfigly-api",
      status: "Active",
      role: "Adds migrations 000010 to 000015, 6 bounded contexts, SecretProvider port/adapter, worker engine, and cmd/worker entrypoint.",
    },
    {
      repo: "iconfigly-web",
      status: "Active",
      role: "Adds Config Diff & Rollback UI, Change Request Wizard with live Blast-Radius Preview, Approval Inbox, Temp Leases, and Notification Center.",
    },
    {
      repo: "iconfigly-docs",
      status: "Active",
      role: "Maintains the Phase 2 Engineering Blueprint, ADR specifications, and updated platform documentation.",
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


export const v1ReleaseNotes: ReleaseVersion = {
  phase: 1,
  version: "1.0.0",
  title: "Foundation, Service Catalog, Role-Based Access & Audit Log",
  label: "Shipped",
  status: "shipped",
  releaseDate: "November 2026",
  summary:
    "The first release of iconfigly set up the core platform: a self-hosted Go modular monolith API, a Next.js console, environments arranged in tiers, hierarchical access control, and an audit log that shows any tampering.",
  metrics: [
    { value: "10 / 10", label: "Sub-Phases Verified" },
    { value: "20 Packages", label: "Go Modular Monolith" },
    { value: "15 Tables", label: "PostgreSQL 18 UUIDv7" },
    { value: "100%", label: "Integration & E2E Pass" },
  ],
  highlights: [
    "Zero-Cloud-Cost Local Stack: PostgreSQL 18, Go 1.27.2 API, and Next.js 16.4.5 in Docker Compose",
    "Go Standard Library net/http Router: High-throughput routing with sub-millisecond response latency",
    "PostgreSQL 18 Native uuidv7(): Time-ordered primary keys avoiding B-tree index page splits",
    "Multi-Tier Topology: DEV, QA, UAT, and PROD environments with service-to-resource binding matrices",
    "Granular Scoped RBAC: Hierarchical evaluation engine with ancestor inheritance and reverse-lookup inspection",
    "Tamper-Proof Audit Log: A trigger-enforced append-only PostgreSQL table with SHA-256 hash chains",
    "Same-Origin BFF Gateway: Next.js route proxy removing cross-origin cookie complexity",
  ],
  subPhases: [
    {
      id: "sub-1.0",
      code: "Sub-Phase 1.0",
      title: "Containerized Infrastructure & Environment Bootstrap",
      scope: "iconfigly-infra",
      deliverable:
        "Docker Compose setup with healthcheck-gated PostgreSQL 18, Go 1.27.2 API server, Next.js web console, golang-migrate runner, and persistent volume topology.",
    },
    {
      id: "sub-1.1",
      code: "Sub-Phase 1.1",
      title: "Core Go API Engine & Clean Architecture Bootstrap",
      scope: "iconfigly-api",
      deliverable:
        "Go Modular Monolith layout following Clean Architecture with strict package boundaries in internal/, interface contracts, and standard library net/http routing.",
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
        "Multi-tenant isolation, Argon2id password hashing, revocable server-side PostgreSQL sessions with sliding expiration, HttpOnly cookies, and prefix-indexed PATs.",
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
        "Cross-environment catalog supporting DEV, QA, UAT, PROD tiers, cloud infrastructure resources (Postgres, Redis, Kafka, S3, APIs), and many-to-many binding matrices.",
    },
    {
      id: "sub-1.7",
      code: "Sub-Phase 1.7",
      title: "Scoped Hierarchical RBAC & Who-Has-Access Engine",
      scope: "iconfigly-api/internal/access",
      deliverable:
        "Hierarchical authorization engine that checks Org, Project, Environment and Resource scope trees with ancestor inheritance and reverse-lookup permission inspection.",
    },
    {
      id: "sub-1.8",
      code: "Sub-Phase 1.8",
      title: "Hash-Chained Audit Trail",
      scope: "iconfigly-api/internal/audit",
      deliverable:
        "Append-only PostgreSQL triggers blocking UPDATE and DELETE mutations, SHA-256 hash chains linking each event to its predecessor, and verification endpoints.",
    },
    {
      id: "sub-1.9",
      code: "Sub-Phase 1.9",
      title: "Next.js 16 Web Console",
      scope: "iconfigly-web",
      deliverable:
        "Console dashboard with App Router, Turbopack, Tailwind CSS v4, Lucide React, Shadcn UI primitives, responsive navigation, and same-origin BFF proxying.",
    },
    {
      id: "sub-1.10",
      code: "Sub-Phase 1.10",
      title: "Test Suites & CI Verification",
      scope: "All Repositories",
      deliverable:
        "Automated test coverage across Go unit tests, PostgreSQL integration tests, Playwright end-to-end user workflows, and GitHub Actions CI pipelines.",
    },
  ],
};

/**
 * RELEASE REGISTRY: every shipped phase, newest first.
 *
 * After adding a new `vNReleaseNotes` object above, put it at the TOP of this list.
 * The releases page, home page and "up next" band all read from here, so no page needs editing.
 */
export const releases: readonly ReleaseVersion[] = [v4ReleaseNotes, v3ReleaseNotes, v2ReleaseNotes, v1ReleaseNotes];
