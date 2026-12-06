import type {
  ArchitectureDecision,
  BoundedContextInfo,
  DddLayerSpec,
  LifecycleStep,
  SecurityControlSpec,
  VerificationGateSpec,
} from "@/domain/architecture";

export const dddLayers: readonly DddLayerSpec[] = [
  {
    step: "01",
    name: "Transport Layer",
    files: "handler.go · dto.go",
    rule: "Depends on Application",
    summary:
      "Decodes net/http requests, enforces body limits, delegates to use-case services, and maps domain errors to RFC 9457 Problem Details.",
    tone: "coral",
  },
  {
    step: "02",
    name: "Application Layer",
    files: "service.go",
    rule: "Orchestrates Tx & RBAC",
    summary:
      "Runs hierarchical authz.Can checks, opens atomic TxManager.WithTx transactions, invokes domain methods, and records audit + outbox events.",
    tone: "magenta",
  },
  {
    step: "03",
    name: "Domain Layer",
    files: "domain.go · value_objects.go · repository.go",
    rule: "Zero external imports",
    summary:
      "Pure Go entities, self-validating immutable Value Objects (Slug, RoleName, AccessMode), state invariants, and repository interfaces.",
    tone: "violet",
  },
  {
    step: "04",
    name: "Infrastructure Layer",
    files: "postgres_repo.go",
    rule: "Implements Domain Interface",
    summary:
      "Executes explicit SQL with pgxpool, native PostgreSQL 18 uuidv7() keys, recursive CTE graph traversals, and trigger-enforced ledger writes.",
    tone: "aqua",
  },
];

export const requestLifecycleSteps: readonly LifecycleStep[] = [
  {
    step: "01",
    actor: "Next.js Web Proxy",
    action: "Same-Origin Forward (/api/v1/[...path])",
    detail: "Browser talks strictly to :3000; Next.js forwards cookies and CSRF headers internally over Docker DNS to api:8080.",
  },
  {
    step: "02",
    actor: "Go ServeMux & Middleware",
    action: "Request ID · Auth · Context Deadline",
    detail: "Assigns trace request_id, validates HttpOnly session or SHA-256 PAT token, and binds context.Context timeout.",
  },
  {
    step: "03",
    actor: "authz.Can Evaluator",
    action: "Hierarchical Scope Tree Check",
    detail: "Traverses Org → Project → Environment → Resource inheritance and rejects unauthorized actors with 403 Problem Details.",
  },
  {
    step: "04",
    actor: "TxManager.WithTx",
    action: "Atomic Mutation + Audit + Outbox",
    detail: "Commits domain state change, chained SHA-256 audit_logs row, and outbox_events row in a single ACID PostgreSQL transaction.",
  },
];

export const securityControls: readonly SecurityControlSpec[] = [
  {
    title: "Argon2id + Revocable Sessions",
    mechanism: "HttpOnly · SameSite=Lax · CSRF",
    summary:
      "Passwords hash with Argon2id; browser sessions store only SHA-256 token digests in PostgreSQL for instant revocation.",
    tone: "coral",
  },
  {
    title: "Scoped Personal Access Tokens",
    mechanism: "icfg_pat_ · Constant-Time Verify",
    summary:
      "Machine and CLI credentials support prefix lookup, scoped permissions, expiration dates, and independent revocation.",
    tone: "magenta",
  },
  {
    title: "AES-256-GCM Envelope Encryption",
    mechanism: "12-Byte Nonce · Master Key",
    summary:
      "Webhook signing secrets and sensitive integration payloads are encrypted at rest with authenticated AES-256-GCM.",
    tone: "violet",
  },
  {
    title: "SHA-256 Hash-Chained Ledger",
    mechanism: "BEFORE UPDATE/DELETE Trigger",
    summary:
      "Database triggers block mutation or deletion of audit rows while every row hashes the prior record's digest.",
    tone: "aqua",
  },
];

export const verificationGates: readonly VerificationGateSpec[] = [
  {
    label: "Go Unit & Domain Suites",
    command: "go test -v ./...",
    scope: "Table-driven domain invariants, Value Objects, RBAC rules & mocked repos",
    tone: "coral",
  },
  {
    label: "Concurrency & Race Safety",
    command: "go test -race ./...",
    scope: "Worker goroutines, pgxpool concurrency & idempotent request paths",
    tone: "magenta",
  },
  {
    label: "PostgreSQL 18 Integration",
    command: "docker compose --profile tools run --rm migrate",
    scope: "Transactional fixtures with native uuidv7(), recursive CTEs & audit triggers",
    tone: "violet",
  },
  {
    label: "Playwright E2E Browser Specs",
    command: "npx playwright test",
    scope: "Full Next.js proxy → Go API → PostgreSQL flows across catalog, RBAC & audit",
    tone: "aqua",
  },
];

export const boundedContexts: readonly BoundedContextInfo[] = [
  {
    name: "Identity & Auth Context",
    pkg: "internal/auth · internal/user",
    category: "Core",
    phase: "Phase 1",
    summary:
      "Manages user principals, Argon2id password verification, revocable PostgreSQL sessions, and constant-time Personal Access Tokens.",
    keyArtifacts: ["SessionStore", "TokenGenerator", "AuthMiddleware", "Argon2Hasher"],
  },
  {
    name: "Organization & Team Context",
    pkg: "internal/organization · internal/team",
    category: "Core",
    phase: "Phase 1",
    summary:
      "Owns the root tenant aggregate, first-run bootstrap wizard state, engineering team structures, and LEAD / MEMBER rosters.",
    keyArtifacts: ["OrgAggregate", "TeamMembership", "BootstrapGuard", "SlugVO"],
  },
  {
    name: "Catalog & Topology Context",
    pkg: "internal/{project,environment,service,resource,binding}",
    category: "Catalog",
    phase: "Phase 1",
    summary:
      "Maintains projects, DEV/QA/UAT/PROD tiers, microservices, cloud resources (Postgres, Redis, Kafka, S3, APIs), and many-to-many bindings.",
    keyArtifacts: ["ServiceCatalog", "ResourceRegistry", "BindingMatrix", "DependencyGraph"],
  },
  {
    name: "Scoped RBAC Context",
    pkg: "internal/access",
    category: "Governance",
    phase: "Phase 1",
    summary:
      "Enforces hierarchical authorization with ancestor inheritance, time-boxed leases, and the reverse-lookup Who Has Access inspector.",
    keyArtifacts: ["PermissionEvaluator", "RoleBindingRepo", "ScopeTree", "AccessRequest"],
  },
  {
    name: "Immutable Audit Context",
    pkg: "internal/audit",
    category: "Governance",
    phase: "Phase 1",
    summary:
      "Records all mutations into an append-only, trigger-protected PostgreSQL table with cryptographic SHA-256 hash chaining and live verification.",
    keyArtifacts: ["AuditRecorder", "HashChainValidator", "TamperDetector", "EventQuery"],
  },
  {
    name: "Versioned Config & Secrets",
    pkg: "internal/{configitem,secretref,secretprovider}",
    category: "Change Safety",
    phase: "Phase 2",
    summary:
      "Separates immutable versioned key-value configs from openbao:// secret pointers behind a hexagonal SecretProvider port/adapter.",
    keyArtifacts: ["ConfigVersion", "DiffEngine", "SecretRef", "SecretProviderPort"],
  },
  {
    name: "Blast-Radius & Change Approvals",
    pkg: "internal/{impact,change,approval}",
    category: "Change Safety",
    phase: "Phase 2",
    summary:
      "Computes recursive CTE blast-radius scores (LOW–CRITICAL), enforces Separation of Duties, and drives governed change state machines.",
    keyArtifacts: ["ImpactCTE", "RiskScorer", "ChangeStateMachine", "ApprovalGuard"],
  },
  {
    name: "Outbox & Shared Kernel",
    pkg: "internal/{notification,worker,shared,server}",
    category: "Shared",
    phase: "Phase 1",
    summary:
      "Houses RFC 9457 Problem Details, TxManager, AES-256-GCM envelope crypto, and FOR UPDATE SKIP LOCKED outbox workers.",
    keyArtifacts: ["ProblemWriter", "TxManager", "OutboxWorker", "EnvelopeCrypto"],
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
      "A single deployable binary with strict internal domain boundaries in internal/ eliminates distributed transaction failures and network latency while preserving clean module isolation.",
    alternative: "Microservices (rejected: unwarranted operational complexity for a core control plane).",
  },
  {
    id: "ADR-002",
    phase: "Phase 1",
    category: "core",
    area: "HTTP Transport",
    decision: "Go Standard Library net/http ServeMux",
    rationale:
      "Go 1.22+ ServeMux natively supports method-matching and wildcard path parameters without external dependencies or heavy reflection wrappers.",
    alternative: "Gin / Fiber (rejected: incompatible custom context types and reflection overhead).",
  },
  {
    id: "ADR-003",
    phase: "Phase 1",
    category: "core",
    area: "Data Engine & Identifiers",
    decision: "PostgreSQL 18 + Native uuidv7()",
    rationale:
      "ACID transactional safety combined with native time-ordered UUIDv7 primary keys prevents B-tree index fragmentation on high-write tables.",
    alternative: "Random UUIDv4 (rejected: causes frequent B-tree page splits on high insert volumes).",
  },
  {
    id: "ADR-004",
    phase: "Phase 1",
    category: "core",
    area: "Data Access Layer",
    decision: "pgx/v5 Connection Pool + Repository Interfaces",
    rationale:
      "pgxpool delivers maximal performance and explicit SQL query plan control, hidden behind DDD repository interfaces for clean test mocking.",
    alternative: "GORM (rejected: reflection-heavy queries hide SQL execution plans and leak persistence structs).",
  },
  {
    id: "ADR-005",
    phase: "Phase 1",
    category: "core",
    area: "Schema Migrations",
    decision: "golang-migrate via Docker Compose Tools Profile",
    rationale:
      "Deterministic version-controlled .up.sql and .down.sql files executed in an isolated container maintain safe database state transitions.",
    alternative: "ORM auto-migrate (rejected: cannot reliably manage custom triggers and partial indexes).",
  },
  {
    id: "ADR-006",
    phase: "Phase 1",
    category: "core",
    area: "Dependency Graph Model",
    decision: "Many-to-Many service_resource_bindings per Environment",
    rationale:
      "Models shared enterprise infrastructure where multiple microservices bind to the same database or Kafka cluster per environment tier.",
    alternative: "Nesting resources inside services (rejected: prevents representing shared infrastructure or multi-service blast radius).",
  },
  {
    id: "ADR-007",
    phase: "Phase 1",
    category: "security",
    area: "Browser Authentication",
    decision: "Argon2id + Revocable Server-Side Sessions",
    rationale:
      "HttpOnly, SameSite=Lax cookies backed by SHA-256 hashed sessions in PostgreSQL allow instantaneous revocation on policy changes or credential resets.",
    alternative: "Stateless JWTs in localStorage (rejected: vulnerable to XSS exfiltration and unrevocable).",
  },
  {
    id: "ADR-008",
    phase: "Phase 1",
    category: "security",
    area: "Machine & CLI Auth",
    decision: "Scoped Personal Access Tokens (icfg_pat_)",
    rationale:
      "Provides bearer authentication for automation scripts, CI pipelines, and SDKs, stored strictly as SHA-256 hashes with prefix lookup.",
    alternative: "HTTP Basic Auth with user passwords (rejected: exposes raw user credentials and cannot be scoped independently).",
  },
  {
    id: "ADR-009",
    phase: "Phase 1",
    category: "security",
    area: "Authorization Model",
    decision: "Hierarchical Scoped RBAC (authz.Can)",
    rationale:
      "Evaluates permissions across an ancestor scope tree: Organization → Project → Environment → Service/Resource, supporting time-bound leases and role inheritance.",
    alternative: "Flat organization roles (rejected: cannot represent environment-specific developer restrictions).",
  },
  {
    id: "ADR-010",
    phase: "Phase 1",
    category: "security",
    area: "Audit Trail Integrity",
    decision: "Append-Only PostgreSQL Trigger + SHA-256 Hash Chain",
    rationale:
      "Database-level triggers block UPDATE and DELETE mutations, while each audit event hashes the previous record hash alongside its own payload to form a tamper-evident chain.",
    alternative: "Standard mutable log table (rejected: vulnerable to silent tampering by compromised accounts).",
  },
  {
    id: "ADR-011",
    phase: "Phase 1",
    category: "core",
    area: "Frontend Networking",
    decision: "Next.js Server-Side Same-Origin Proxy (/api/v1/[...path])",
    rationale:
      "The browser communicates solely with the Next.js origin, which forwards requests over the internal Docker network to the Go API, eliminating cross-origin cookie issues.",
    alternative: "Direct browser-to-API calls (rejected: exposes internal hostnames and requires complex CORS setup).",
  },
  {
    id: "ADR-012",
    phase: "Phase 1",
    category: "core",
    area: "Error Contract",
    decision: "RFC 9457 Problem Details (application/problem+json)",
    rationale:
      "Machine-readable structured error objects containing type, title, status, detail, instance, and request_id provide unambiguous error contracts across all clients.",
    alternative: "Ad-hoc JSON strings (rejected: inconsistent client error parsing across web and SDKs).",
  },
  {
    id: "ADR-013",
    phase: "Phase 2",
    category: "change-safety",
    area: "Config vs. Secrets",
    decision: "Distinct config_items vs. secret_refs URI Pointers",
    rationale:
      "Non-secret settings benefit from instant inline diffing in PostgreSQL, while sensitive credentials stay out of PostgreSQL via openbao:// URI pointers.",
    alternative: "Encrypted secrets inside config_versions (rejected: risks accidental plaintext exposure in diffs or logs).",
  },
  {
    id: "ADR-014",
    phase: "Phase 2",
    category: "change-safety",
    area: "Secret Engine Decoupling",
    decision: "Hexagonal SecretProvider Port & Adapter",
    rationale:
      "Decouples business logic from vendor APIs behind a Go port interface, allowing deterministic unit testing before attaching OpenBao in Phase 3.",
    alternative: "Hardcoded Vault HTTP calls inside change.Service (rejected: tightly couples core logic to external containers).",
  },
  {
    id: "ADR-015",
    phase: "Phase 2",
    category: "change-safety",
    area: "Rollback Semantics",
    decision: "Forward-Only Immutable Version Append",
    rationale:
      "Rolling back v15 → v14 creates v16 with v14's payload, preserving a 100% immutable historical ledger linked to the rollback Change Request.",
    alternative: "Deleting versions or mutating pointers backward (rejected: destroys audit history and breaks monotonic tracking).",
  },
  {
    id: "ADR-016",
    phase: "Phase 2",
    category: "change-safety",
    area: "Impact Graph Traversal",
    decision: "PostgreSQL WITH RECURSIVE CTE (Depth ≤ 5)",
    rationale:
      "Computes direct bindings and transitive service callers in a single sub-5ms query while preventing infinite cycles via a visited UUID array.",
    alternative: "Loading edges into Go memory via N+1 queries (rejected: high latency on deep dependency graphs).",
  },
  {
    id: "ADR-017",
    phase: "Phase 2",
    category: "security",
    area: "Separation of Duties",
    decision: "Domain Invariant Prohibiting Self-Approval",
    rationale:
      "Enforced in both Domain and Application layers (approver_user_id != requested_by) so governed environments always require peer review.",
    alternative: "Allowing ORG_ADMIN self-approval (rejected: defeats compliance and change-safety peer review).",
  },
  {
    id: "ADR-018",
    phase: "Phase 2",
    category: "change-safety",
    area: "Idempotent Mutations",
    decision: "Idempotency-Key Header on Change Requests",
    rationale:
      "Network retries or duplicate submissions return the existing ChangeRequest if the key matches, preventing duplicate alerts and approvals.",
    alternative: "Unchecked POST creation (rejected: produces duplicate pending requests on flaky connections).",
  },
  {
    id: "ADR-019",
    phase: "Phase 2",
    category: "change-safety",
    area: "Async Event Delivery",
    decision: "PostgreSQL Transactional Outbox (SKIP LOCKED)",
    rationale:
      "Commits domain mutations, audit rows, and outbox_events in one transaction for at-least-once delivery with zero external Redis or Kafka broker.",
    alternative: "Synchronous SMTP/webhook calls inside HTTP handlers (rejected: slows responses and drops events on timeouts).",
  },
  {
    id: "ADR-020",
    phase: "Phase 2",
    category: "change-safety",
    area: "Worker Deployment",
    decision: "Unified internal/worker (In-Process or Standalone)",
    rationale:
      "Runs inside cmd/server during local development for zero overhead, while cmd/worker scales out cleanly as dedicated worker replicas in production.",
    alternative: "Mandatory separate worker container on Day 1 (rejected: doubles local compile and container memory usage).",
  },
  {
    id: "ADR-021",
    phase: "Phase 2",
    category: "security",
    area: "Webhook Secret Storage",
    decision: "AES-256-GCM Envelope Encryption at Rest",
    rationale:
      "Encrypts webhook HMAC signing secrets with random 12-byte nonces and ICONFIGLY_MASTER_KEY so workers can sign payloads without plaintext DB storage.",
    alternative: "Plaintext webhook_secret column (rejected: exposes downstream endpoints to forgery if DB is leaked).",
  },
  {
    id: "ADR-022",
    phase: "Phase 2",
    category: "change-safety",
    area: "Local Email Testing",
    decision: "Mailpit SMTP & Web Catcher in Docker Compose",
    rationale:
      "Provides zero-cost local SMTP testing (:1025) and a web inbox UI (:8025) to verify HTML/text change notifications with zero external credentials.",
    alternative: "External cloud SMTP providers (rejected: requires paid API keys and risks leaking test emails externally).",
  },
];
