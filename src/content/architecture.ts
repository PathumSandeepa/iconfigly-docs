import type {
  AdrCategory,
  ArchitectureDecision,
  BoundedContextInfo,
  DddLayerSpec,
  LifecycleStep,
  SecurityControlSpec,
  VerificationGateSpec,
} from "@/domain/architecture";

/**
 * ARCHITECTURE CONTENT: layers, request flow, security controls, test gates, bounded contexts and ADRs.
 * To record a new decision: append to `architectureDecisions` with the next ADR number and a "Phase N" value.
 * To record a new module: append to `boundedContexts`. The architecture page picks up both automatically.
 */

/** Label shown on the ADR filter for each category. Every `AdrCategory` must have one. */
export const adrCategoryLabels: Record<AdrCategory, string> = {
  core: "Core and data",
  security: "Security",
  "change-safety": "Change safety",
  "secrets-engine": "OpenBao",
  "runtime-sdks": "CLI and SDKs",
};

export const dddLayers: readonly DddLayerSpec[] = [
  {
    step: "01",
    name: "Transport Layer",
    files: "handler.go, dto.go",
    rule: "Depends on Application",
    summary:
      "Decodes net/http requests, enforces body limits, calls use-case services, and maps domain errors to RFC 9457 Problem Details.",
    tone: "signal",
  },
  {
    step: "02",
    name: "Application Layer",
    files: "service.go",
    rule: "Runs Tx & RBAC",
    summary:
      "Runs hierarchical authz.Can checks, opens atomic TxManager.WithTx transactions, executes domain methods, and records audit and outbox events.",
    tone: "amber",
  },
  {
    step: "03",
    name: "Domain Layer",
    files: "domain.go, value_objects.go, repository.go",
    rule: "Zero external imports",
    summary:
      "Pure Go entities, self-validating Value Objects (Slug, RoleName, AccessMode, SecretString), invariants, and repository interfaces.",
    tone: "ink",
  },
  {
    step: "04",
    name: "Infrastructure Layer",
    files: "postgres_repo.go, openbao.go",
    rule: "Implements Domain Ports",
    summary:
      "Runs explicit SQL via pgxpool with native PostgreSQL 18 uuidv7() keys, recursive CTE queries, trigger-locked audit writes, and OpenBao HTTP adapters.",
    tone: "mint",
  },
];

export const requestLifecycleSteps: readonly LifecycleStep[] = [
  {
    step: "01",
    actor: "Next.js Web Proxy",
    action: "Same-Origin Forward (/api/v1/[...path])",
    detail:
      "The browser talks only to port 3000. Next.js forwards session cookies and CSRF headers over the internal Docker network to api:8080.",
  },
  {
    step: "02",
    actor: "Go ServeMux & Middleware",
    action: "Request ID, Auth & Context Deadline",
    detail:
      "Assigns a trace request_id, validates HttpOnly sessions or SHA-256 PAT tokens, and binds context.Context deadlines.",
  },
  {
    step: "03",
    actor: "authz.Can Evaluator",
    action: "Hierarchical Scope Tree Check",
    detail:
      "Checks Org to Project to Environment to Resource inheritance and blocks unauthorized callers with 403 Problem Details.",
  },
  {
    step: "04",
    actor: "TxManager & OpenBao",
    action: "Atomic Commit, Secret Op & Audit",
    detail:
      "Commits state mutations, SHA-256 audit_logs entries, outbox_events, and OpenBao lease or rotation calls with redacted metadata.",
  },
];

export const securityControls: readonly SecurityControlSpec[] = [
  {
    title: "Argon2id & Revocable Sessions",
    mechanism: "HttpOnly / SameSite=Lax / CSRF",
    summary:
      "Passwords hash with Argon2id. Browser sessions store only SHA-256 token digests in PostgreSQL for immediate revocation.",
    tone: "signal",
  },
  {
    title: "OpenBao Dynamic SQL Leases",
    mechanism: "KV v2 / Ephemeral DB Roles",
    summary:
      "Temporary database access issues short-lived PostgreSQL roles on demand via OpenBao and drops them automatically on expiry or early revoke.",
    tone: "amber",
  },
  {
    title: "Zero-Leakage Redaction & Break-Glass",
    mechanism: "redact.SecretString / <= 60m Cap",
    summary:
      "SecretString masks values in fmt, JSON, and slog output. Emergency break-glass grants require an incident ticket, fire CRITICAL alerts, and queue admin review.",
    tone: "ink",
  },
  {
    title: "SHA-256 Hash-Chained Ledger",
    mechanism: "BEFORE UPDATE / DELETE Trigger",
    summary:
      "Database triggers block mutation or deletion of audit rows while every row hashes the previous record digest.",
    tone: "mint",
  },
];

export const verificationGates: readonly VerificationGateSpec[] = [
  {
    label: "Go Unit, Redaction & OpenBao Suites",
    command: "go test -v ./...",
    scope: "Domain invariants, RBAC rules, SecretString redaction, and OpenBao httptest contracts",
    tone: "signal",
  },
  {
    label: "Concurrency & Race Safety",
    command: "go test -race ./...",
    scope: "OutboxWorker, ExpiryWorker lease revocation retries, and pgxpool concurrency",
    tone: "amber",
  },
  {
    label: "PostgreSQL 18 & OpenBao Integration",
    command: "docker compose --profile tools run --rm migrate",
    scope: "Migrations 000001 to 000019, live OpenBao dynamic role creation, and trigger checks",
    tone: "ink",
  },
  {
    label: "Playwright E2E & Multi-Language SDK Suites",
    command: "npx playwright test && docker compose --profile tools run --rm sdk-test",
    scope: "Phases 1 to 4 UI rollout specs plus CLI, Node.js, Go, and Java 21 contract suites",
    tone: "mint",
  },
];

export const boundedContexts: readonly BoundedContextInfo[] = [
  {
    name: "Identity & Auth Context",
    pkg: "internal/auth, internal/user",
    category: "Core",
    phase: "Phase 1",
    summary:
      "Manages user accounts, Argon2id password verification, revocable PostgreSQL sessions, and constant-time Personal Access Tokens.",
    keyArtifacts: ["SessionStore", "TokenGenerator", "AuthMiddleware", "Argon2Hasher"],
  },
  {
    name: "Organization & Team Context",
    pkg: "internal/organization, internal/team",
    category: "Core",
    phase: "Phase 1",
    summary:
      "Owns the root tenant aggregate, first-run cluster setup wizard, engineering team structures, and LEAD / MEMBER rosters.",
    keyArtifacts: ["OrgAggregate", "TeamMembership", "BootstrapGuard", "SlugVO"],
  },
  {
    name: "Catalog & Topology Context",
    pkg: "internal/{project,environment,service,resource,binding}",
    category: "Catalog",
    phase: "Phase 1",
    summary:
      "Tracks projects, DEV/QA/UAT/PROD tiers, microservices, cloud resources (Postgres, Redis, Kafka, S3, APIs), and many-to-many bindings.",
    keyArtifacts: ["ServiceCatalog", "ResourceRegistry", "BindingMatrix", "DependencyGraph"],
  },
  {
    name: "Scoped RBAC & Break-Glass",
    pkg: "internal/access",
    category: "Governance",
    phase: "Phase 3",
    summary:
      "Evaluates hierarchical permissions, time-boxed leases, dynamic DB credential issuance, emergency break-glass grants, and post-incident reviews.",
    keyArtifacts: ["PermissionEvaluator", "AccessRequest", "BreakGlassGuard", "PostIncidentReview"],
  },
  {
    name: "Audit Context",
    pkg: "internal/audit",
    category: "Governance",
    phase: "Phase 1",
    summary:
      "Records mutations into an append-only, trigger-protected PostgreSQL table with SHA-256 hash chaining, sanitized metadata, and chain verification.",
    keyArtifacts: ["AuditRecorder", "HashChainValidator", "TamperDetector", "AuditWindowQuery"],
  },
  {
    name: "Versioned Config & Blast Radius",
    pkg: "internal/{configitem,impact,change,approval}",
    category: "Change Safety",
    phase: "Phase 2",
    summary:
      "Runs forward-only config versions and diffs, recursive CTE blast-radius scoring (LOW to CRITICAL), Separation of Duties, and governed rollbacks.",
    keyArtifacts: ["ConfigVersion", "ImpactCTE", "ChangeStateMachine", "ApprovalGuard"],
  },
  {
    name: "OpenBao Engine & Dynamic Leases",
    pkg: "internal/{secretref,secretprovider}",
    category: "Secrets Engine",
    phase: "Phase 3",
    summary:
      "Routes openbao:// URIs through ProviderRegistry to OpenBaoProvider for live KV v2 verification, 32-byte secret rotation, and dynamic SQL leases.",
    keyArtifacts: ["OpenBaoProvider", "ProviderRegistry", "SecretRef", "SecretLease"],
  },
  {
    name: "Runtime Bundle & ETag Cache",
    pkg: "internal/runtime",
    category: "Runtime & Fleet",
    phase: "Phase 4",
    summary:
      "Assembles atomic configs, bound resource metadata, and OpenBao secrets into canonical UPPER_SNAKE_CASE bundles with SHA-256 If-None-Match short-circuits.",
    keyArtifacts: ["RuntimeBundle", "VersionVector", "ComputeETag", "AssembleBundle"],
  },
  {
    name: "Telemetry, Rollouts & Drift",
    pkg: "internal/telemetry, internal/worker",
    category: "Runtime & Fleet",
    phase: "Phase 4",
    summary:
      "Ingests CLI/SDK heartbeats and graceful deregistrations, tracks Change Request convergence in service_rollouts, and sweeps 90s-stale instances.",
    keyArtifacts: ["InstanceHeartbeat", "ServiceRollout", "EvaluateDrift", "DriftWorker"],
  },
  {
    name: "Outbox, Workers & Redaction",
    pkg: "internal/{notification,worker,shared/redact,server}",
    category: "Shared",
    phase: "Phase 3",
    summary:
      "Provides RFC 9457 errors, TxManager, AES-256-GCM encryption, redact.SecretString guardrails, OutboxWorker, and retry-safe ExpiryWorker.",
    keyArtifacts: ["SecretString", "SanitizeMap", "OutboxWorker", "ExpiryWorker"],
  },
];

export const architectureDecisions: readonly ArchitectureDecision[] = [
  {
    id: "ADR-001",
    phase: "Phase 1",
    category: "core",
    area: "Backend Architecture",
    decision: "DDD Modular Monolith in Go 1.27.2",
    rationale:
      "A single binary with strict package boundaries under internal/ avoids distributed transaction overhead while keeping modules isolated.",
    alternative: "Microservices (rejected due to extra operational overhead for a core control plane).",
  },
  {
    id: "ADR-002",
    phase: "Phase 1",
    category: "core",
    area: "HTTP Transport",
    decision: "Go Standard Library net/http ServeMux",
    rationale:
      "Go ServeMux supports method matching and path wildcards natively without third-party routing wrappers or reflection.",
    alternative: "Gin / Fiber (rejected due to custom context types and reflection overhead).",
  },
  {
    id: "ADR-003",
    phase: "Phase 1",
    category: "core",
    area: "Data Engine & Identifiers",
    decision: "PostgreSQL 18 with Native uuidv7()",
    rationale:
      "ACID transactions paired with time-ordered UUIDv7 primary keys avoid B-tree index fragmentation on write-heavy tables.",
    alternative: "Random UUIDv4 (rejected because random keys split B-tree pages under high insert load).",
  },
  {
    id: "ADR-004",
    phase: "Phase 1",
    category: "core",
    area: "Data Access Layer",
    decision: "pgx/v5 Connection Pool & Repository Interfaces",
    rationale:
      "pgxpool gives explicit SQL control and fast pooling behind domain repository interfaces that are easy to test.",
    alternative: "GORM (rejected because reflection-based queries obscure SQL plans and leak storage models).",
  },
  {
    id: "ADR-005",
    phase: "Phase 1",
    category: "core",
    area: "Schema Migrations",
    decision: "golang-migrate via Docker Compose Tools Profile",
    rationale:
      "Versioned .up.sql and .down.sql scripts executed in a dedicated container keep schema changes deterministic and repeatable.",
    alternative: "ORM auto-migrate (rejected because it cannot safely manage triggers and partial indexes).",
  },
  {
    id: "ADR-006",
    phase: "Phase 1",
    category: "core",
    area: "Dependency Graph Model",
    decision: "Many-to-Many service_resource_bindings per Environment",
    rationale:
      "Models real shared infrastructure where multiple services bind to the same database or broker per environment tier.",
    alternative: "Nesting resources inside services (rejected because it blocks shared resource blast-radius queries).",
  },
  {
    id: "ADR-007",
    phase: "Phase 1",
    category: "security",
    area: "Browser Authentication",
    decision: "Argon2id & Revocable Server-Side Sessions",
    rationale:
      "HttpOnly, SameSite=Lax cookies backed by SHA-256 hashed PostgreSQL sessions allow instant revocation on role or password changes.",
    alternative: "Stateless JWTs in localStorage (rejected because XSS can steal them and revocation is delayed).",
  },
  {
    id: "ADR-008",
    phase: "Phase 1",
    category: "security",
    area: "Machine & CLI Auth",
    decision: "Scoped Personal Access Tokens (icfg_pat_)",
    rationale:
      "Supports bearer auth for scripts, CI pipelines, and SDKs, stored as SHA-256 hashes with prefix lookup.",
    alternative: "HTTP Basic Auth with user passwords (rejected because credentials cannot be scoped or revoked individually).",
  },
  {
    id: "ADR-009",
    phase: "Phase 1",
    category: "security",
    area: "Authorization Model",
    decision: "Hierarchical Scoped RBAC (authz.Can)",
    rationale:
      "Evaluates grants along Organization, then Project, Environment and Service or Resource, with time-bound leases and ancestor inheritance.",
    alternative: "Flat organization roles (rejected because teams need per-environment access boundaries).",
  },
  {
    id: "ADR-010",
    phase: "Phase 1",
    category: "security",
    area: "Audit Trail Integrity",
    decision: "Append-Only PostgreSQL Trigger & SHA-256 Hash Chain",
    rationale:
      "Triggers reject UPDATE and DELETE mutations while each audit entry hashes the prior digest alongside its own payload.",
    alternative: "Mutable log table (rejected because compromised credentials could rewrite history silently).",
  },
  {
    id: "ADR-011",
    phase: "Phase 1",
    category: "core",
    area: "Frontend Networking",
    decision: "Next.js Server-Side Same-Origin Proxy (/api/v1/[...path])",
    rationale:
      "The browser talks only to Next.js, which forwards calls over the private Docker network to the Go API without CORS issues.",
    alternative: "Direct browser-to-API requests (rejected because it exposes internal hostnames and complicates cookies).",
  },
  {
    id: "ADR-012",
    phase: "Phase 1",
    category: "core",
    area: "Error Contract",
    decision: "RFC 9457 Problem Details (application/problem+json)",
    rationale:
      "Structured errors with type, title, status, detail, instance, and request_id give every client a consistent error schema.",
    alternative: "Ad-hoc JSON strings (rejected because clients parse inconsistent error shapes).",
  },
  {
    id: "ADR-013",
    phase: "Phase 2",
    category: "change-safety",
    area: "Config vs. Secrets",
    decision: "Separate config_items & secret_refs URI Pointers",
    rationale:
      "Non-secret settings support instant SQL diffs while sensitive credentials stay outside PostgreSQL behind openbao:// URIs.",
    alternative: "Encrypted secrets inside config_versions (rejected due to risk of plaintext exposure in diffs or logs).",
  },
  {
    id: "ADR-014",
    phase: "Phase 2",
    category: "change-safety",
    area: "Secret Engine Decoupling",
    decision: "Hexagonal SecretProvider Port & Adapter",
    rationale:
      "Isolates business logic from secret-manager HTTP calls behind a Go port interface so unit tests run fast and OpenBao plugs in cleanly.",
    alternative: "Hardcoded Vault HTTP calls inside change.Service (rejected because it couples core logic to external containers).",
  },
  {
    id: "ADR-015",
    phase: "Phase 2",
    category: "change-safety",
    area: "Rollback Semantics",
    decision: "Forward-Only Version Append",
    rationale:
      "Rolling back v15 to v14 appends v16 with v14 values, preserving a monotonic ledger linked to the rollback Change Request.",
    alternative: "Deleting versions or moving pointers backward (rejected because it destroys audit history).",
  },
  {
    id: "ADR-016",
    phase: "Phase 2",
    category: "change-safety",
    area: "Impact Graph Traversal",
    decision: "PostgreSQL WITH RECURSIVE CTE (Depth <= 5)",
    rationale:
      "Computes direct bindings and transitive callers in one sub-5ms database query with a visited UUID array to stop cycles.",
    alternative: "Loading graph edges in Go via N+1 queries (rejected due to latency on deeper graphs).",
  },
  {
    id: "ADR-017",
    phase: "Phase 2",
    category: "security",
    area: "Separation of Duties",
    decision: "Domain Invariant Blocking Self-Approval",
    rationale:
      "Enforced in Domain and Application layers (approver_user_id != requested_by) so governed environments always require peer review.",
    alternative: "Allowing ORG_ADMIN self-approval (rejected because it bypasses peer review controls).",
  },
  {
    id: "ADR-018",
    phase: "Phase 2",
    category: "change-safety",
    area: "Idempotent Mutations",
    decision: "Idempotency-Key Header on Change Requests",
    rationale:
      "Network retries return the existing ChangeRequest when the key matches, preventing duplicate pending changes and alerts.",
    alternative: "Unchecked POST creation (rejected because retries create duplicate approval requests).",
  },
  {
    id: "ADR-019",
    phase: "Phase 2",
    category: "change-safety",
    area: "Async Event Delivery",
    decision: "PostgreSQL Transactional Outbox (SKIP LOCKED)",
    rationale:
      "Writes domain changes, audit rows, and outbox_events in one transaction for reliable delivery without Redis or Kafka.",
    alternative: "Synchronous SMTP or webhook calls in HTTP handlers (rejected because slow endpoints block or drop events).",
  },
  {
    id: "ADR-020",
    phase: "Phase 2",
    category: "change-safety",
    area: "Worker Deployment",
    decision: "One internal/worker (Embedded or Standalone)",
    rationale:
      "Runs embedded in cmd/server for lightweight local dev while cmd/worker scales out as dedicated worker replicas in production.",
    alternative: "Mandatory separate worker container locally (rejected because it doubles local container memory usage).",
  },
  {
    id: "ADR-021",
    phase: "Phase 2",
    category: "security",
    area: "Webhook Secret Storage",
    decision: "AES-256-GCM Envelope Encryption at Rest",
    rationale:
      "Encrypts webhook signing keys with random 12-byte nonces and ICONFIGLY_MASTER_KEY so workers sign payloads without storing plaintext secrets.",
    alternative: "Plaintext webhook_secret column (rejected because DB leaks would allow forged webhooks).",
  },
  {
    id: "ADR-022",
    phase: "Phase 2",
    category: "change-safety",
    area: "Local Email Testing",
    decision: "Mailpit SMTP & Web Catcher in Docker Compose",
    rationale:
      "Provides zero-cost local SMTP capture (port 1025) and a web inbox (port 8025) to test notifications without external credentials.",
    alternative: "External cloud SMTP providers (rejected because they require API keys and risk sending test mail externally).",
  },
  {
    id: "ADR-023",
    phase: "Phase 3",
    category: "secrets-engine",
    area: "External Secret Engine",
    decision: "OpenBao 2.1.0 with Vault HTTP API v1 Compatibility",
    rationale:
      "OpenBao is MPL-2.0 open source and supports /v1/secret/data/* (KV v2) and /v1/database/creds/* (Database Dynamic Secrets) out of the box.",
    alternative: "Building a custom vault inside PostgreSQL (rejected because control-plane DB backups must never contain raw infrastructure passwords).",
  },
  {
    id: "ADR-024",
    phase: "Phase 3",
    category: "secrets-engine",
    area: "Zero-Touch Secret Bootstrap",
    decision: "One-Shot openbao-init Container in Docker Compose",
    rationale:
      "Mounts KV v2 and Database engines, links PostgreSQL, creates read-only and read-write SQL role templates, and seeds initial secrets on startup.",
    alternative: "Manual bao CLI setup after every restart (rejected because it breaks single-command local onboarding).",
  },
  {
    id: "ADR-025",
    phase: "Phase 3",
    category: "secrets-engine",
    area: "OpenBao HTTP Client",
    decision: "Zero-Dependency Go net/http Client (openbao.go)",
    rationale:
      "OpenBao uses clean JSON over HTTP with X-Vault-Token. Using net/http with strict context timeouts keeps go.mod small and predictable.",
    alternative: "Importing hashicorp/vault/api SDK (rejected because it adds 80+ transitive dependencies for 5 REST endpoints).",
  },
  {
    id: "ADR-026",
    phase: "Phase 3",
    category: "secrets-engine",
    area: "Provider Routing Strategy",
    decision: "ProviderRegistry Composite Adapter (OPENBAO + MOCK)",
    rationale:
      "Routes calls by secret_refs.provider_type so unit tests keep running in memory with MockProvider while live flows hit OpenBaoProvider.",
    alternative: "Replacing MockProvider everywhere (rejected because every fast unit test would need a live OpenBao container).",
  },
  {
    id: "ADR-027",
    phase: "Phase 3",
    category: "secrets-engine",
    area: "Dynamic Credential Delivery",
    decision: "On-Demand Ephemeral Fetch (POST /access-requests/{id}/credentials)",
    rationale:
      "Requesters pull temporary OpenBao SQL credentials directly when their lease is ACTIVE. PostgreSQL stores only openbao_lease_id and ephemeral_username, never the password.",
    alternative: "Persisting generated passwords in secret_leases (rejected because active temporary passwords would sit inside PostgreSQL rows).",
  },
  {
    id: "ADR-028",
    phase: "Phase 3",
    category: "secrets-engine",
    area: "Lease Revocation Reliability",
    decision: "Two-Phase Revocation State (REVOCATION_FAILED Retry Queue)",
    rationale:
      "If OpenBao is momentarily unreachable on expiry, ExpiryWorker deletes the RBAC role_binding right away and retries RevokeLease every 30s until OpenBao drops the SQL role.",
    alternative: "Fire-and-forget lease revocation (rejected because transient network glitches could leave orphaned SQL users active until hard TTL).",
  },
  {
    id: "ADR-029",
    phase: "Phase 3",
    category: "security",
    area: "Emergency Break-Glass",
    decision: "Bounded Break-Glass (<= 60m) with Incident Ticket & Post-Incident Review",
    rationale:
      "Grants immediate, 60-minute max access during production outages with a mandatory incident ticket, fires CRITICAL alerts, and requires peer admin review of all session audit logs.",
    alternative: "Shared static root password for on-call staff (rejected because it is untraceable and hard to rotate mid-incident).",
  },
  {
    id: "ADR-030",
    phase: "Phase 3",
    category: "security",
    area: "Secret Leakage Prevention",
    decision: "redact.SecretString Type & Recursive Metadata Sanitizer",
    rationale:
      "SecretString overrides String(), GoString(), MarshalJSON(), and LogValue() to print [REDACTED], exposing raw strings only via .Expose() at the final HTTP response serializer.",
    alternative: "Passing raw Go strings across service layers (rejected due to high risk of accidental secret logging or audit leakage).",
  },
  {
    id: "ADR-031",
    phase: "Phase 4",
    category: "runtime-sdks",
    area: "Runtime Config Delivery",
    decision: "Atomic GET /api/v1/runtime/bundle + HTTP ETag (304 Not Modified)",
    rationale:
      "Assembles configs, resource metadata, and secrets once with a deterministic SHA-256 ETag so unchanged polls short-circuit before calling OpenBao.",
    alternative: "Requiring SDKs to issue 15 separate API calls on every poll (rejected due to version skew and OpenBao load spikes).",
  },
  {
    id: "ADR-032",
    phase: "Phase 4",
    category: "security",
    area: "CLI Secret Injection",
    decision: "In-Memory Child Process Env Injection (iconfigly run)",
    rationale:
      "Merges resolved secrets into os/exec cmd.Env in memory, forwards SIGINT/SIGTERM, and writes zero .env files onto developer disks.",
    alternative: "Writing temporary .env files on disk before execution (rejected because SIGKILL leaves plaintext secrets in the workspace).",
  },
  {
    id: "ADR-033",
    phase: "Phase 4",
    category: "runtime-sdks",
    area: "Instance Identity",
    decision: "Composite Key (environment_id, service_id, instance_id) + Deregister Hook",
    rationale:
      "Prevents NAT IP collisions and marks shutting-down pods DEREGISTERED immediately so clean deployments never trigger false drift alerts.",
    alternative: "Tracking fleet instances by remote IP address (rejected because local containers and pods behind NAT share IPs).",
  },
  {
    id: "ADR-034",
    phase: "Phase 4",
    category: "runtime-sdks",
    area: "Drift Evaluation",
    decision: "Comparing Every VersionVector Dimension Together",
    rationale:
      "Evaluates ConfigVersion, ResourceVersions, and SecretVersions simultaneously so database credential rotations also trigger reload_required.",
    alternative: "Comparing only a single config version integer (rejected because resource and OpenBao rotations would be missed).",
  },
  {
    id: "ADR-035",
    phase: "Phase 4",
    category: "runtime-sdks",
    area: "Thundering Herd Control",
    decision: "±15% Uniform Jitter on All Poll & Heartbeat Loops",
    rationale:
      "Spreads concurrent SDK and CLI heartbeat timers evenly across the fleet after mass deployments.",
    alternative: "Fixed 30-second timers (rejected because restarted pods synchronize permanent CPU and DB spikes).",
  },
  {
    id: "ADR-036",
    phase: "Phase 4",
    category: "runtime-sdks",
    area: "CLI Architecture",
    decision: "Go spf13/cobra + Standard net/http + 0600 Credential Store",
    rationale:
      "Produces a dependency-free cross-platform static binary while enforcing strict 0600 permissions on ~/.config/iconfigly/credentials.json.",
    alternative: "Node.js CLI wrapper (rejected because target servers would need Node.js preinstalled).",
  },
  {
    id: "ADR-037",
    phase: "Phase 4",
    category: "runtime-sdks",
    area: "Node.js / TypeScript SDK",
    decision: "Zero-Dependency Native fetch + EventEmitter (iconfigly-sdk-js)",
    rationale:
      "Eliminates third-party runtime dependencies on Node.js 20 to 26 while supporting private #bundle snapshots and dual ESM/CJS builds.",
    alternative: "Bundling axios or lodash (rejected due to unnecessary supply-chain surface area).",
  },
  {
    id: "ADR-038",
    phase: "Phase 4",
    category: "runtime-sdks",
    area: "Java 21 & Spring Boot Starter",
    decision: "Java 21 HttpClient Core + Spring Boot 3.4 EnvironmentPostProcessor",
    rationale:
      "Binds iConfigly configs into Spring Environment before bean creation with automatic dot/kebab normalization so @Value works natively.",
    alternative: "Manual imperative client lookups everywhere (rejected because Spring apps rely on @Value and @ConfigurationProperties).",
  },
  {
    id: "ADR-039",
    phase: "Phase 4",
    category: "runtime-sdks",
    area: "Containerized Multi-Language CI",
    decision: "Docker Compose tools Profile (cli-dev & sdk-test)",
    rationale:
      "Runs Go 1.27.2, Node.js 26, and Java 21 / Maven tests identically inside reproducible containers without local host toolchains.",
    alternative: "Requiring Go, Node, and JDK installed directly on Windows (rejected due to cross-OS build drift).",
  },
];
