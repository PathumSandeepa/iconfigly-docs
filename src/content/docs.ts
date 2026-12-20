import type {
  CodeReferenceSpec,
  DocCategory,
  OSPlatformGuide,
  TestSuiteCommand,
} from "@/domain/docs";

export const osPlatformGuides: readonly OSPlatformGuide[] = [
  {
    os: "mac",
    name: "macOS (Apple Silicon & Intel)",
    badge: "Darwin / ARM64 & x86_64",
    prerequisites: [
      "macOS Ventura (13.0+) or macOS Sonoma (14.0+) / Sequoia (15.0+)",
      "Docker Desktop for Mac 4.25+ (enable VirtioFS and Rosetta 2 for fast container I/O)",
      "Alternative: Colima 0.6+ with docker CLI (colima start --cpu 4 --memory 8)",
      "Homebrew with Git installed (brew install git)",
    ],
    bootstrapCommands: `# 1. Navigate to the infra repository
cd iconfigly-infra

# 2. Boot the containerized stack (Postgres, OpenBao, Mailpit, API, Web, Docs)
docker compose up -d

# 3. Apply PostgreSQL versioned database migrations (000001 to 000019)
docker compose --profile tools run --rm migrate

# 4. Verify container health and OpenBao readiness
docker compose ps
curl -s http://localhost:8080/ready

# 5. Access local services:
# Control Plane Console: http://localhost:3000
# Docs & Product Site: http://localhost:3001
# Backend Go REST API: http://localhost:8080/health
# OpenBao Secret Engine: http://localhost:8200
# Mailpit Email Catcher: http://localhost:8025`,
    testCommands: `# Run Go unit, redaction, OpenBao, and PostgreSQL tests
docker exec -it iconfigly-api go test -v ./...

# Run Go race detector tests
docker exec -it iconfigly-api go test -race ./...

# Run Web lint check
docker exec -it iconfigly-web npm run lint

# Run Playwright End-to-End browser suites (Phases 1 to 4)
docker exec -it iconfigly-web npx playwright test

# Run containerized CLI and Polyglot SDK suites (Go, JS, Java 21)
docker compose --profile tools run --rm cli-dev
docker compose --profile tools run --rm sdk-test

# Verify Docs site typecheck and production build
docker exec -it iconfigly-docs npm run typecheck
docker exec -it iconfigly-docs npm run build`,
    architectureNotes: [
      "Native ARM64 containers on Apple Silicon (M1/M2/M3/M4) run Go, OpenBao, and Node near native speed.",
      "VirtioFS file sharing in Docker Desktop keeps hot-reload fast across host mounts.",
      "Ports 3000, 3001, 8080, 5432, 8200, and 8025 bind to 127.0.0.1 to avoid network exposure.",
    ],
  },
  {
    os: "linux",
    name: "Linux (Ubuntu / Debian / Fedora / Arch)",
    badge: "GNU / Linux x86_64 & aarch64",
    prerequisites: [
      "Kernel 5.15+ with cgroups v2 enabled",
      "Docker Engine 25.0+ and Docker Compose Plugin (docker-compose-v2)",
      "User added to the docker group: sudo usermod -aG docker $USER (log out and back in)",
      "Systemd service enabled: sudo systemctl enable --now docker",
    ],
    bootstrapCommands: `# 1. Navigate to infra directory
cd iconfigly-infra

# 2. Launch container stack (including OpenBao and openbao-init)
docker compose up -d

# 3. Run schema migrations (000001 to 000019)
docker compose --profile tools run --rm migrate

# 4. Confirm container health status
docker compose ps

# 5. Verify local endpoints and deep readiness
curl -s http://localhost:8080/health
curl -s http://localhost:8080/ready
curl -s http://localhost:3000 | head -n 5
curl -s http://localhost:3001 | head -n 5`,
    testCommands: `# Run all Go tests with coverage report
docker exec -t iconfigly-api go test -coverprofile=coverage.out ./...

# Run Go race detector
docker exec -t iconfigly-api go test -race ./...

# Run Next.js control plane E2E tests (Phases 1 to 4)
docker exec -t iconfigly-web npx playwright test

# Run containerized CLI and Polyglot SDK suites (Go, JS, Java 21)
docker compose --profile tools run --rm cli-dev
docker compose --profile tools run --rm sdk-test

# Run Next.js production build check
docker exec -t iconfigly-web npm run build

# Run Docs site typecheck and lint
docker exec -t iconfigly-docs npm run typecheck
docker exec -t iconfigly-docs npm run lint`,
    architectureNotes: [
      "Direct Linux epoll sockets give sub-millisecond latency for Go API calls.",
      "Native Linux filesystem access avoids bind-mount overhead.",
      "Keep localhost ports 3000, 3001, 8080, 5432, 8200, and 8025 allowed on loopback.",
    ],
  },
  {
    os: "windows",
    name: "Windows 11 / 10 (WSL2 & PowerShell)",
    badge: "Windows NT / WSL2 Linux Subsystem",
    prerequisites: [
      "Windows 11 64-bit (Build 22000+) or Windows 10 (Build 19044+)",
      "WSL2 installed with default Ubuntu distribution (wsl --install)",
      "Docker Desktop for Windows with WSL2 Backend Engine enabled in Settings",
      "PowerShell or Windows Terminal with bash / PowerShell profiles",
    ],
    bootstrapCommands: `# In PowerShell (or inside WSL2 terminal):
cd iconfigly-infra

# Start all containers in detached mode
docker compose up -d

# Run database migrations (000001 to 000019)
docker compose --profile tools run --rm migrate

# Check container status
docker compose ps

# Test endpoints via PowerShell:
(Invoke-WebRequest -Uri 'http://127.0.0.1:3000' -UseBasicParsing).StatusCode
(Invoke-WebRequest -Uri 'http://127.0.0.1:3001' -UseBasicParsing).StatusCode
(Invoke-WebRequest -Uri 'http://127.0.0.1:8080/ready' -UseBasicParsing).Content`,
    testCommands: `# Run Go unit and integration tests
docker exec -it iconfigly-api go test ./...

# Run Go tests with race detection
docker exec -it iconfigly-api go test -race ./...

# Run Playwright E2E browser tests in web container (Phases 1 to 4)
docker exec -it iconfigly-web npx playwright test

# Run containerized CLI and Polyglot SDK suites (Go, JS, Java 21)
docker compose --profile tools run --rm cli-dev
docker compose --profile tools run --rm sdk-test

# Run TypeScript check and build in docs container
docker exec -it iconfigly-docs npm run typecheck
docker exec -it iconfigly-docs npm run build`,
    architectureNotes: [
      "Docker named volumes (web_node_modules, docs_node_modules, postgres_data) avoid slow cross-OS NTFS translation.",
      "WATCHPACK_POLLING=true is configured in compose.yaml so Next.js Turbopack picks up Windows file saves reliably.",
      "Keep openbao/bootstrap.sh in LF line endings via .gitattributes so container shell init runs cleanly.",
    ],
  },
];

export const testSuiteCommands: readonly TestSuiteCommand[] = [
  {
    name: "Go Unit, Redaction & OpenBao Suites",
    target: "api",
    command: "docker exec -it iconfigly-api go test ./...",
    purpose:
      "Runs all internal Go packages covering Auth, RBAC, Audit hash chains, Blast-Radius CTEs, SecretString redaction, OpenBao provider contracts, and Break-Glass rules.",
    expectation: "ok github.com/PathumSandeepa/iconfigly-api/internal/... across all packages (0 failures).",
  },
  {
    name: "Go Race Condition Detector",
    target: "api",
    command: "docker exec -it iconfigly-api go test -race ./...",
    purpose:
      "Instruments Go binaries with the race detector to catch concurrent memory access bugs in workers, pgxpool, and HTTP handlers.",
    expectation: "Passes with zero race reports across OutboxWorker, ExpiryWorker, and handlers.",
  },
  {
    name: "Go Test Coverage Profile",
    target: "api",
    command:
      "docker exec -it iconfigly-api go test -coverprofile=coverage.out ./... && docker exec -it iconfigly-api go tool cover -func=coverage.out",
    purpose:
      "Calculates statement coverage across domain entities, repositories, redaction utilities, and provider adapters.",
    expectation: "Prints per-function coverage with > 90% coverage in core domain packages.",
  },
  {
    name: "Playwright Phase 3 OpenBao & Break-Glass Suite",
    target: "web",
    command: "docker exec -it iconfigly-web npx playwright test e2e/phase3-openbao-leases.spec.ts",
    purpose:
      "Automates OpenBao verification, cryptographic KV v2 rotation, dynamic ephemeral SQL credential generation, early revocation, and Break-Glass post-incident review.",
    expectation: "Full Phase 3 E2E browser flow passes against live OpenBao, Mailpit, and PostgreSQL containers.",
  },
  {
    name: "Playwright Phase 4 Runtime, Fleet & Rollout Suite",
    target: "web",
    command: "docker exec -it iconfigly-web npx playwright test e2e/phase4-rollout-and-drift.spec.ts",
    purpose:
      "Verifies runtime bundle 304 ETag caching, Fleet & Drift instance tables, SDK quick-start drawer tabs, and 0/3 -> 2/3 -> 3/3 live rollout convergence.",
    expectation: "Phase 4 Playwright E2E spec passes against live API, PostgreSQL, and OpenBao containers.",
  },
  {
    name: "CLI & Polyglot SDK Suites (Docker Tools Profile)",
    target: "infra",
    command: "docker compose --profile tools run --rm cli-dev && docker compose --profile tools run --rm sdk-test",
    purpose:
      "Executes Go 1.27.2 CLI tests, Node.js 26 SDK build and node:test suites, Go SDK -race tests, and Java 21 / Maven mvn -B verify without local toolchains.",
    expectation: "All four companion runtime repositories compile cleanly and pass 100% of unit and contract suites.",
  },
  {
    name: "Playwright Full E2E Regression Suite",
    target: "web",
    command: "docker exec -it iconfigly-web npx playwright test",
    purpose:
      "Launches headless Chromium to verify Phase 1 catalog and RBAC, Phase 2 change requests, Phase 3 OpenBao leases, and Phase 4 fleet rollouts end to end.",
    expectation: "All Phase 1 through Phase 4 Playwright specs pass with zero failures.",
  },
  {
    name: "Frontend Lint & TypeScript Check",
    target: "web",
    command: "docker exec -it iconfigly-web npm run lint && docker exec -it iconfigly-web npm run typecheck",
    purpose:
      "Validates ESLint rules and TypeScript types across App Router pages, features, and domain contracts.",
    expectation: "Exits with code 0, zero errors, zero warnings.",
  },
  {
    name: "Database Migration & Readiness Check",
    target: "infra",
    command: "docker compose --profile tools run --rm migrate version",
    purpose:
      "Checks the active PostgreSQL schema migration version against migration files 000001 to 000019.",
    expectation: "Outputs active migration version 19 (000019_create_service_rollouts).",
  },
];

export const codeReferenceSpecs: readonly CodeReferenceSpec[] = [
  {
    layer: "API Backend (Go 1.27)",
    packageOrModule: "internal/secretprovider",
    symbol: "OpenBaoProvider",
    kind: "Adapter",
    signature: "func NewOpenBaoProvider(baseURL, token string, timeout time.Duration) (*OpenBaoProvider, error)",
    description:
      "Zero-dependency Go net/http client for OpenBao supporting KV v2 reads and rotations, Database dynamic SQL leases, lease revocation, and /v1/sys/health probes.",
    details: [
      "Resolves openbao://<mount>/<path>#<field> URIs via /v1/secret/data/* with optional version hints.",
      "Generates 32-byte cryptographically random passwords on RotateSecret and writes new KV v2 versions.",
      "Issues temporary PostgreSQL roles via /v1/database/creds/<role> and revokes them via /v1/sys/leases/revoke.",
      "Wraps every returned secret and password in redact.SecretString so raw values never enter logs.",
    ],
  },
  {
    layer: "API Backend (Go 1.27)",
    packageOrModule: "internal/shared/redact",
    symbol: "SecretString",
    kind: "Value Object",
    signature: "func NewSecretString(raw string) SecretString",
    description:
      "Type-level secret wrapper that prevents resolved passwords or tokens from leaking into stdout logs, JSON payloads, or audit metadata.",
    details: [
      "Overrides String(), GoString(), MarshalJSON(), and LogValue() to always return [REDACTED].",
      "Permits reading the raw value only through an explicit .Expose() call inside the final HTTP DTO serializer.",
      "Paired with SanitizeMap() inside audit.Service.Record to scrub nested password, secret, and token keys.",
    ],
  },
  {
    layer: "API Backend (Go 1.27)",
    packageOrModule: "internal/access",
    symbol: "TriggerBreakGlassAccess",
    kind: "Service",
    signature:
      "func (s *Service) TriggerBreakGlassAccess(ctx context.Context, actor *auth.Actor, projectID uuid.UUID, cmd BreakGlassCmd) (*AccessRequest, error)",
    description:
      "Grants bounded emergency access (15 to 60 minutes) during production outages while firing CRITICAL alerts and queuing mandatory post-incident audit review.",
    details: [
      "Validates access.break_glass permission, incident ticket format (e.g. INC-2026-0842), and 20-character minimum reason.",
      "Rate-limits activations to 2 per user within 24 hours and creates the expiring role_binding atomically.",
      "Enqueues a CRITICAL outbox alert for admins and sets post_incident_status to PENDING_REVIEW.",
      "Peer reviewers inspect session actions via GetBreakGlassAuditWindow and sign off with Separation of Duties.",
    ],
  },
  {
    layer: "API Backend (Go 1.27)",
    packageOrModule: "internal/access",
    symbol: "IssueDynamicCredentialsForAccess",
    kind: "Service",
    signature:
      "func (s *Service) IssueDynamicCredentialsForAccess(ctx context.Context, actor *auth.Actor, projectID, reqID uuid.UUID) (*DynamicCredentials, error)",
    description:
      "Issues an on-demand OpenBao PostgreSQL username and password for an active temporary database access grant without persisting the password.",
    details: [
      "Verifies the caller is the original requester, the grant is ACTIVE, and remaining TTL is greater than zero.",
      "Calls OpenBaoProvider.IssueDynamicLease and stores only openbao_lease_id and ephemeral_username in secret_leases.",
      "Returns the copy-once credentials and a ready-to-run psql connection string.",
      "ExpiryWorker drops the SQL role on expiry or early revoke and retries REVOCATION_FAILED leases every 30s.",
    ],
  },
  {
    layer: "API Backend (Go 1.27)",
    packageOrModule: "internal/auth",
    symbol: "HandleLogin",
    kind: "Handler",
    signature: "func (h *Handler) HandleLogin(w http.ResponseWriter, r *http.Request)",
    description:
      "Authenticates user credentials with Argon2id, creates a revocable server-side PostgreSQL session, and sets an HttpOnly SameSite=Lax cookie.",
    details: [
      "Decodes the JSON LoginRequest payload with email and password.",
      "Calls AuthService.Authenticate(ctx, email, password) to verify Argon2id hashes.",
      "Sets a sliding session cookie with HttpOnly, SameSite=Lax, and 7-day Max-Age.",
      "Writes the login event to the append-only SHA-256 audit ledger.",
    ],
  },
  {
    layer: "API Backend (Go 1.27)",
    packageOrModule: "internal/audit",
    symbol: "Record",
    kind: "Service",
    signature:
      "func (r *Recorder) Record(ctx context.Context, tx pgx.Tx, evt Event) (*AuditEvent, error)",
    description:
      "Appends a tamper-evident event to audit_logs by sanitizing metadata and computing a SHA-256 hash linked to the previous record.",
    details: [
      "Runs redact.SanitizeMap over event metadata before persisting to PostgreSQL.",
      "Locks the chain head inside the active transaction to guarantee strict ordering.",
      "Computes record_hash = SHA256(previous_hash || actor_id || action || payload || timestamp).",
      "Database triggers block any UPDATE or DELETE statements on audit_logs.",
    ],
  },
  {
    layer: "Web Frontend (Next.js 16)",
    packageOrModule: "src/app/api/v1/[...path]",
    symbol: "BFFProxyRouteHandler",
    kind: "Route Handler",
    signature:
      "export async function GET(request: NextRequest, { params }: { params: { path: string[] } })",
    description:
      "Next.js server-side same-origin proxy forwarding console requests to the Go API over the private Docker network.",
    details: [
      "Removes CORS complexity and forwards SameSite=Lax HttpOnly session cookies safely.",
      "Strips stale session cookies on public login and initial setup routes.",
      "Propagates X-Request-Id and X-Forwarded-For headers into upstream API calls.",
      "Passes RFC 9457 Problem Details payloads directly back to UI components.",
    ],
  },
  {
    layer: "Web Frontend (Next.js 16)",
    packageOrModule: "src/features/secretrefs",
    symbol: "EphemeralCredentialModal",
    kind: "Component",
    signature: "export function EphemeralCredentialModal(props: EphemeralCredentialModalProps)",
    description:
      "Copy-once credential modal rendering temporary OpenBao SQL usernames, passwords, psql commands, and a live lease TTL countdown.",
    details: [
      "Fetches credentials on demand via POST /access-requests/{id}/credentials.",
      "Clears sensitive values from component state when closed so passwords are never cached.",
      "Displays live remaining time until ExpiryWorker drops the PostgreSQL role.",
    ],
  },
  {
    layer: "API Backend (Go 1.27)",
    packageOrModule: "internal/runtime",
    symbol: "AssembleBundle",
    kind: "Service",
    signature:
      "func (s *Service) AssembleBundle(ctx context.Context, actor access.Actor, query BundleQuery) (*RuntimeBundle, bool, error)",
    description:
      "Assembles active service configs, resource metadata, and resolved secrets into a unified RuntimeBundle with deterministic SHA-256 ETag caching.",
    details: [
      "Evaluates config.read and (when resolve_secrets=true) secretref.resolve via Hierarchical Authorizer.",
      "Computes VersionVector ETag first and short-circuits HTTP 304 Not Modified before calling OpenBao.",
      "Normalizes resource metadata into <RESOURCE_SLUG_UPPER_SNAKE>_<METADATA_KEY> inside redact.SecretString maps.",
    ],
  },
  {
    layer: "API Backend (Go 1.27)",
    packageOrModule: "internal/telemetry",
    symbol: "RecordHeartbeat",
    kind: "Service",
    signature:
      "func (s *Service) RecordHeartbeat(ctx context.Context, actor access.Actor, cmd HeartbeatCmd) (*HeartbeatResponse, error)",
    description:
      "Ingests CLI and SDK heartbeats, compares active version vectors against latest catalog state, and updates live service_rollouts convergence.",
    details: [
      "Deduplicates instances using composite key (environment_id, service_id, instance_id).",
      "Detects multi-dimensional drift across SERVICE_CONFIG, RESOURCE_METADATA, and SECRET_REF.",
      "Transitions service_rollouts from IN_PROGRESS to COMPLETED automatically when 100% of active pods reach IN_SYNC.",
    ],
  },
  {
    layer: "API Backend (Go 1.27)",
    packageOrModule: "internal/worker",
    symbol: "DriftWorker",
    kind: "Worker",
    signature: "func (w *DriftWorker) Run(ctx context.Context)",
    description:
      "Periodic 30-second background sweeper that marks silent instances STALE, flags stalled rollouts with outbox alerts, and prunes historical heartbeats.",
    details: [
      "Marks IN_SYNC or DRIFTED instances STALE when last_seen_at exceeds HeartbeatStaleSeconds (default 90s).",
      "Transitions IN_PROGRESS service_rollouts to STALLED after RolloutStallMinutes (default 10m) with drifted_instances > 0.",
      "Emits telemetry.drift_detected outbox alerts (WARNING in non-prod, CRITICAL in PROD) and telemetry.rollout_stalled audit rows.",
      "Prunes DEREGISTERED and STALE instance_heartbeats older than 7 days to keep tables lean.",
    ],
  },
  {
    layer: "Web Frontend (Next.js 16)",
    packageOrModule: "src/features/telemetry",
    symbol: "RolloutProgressBar",
    kind: "Component",
    signature: "export function RolloutProgressBar(props: RolloutProgressBarProps)",
    description:
      "Live convergence progress panel on Change Request details polling every 5 seconds with TanStack Query to show Updated, Drifted, and Stale fleet counts.",
    details: [
      "Displays overall rollout status badge (IN_PROGRESS, COMPLETED, STALLED, SUPERSEDED) and percentage bar.",
      "Breaks down affected services with expandable drifted instance rows showing exact VersionVector mismatches.",
      "Paired with FleetInstanceTable and SdkQuickStartDrawer (CLI, Node.js, Go, Java tabs) on Service Context pages.",
    ],
  },
  {
    layer: "Developer CLI (iconfigly-cli)",
    packageOrModule: "internal/runner",
    symbol: "Supervisor",
    kind: "Supervisor",
    signature: "func (s *Supervisor) Run(ctx context.Context, opts RunOptions) (int, error)",
    description:
      "Flagship zero-disk process supervisor behind iconfigly run that injects resolved runtime bundles into child memory and manages heartbeat and shutdown lifecycles.",
    details: [
      "Loads PAT from ~/.config/iconfigly/credentials.json after enforcing strict 0600 file permissions.",
      "Merges os.Environ() with bundle.FlatEnv directly in os/exec cmd.Env without writing any .env file to disk.",
      "Runs a ±15% jittered heartbeat loop (supporting --watch hot-restarts on reload_required) and forwards SIGINT/SIGTERM.",
      "Calls POST /api/v1/telemetry/deregister on exit and propagates the child process exit code.",
    ],
  },
  {
    layer: "Polyglot SDKs (JS & Go)",
    packageOrModule: "@iconfigly/sdk (iconfigly-sdk-js)",
    symbol: "IconfiglyClient",
    kind: "Client",
    signature: "class IconfiglyClient extends EventEmitter { load(): Promise<RuntimeBundle>; close(): Promise<void> }",
    description:
      "Zero-dependency Node.js 20-26 TypeScript SDK with private #bundle storage, O(1) typed getters, ETag 304 polling, and automatic SIGTERM deregistration.",
    details: [
      "Uses native fetch, AbortSignal.timeout, and .unref() timers so background loops never block graceful exit.",
      "Hides resolved secrets inside private #bundle fields to prevent accidental console.log(client) dumps.",
      "Emits configUpdated and driftDetected events whenever ETag refresh detects a new VersionVector.",
    ],
  },
  {
    layer: "Polyglot SDKs (JS & Go)",
    packageOrModule: "iconfigly-sdk-go",
    symbol: "NewClient",
    kind: "Client",
    signature: "func NewClient(ctx context.Context, opts Options) (*Client, error)",
    description:
      "100% standard-library Go 1.27 SDK storing RuntimeBundle snapshots in atomic.Pointer for lock-free high-throughput reads.",
    details: [
      "Zero external dependencies in go.mod (uses net/http, sync/atomic, context, and math/rand/v2).",
      "Atomically swaps *RuntimeBundle on HTTP 200 and skips allocation on HTTP 304 Not Modified.",
      "Invokes optional OnUpdate(old, new) callbacks and deregisters cleanly on Close(ctx).",
    ],
  },
  {
    layer: "Java 21 & Spring Boot 3.4 Starter",
    packageOrModule: "dev.iconfigly.spring",
    symbol: "IconfiglyPropertySource",
    kind: "PropertySource",
    signature: "public Object getProperty(String name)",
    description:
      "Injects live RuntimeBundle keys into Spring Boot Environment before beans initialize so @Value and @ConfigurationProperties resolve transparently.",
    details: [
      "Registered via IconfiglyEnvironmentPostProcessor and AutoConfiguration.imports for Spring Boot 3.4.",
      "Checks exact bundle.flatEnv() key match before normalizing dot/kebab-case names to UPPER_SNAKE_CASE.",
      "Auto-deregisters the SDK instance on ContextClosedEvent or JVM shutdown.",
    ],
  },
];

export const documentationCategories: readonly DocCategory[] = [
  {
    id: "getting-started",
    title: "1. Cluster Deployment & Initial Setup",
    summary:
      "Run the full iconfigly stack locally in minutes with Docker Compose and zero cloud cost.",
    sections: [
      {
        id: "prerequisites",
        title: "Prerequisites & Stack Overview",
        description:
          "The entire stack runs in containers under Docker Desktop, Colima, or Linux Docker Engine. No cloud account or license key is required.",
        codeExample: "docker --version && docker compose version",
        bulletPoints: [
          "Docker Desktop 4.25+ or Docker Engine 25+ with Compose v2",
          "Port 3000 for the Next.js Control Plane Console (iconfigly-web)",
          "Port 3001 for the Docs & Product Site (iconfigly-docs)",
          "Port 8080 for the Go REST API engine (iconfigly-api)",
          "Port 5432 for PostgreSQL 18 with native uuidv7() support",
          "Port 8200 for OpenBao 2.1.0 Secret Engine and port 8025 for Mailpit Web UI",
        ],
      },
      {
        id: "bootstrap",
        title: "Starting the Infrastructure",
        description:
          "From iconfigly-infra, boot all containers in detached mode. Healthcheck gates wait for PostgreSQL, OpenBao, and openbao-init before starting the API.",
        codeExample:
          "cd iconfigly-infra\ndocker compose up -d\ndocker compose --profile tools run --rm migrate",
        bulletPoints: [
          "docker compose up -d starts postgres, openbao, openbao-init, mailpit, api, web, and docs",
          "openbao-init mounts KV v2 and Database Dynamic Secrets engines automatically",
          "The migrate profile applies SQL migrations 000001 through 000019",
          "GET http://localhost:8080/ready verifies both PostgreSQL and OpenBao connectivity",
        ],
      },
    ],
  },
  {
    id: "catalog-management",
    title: "2. Service & Infrastructure Catalog",
    summary:
      "Track projects, environment tiers, microservices, and shared resources with explicit dependency bindings.",
    sections: [
      {
        id: "environment-tiers",
        title: "Environment Tiers & Lifecycle Isolation",
        description:
          "Each project defines isolated environment tiers (DEV, QA, UAT, PROD) with independent resource bindings and approval rules.",
        bulletPoints: [
          "DEV: Sandbox tier with fast write access for engineering teams",
          "QA: Integration testing tier with isolated test bindings",
          "UAT: Pre-production staging tier matching production topology",
          "PROD: Production tier guarded by multi-approver governance and immutable audit logs",
        ],
      },
      {
        id: "resources-and-bindings",
        title: "Infrastructure Resources & Binding Matrix",
        description:
          "Register shared infrastructure (PostgreSQL, Redis, Kafka, S3, External APIs) and bind services per environment to power blast-radius impact checks.",
        bulletPoints: [
          "Supported resource types: POSTGRES, REDIS, KAFKA, S3, EXTERNAL_API",
          "Many-to-many service_resource_bindings avoid duplicate resource records",
          "service_dependencies map direct RPC and event consumer edges between services",
          "Recursive CTE queries score downstream impact across up to 5 dependency hops",
        ],
      },
    ],
  },
  {
    id: "rbac-governance",
    title: "3. Scoped RBAC & Access Evaluation",
    summary:
      "Deny-by-default hierarchical authorization with time-boxed temporary access and Break-Glass controls.",
    sections: [
      {
        id: "scope-tree",
        title: "Hierarchical Scope Resolution",
        description:
          "Permissions evaluate down the scope tree: Organization -> Project -> Environment -> Service / Resource. Parent grants inherit downward unless overridden.",
        bulletPoints: [
          "SUPER_ADMIN: Global cluster administrator across all organizations",
          "ORG_ADMIN / ENV_ADMIN: Governance, approval, and post-incident review authority",
          "SERVICE_LEAD: Operational control and break-glass eligibility for owned services",
          "DEVELOPER: Read and write permissions for assigned services and lower tiers",
          "VIEWER: Read-only access to catalog definitions and dependency graphs",
        ],
      },
      {
        id: "who-has-access",
        title: "Reverse-Lookup Access Inspector",
        description:
          "The Who Has Access inspector joins direct role bindings, team memberships, and ancestor grants into a live effective-permission view.",
        bulletPoints: [
          "Answers who can read or change a specific production database or service",
          "Flags unexpected privilege paths across teams and inherited scopes",
          "Tracks both permanent role bindings and expiring temporary access leases",
        ],
      },
    ],
  },
  {
    id: "audit-trail",
    title: "4. Cryptographic Immutable Audit Trail",
    summary:
      "Tamper-evident audit ledger backed by PostgreSQL triggers, metadata redaction, and SHA-256 hash chains.",
    sections: [
      {
        id: "hash-chain",
        title: "Append-Only Hash Chaining Algorithm",
        description:
          "Every mutation records an immutable audit row whose record_hash hashes the previous row digest together with the sanitized event payload.",
        codeExample: "record_hash = SHA256(previous_hash || actor_id || action || payload || timestamp)",
        bulletPoints: [
          "PostgreSQL triggers reject any UPDATE or DELETE on audit_logs",
          "redact.SanitizeMap scrubs sensitive keys before metadata hits PostgreSQL",
          "GET /api/v1/audit/verify validates the full hash chain on demand",
          "Break-Glass sessions link directly to filtered audit-window queries for post-incident review",
        ],
      },
    ],
  },
  {
    id: "api-reference",
    title: "5. REST API & Error Contracts",
    summary:
      "Machine-readable RFC 9457 Problem Details responses and versioned REST endpoints.",
    sections: [
      {
        id: "problem-details",
        title: "RFC 9457 Structured Error Contract",
        description:
          "All API errors return application/problem+json with predictable machine-readable fields and trace IDs.",
        codeExample:
          '{\n  "type": "https://iconfigly.dev/errors/unauthorized",\n  "title": "Unauthorized",\n  "status": 401,\n  "detail": "Invalid or expired session cookie.",\n  "instance": "/api/v1/auth/me",\n  "request_id": "019488d5-1c3a-78f0-b9df-2cf39810a901"\n}',
        bulletPoints: [
          "Consistent error schema across web UI, CLI, and language SDKs",
          "request_id correlation header carried through middleware and SQL logs",
          "Field-level validation maps returned on malformed request payloads",
        ],
      },
    ],
  },
  {
    id: "openbao-secrets",
    title: "6. OpenBao Secret Engine, Dynamic Leases & Break-Glass",
    summary:
      "Zero-plaintext secret rotation, ephemeral PostgreSQL roles, and audited emergency access powered by OpenBao 2.1.0.",
    sections: [
      {
        id: "openbao-kv-and-leases",
        title: "KV v2 Rotation & Ephemeral SQL Credentials",
        description:
          "iconfigly stores openbao:// URI pointers instead of raw secrets. Applying a SECRET_ROTATION Change Request rotates credentials in OpenBao KV v2, and approved database access grants issue temporary PostgreSQL users via OpenBao Database Dynamic Secrets.",
        codeExample:
          "POST /api/v1/projects/{projectID}/secret-refs/{secretRefID}/verify\nPOST /api/v1/projects/{projectID}/access-requests/{reqID}/credentials\nGET  /api/v1/integrations/status",
        bulletPoints: [
          "openbao-init configures secret/ (KV v2) and database/ (dynamic SQL roles) automatically",
          "Dynamic passwords are returned once over HTTPS and never persisted in secret_leases",
          "ExpiryWorker drops expired or revoked roles in OpenBao and retries REVOCATION_FAILED leases every 30s",
          "redact.SecretString prevents accidental secret output in fmt, JSON, or slog",
        ],
      },
      {
        id: "break-glass-governance",
        title: "Emergency Break-Glass & Post-Incident Review",
        description:
          "On-call leads can activate immediate access during production outages for up to 60 minutes with a mandatory incident ticket, instant CRITICAL alerts, and required peer admin review.",
        codeExample:
          "POST /api/v1/projects/{projectID}/access-requests/break-glass\nGET  /api/v1/projects/{projectID}/access-requests/{reqID}/audit-window\nPOST /api/v1/projects/{projectID}/access-requests/{reqID}/post-incident-review",
        bulletPoints: [
          "Hard cap of 15 to 60 minutes and max 2 activations per user per 24 hours",
          "Mandatory incident ticket ID (e.g. INC-2026-0842) and minimum 20-character justification",
          "Immediate CRITICAL alerts sent via In-App inbox, Mailpit SMTP, and HMAC webhooks",
          "Separation of Duties enforces reviewer != requester on post-incident sign-off",
        ],
      },
    ],
  },
  {
    id: "cli-sdks-fleet",
    title: "7. Developer CLI, Polyglot SDKs & Live Fleet Drift",
    summary:
      "Consume runtime bundles with 304 ETag caching, inject OpenBao secrets in memory with iconfigly-cli, and monitor rollout convergence across JS, Go, and Java SDKs.",
    sections: [
      {
        id: "cli-zero-disk-run",
        title: "Developer CLI (iconfigly-cli / icfg) Command Manual",
        description:
          "Authenticate once with a Personal Access Token (enforcing 0600 permissions on ~/.config/iconfigly/credentials.json), inspect service topology, diff environments, fetch ephemeral database leases, and execute services with zero-disk in-memory secret injection.",
        codeExample:
          "iconfigly login --url http://localhost:8080 --token $ICONFIGLY_TOKEN\niconfigly whoami --output table\niconfigly service context payment-service --project core-banking --env uat\niconfigly config pull payment-service --project core-banking --env uat --format env\niconfigly config diff payment-service --project core-banking --from-env uat --to-env prod\niconfigly run --project core-banking --service payment-service --env uat --watch -- npm start\niconfigly access request --project core-banking --env prod --resource payments-db --role VIEWER --duration 60 --reason \"Investigate checkout timeout\"\niconfigly access credentials <request-id> --project core-banking --psql",
        bulletPoints: [
          "iconfigly run merges config_items, bound resource metadata (<RESOURCE_SLUG_UPPER_SNAKE>_<KEY>), and resolved OpenBao secrets into child cmd.Env with zero .env files on disk",
          "--watch automatically restarts the child process when a heartbeat reply reports reload_required: true",
          "Forwards SIGINT/SIGTERM to the child process, reports CLI heartbeats every 30s (±15% jitter), and calls POST /api/v1/telemetry/deregister on exit",
          "iconfigly access credentials --psql launches an interactive psql session with ephemeral PGPASSWORD injected strictly in memory",
        ],
      },
      {
        id: "polyglot-sdks",
        title: "Polyglot Runtime SDKs (Node.js, Go & Java 21 / Spring Boot 3.4)",
        description:
          "Embed official, zero-overhead SDKs directly inside microservices to load atomic RuntimeBundles at startup, poll with conditional If-None-Match ETags (< 2ms 304 Not Modified without hitting OpenBao), and report live heartbeats.",
        codeExample:
          "// Node.js / TypeScript (@iconfigly/sdk - zero runtime deps, ESM + CJS)\nconst client = new IconfiglyClient({ apiUrl, token, project: \"core-banking\", service: \"payment-service\", environment: \"uat\" });\nawait client.load(); // private #bundle, O(1) get()/getNumber()/getBoolean()/getResource()/getSecret()\n\n// Go 1.27 (iconfigly-sdk-go - 100% stdlib, atomic.Pointer[RuntimeBundle])\ncfg, err := iconfigly.NewClient(ctx, iconfigly.Options{APIURL: apiURL, Token: token, Project: \"core-banking\", Service: \"payment-service\", Environment: \"uat\"})\ndefer cfg.Close(ctx)\n\n# Java 21 & Spring Boot 3.4 (iconfigly-sdk-ja - EnvironmentPostProcessor)\niconfigly:\n  enabled: true\n  api-url: http://localhost:8080\n  project: core-banking\n  service: payment-service\n  environment: uat",
        bulletPoints: [
          "Node.js SDK (@iconfigly/sdk): native fetch, .unref() jittered timers, private #bundle snapshot, and EventEmitter configUpdated / driftDetected hooks",
          "Go SDK (iconfigly-sdk-go): zero third-party deps in go.mod, lock-free atomic.Pointer reads, OnUpdate(old, new) callbacks, and context-aware Close(ctx)",
          "Java 21 & Spring Boot 3.4 Starter (iconfigly-sdk-ja): two-module Maven build (iconfigly-client + iconfigly-spring-boot-starter) normalizing @Value(\"${payment.retry.count}\") to PAYMENT_RETRY_COUNT automatically",
          "All SDKs apply uniform ±15% jitter (ADR-035) to prevent synchronized thundering-herd polls after mass deployments",
        ],
      },
      {
        id: "polyglot-sdks-fleet",
        title: "Runtime Bundle ETag, Rollout Convergence & Drift State Machine",
        description:
          "Close the loop between Control Plane state and running fleets. Applying a Change Request initializes a service_rollouts tracker and evaluates every instance heartbeat against the full VersionVector (ConfigVersion + ResourceVersions + SecretVersions).",
        codeExample:
          "GET  /api/v1/runtime/bundle?project=...&service=...&env=uat&resolve_secrets=true\nPOST /api/v1/telemetry/heartbeat\nPOST /api/v1/telemetry/deregister\nGET  /api/v1/projects/{projectID}/services/{serviceSlug}/fleet?env=uat\nGET  /api/v1/projects/{projectID}/change-requests/{changeID}/rollouts",
        bulletPoints: [
          "4-state instance lifecycle: IN_SYNC, DRIFTED (mismatch in config, bound resource, or secret version), STALE (no heartbeat for 90s), and DEREGISTERED (graceful shutdown)",
          "Rollout convergence auto-transitions IN_PROGRESS -> COMPLETED when 100% of active instances report IN_SYNC, emitting rollout.completed to outbox_events",
          "Background DriftWorker sweeps every 30s: marks 90s-silent instances STALE, flags 10m-stalled rollouts with WARNING/CRITICAL outbox alerts, and prunes 7-day-old stale records",
          "iconfigly-web displays live 5s-polling RolloutProgressBar, FleetInstanceTable, Dashboard Fleet Health cards, and the interactive 4-tab SdkQuickStartDrawer",
        ],
      },
    ],
  },
];
