"use client";

import { Activity, ArrowUpRight, CircleCheck, GitBranch, Layers, Lock, ShieldCheck, Terminal } from "lucide-react";
import { accessColumns, accessRows, auditChain, environmentTiers, sampleResources } from "@/content/samples";
import { AppLink } from "@/components/ui/app-link";
import { FeatureIcon } from "@/components/icons/feature-icon";
import { cn } from "@/lib/utils";

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="relative w-full scroll-mt-24 bg-void py-20 text-white md:py-28"
    >
      <div className="mx-auto w-full max-w-[90rem] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-lime">
              The New Standard
            </span>
            <h2
              id="capabilities-heading"
              className="mt-2 font-display text-4xl font-bold leading-[1.02] tracking-[-0.025em] text-white sm:text-6xl"
            >
              Core Platform <span className="italic font-semibold">Capabilities.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#C4C4C4] md:text-right sm:text-base">
            Single-pane service topology, scoped RBAC with OpenBao leases, tamper-evident audits, and zero-disk CLI &amp;
            polyglot SDK runtime delivery.
          </p>
        </div>

        {/* Affinity-style high-contrast alternating numbered editorial cards */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Card 1/4: Dark Charcoal (#211D1D) */}
          <div className="flex flex-col justify-between gap-6 rounded-[20px] border border-hairline bg-charcoal p-7 md:p-9 lg:col-span-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-studio-cyan">
                  <Layers className="size-3.5" />
                  1/4 &middot; Service Catalog
                </span>
                <h3 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
                  Single-Pane Service &amp; Resource Topology
                </h3>
                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#C4C4C4]">
                  Register microservices and shared infrastructure across DEV, QA, UAT, and PROD, then map every
                  many-to-many binding and OpenBao secret pointer in one place.
                </p>
              </div>
              <AppLink
                href="/docs#catalog-management"
                aria-label="Read Service Catalog documentation"
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-[12px] bg-white text-void transition-colors hover:bg-lime"
              >
                <ArrowUpRight className="size-4" />
              </AppLink>
            </div>

            <div className="rounded-[16px] border border-hairline bg-void/70 p-5">
              <div className="grid grid-cols-4 gap-2">
                {environmentTiers.map((tier, idx) => (
                  <span
                    key={tier}
                    className={cn(
                      "rounded-[10px] border py-2 text-center font-mono text-xs font-bold",
                      idx === 3
                        ? "border-studio-cyan bg-studio-cyan text-ink"
                        : "border-hairline bg-elevated text-[#D8D8D8]",
                    )}
                  >
                    {tier}
                  </span>
                ))}
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {sampleResources.map((resource) => (
                  <div
                    key={resource.name}
                    className="flex items-center justify-between gap-2 rounded-[10px] border border-hairline bg-elevated px-3 py-2.5 text-xs"
                  >
                    <span className="flex min-w-0 items-center gap-2 font-semibold text-white">
                      <FeatureIcon name={resource.icon} className="size-4 shrink-0 text-studio-cyan" />
                      <span className="truncate font-mono">{resource.name}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[10px] font-bold text-muted">{resource.kind}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2/4: Warm Cream (#EFE9DE) editorial contrast card like Affinity's 2/5 */}
          <div className="flex flex-col justify-between gap-6 rounded-[20px] bg-cream p-7 text-ink md:p-9 lg:col-span-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#373434]">
                  <Lock className="size-3.5" />
                  2/4 &middot; Scoped RBAC &amp; Leases
                </span>
                <h3 className="mt-3 font-display text-3xl font-bold leading-tight text-void sm:text-4xl">
                  Granular Access &amp; Ephemeral DB Roles
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#373434]">
                  Grant roles at Org, Project, or Environment scope, issue temporary OpenBao SQL credentials, and audit
                  effective access in real time.
                </p>
              </div>
              <AppLink
                href="/docs#rbac-governance"
                aria-label="Read Scoped Access documentation"
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-[12px] bg-void text-white transition-colors hover:bg-charcoal"
              >
                <ArrowUpRight className="size-4" />
              </AppLink>
            </div>

            <div className="rounded-[16px] border border-void/10 bg-white p-4 text-ink">
              <div className="grid grid-cols-[auto_repeat(3,minmax(0,1fr))] gap-1.5 text-xs">
                <span aria-hidden />
                {accessColumns.map((col) => (
                  <span key={col} className="rounded-[8px] bg-[#F6F6F6] py-1.5 text-center font-mono font-bold text-void">
                    {col}
                  </span>
                ))}
                {accessRows.map((row) => (
                  <div key={row.team} className="contents">
                    <span className="flex items-center rounded-[8px] bg-[#F6F6F6] px-2.5 py-2 font-bold text-void">
                      {row.team}
                    </span>
                    {row.levels.map((level, i) => (
                      <span
                        key={`${row.team}-${i}`}
                        className="flex items-center justify-center gap-1 rounded-[8px] border border-[#ECECEC] bg-white px-1 py-2 text-[11px] font-semibold text-void"
                      >
                        <span
                          className={cn(
                            "size-1.5 rounded-full",
                            level === "write" ? "bg-[#22c55e]" : level === "read" ? "bg-[#f59e0b]" : "bg-[#B0A79E]",
                          )}
                        />
                        {level === "write" ? "Write" : level === "read" ? "Read" : "None"}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card 3/4: Soft Aqua (#92DCDE) editorial contrast card like Affinity's 4/5 */}
          <div className="grid gap-6 rounded-[20px] bg-card-aqua p-7 text-ink md:p-9 lg:col-span-12 lg:grid-cols-12 lg:items-center">
            <div className="flex flex-col items-start gap-3 lg:col-span-5">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-void">
                <ShieldCheck className="size-3.5" />
                3/4 &middot; Audit, Rotation &amp; Blast Radius
              </span>
              <h3 className="font-display text-3xl font-bold leading-tight text-void sm:text-4xl">
                Every Mutation Verified &amp; Impact-Scored
              </h3>
              <p className="text-sm leading-relaxed text-[#1a2b2d]">
                Before any config change or OpenBao secret rotation rolls out, recursive CTEs score downstream blast
                radius, and every applied change seals into the SHA-256 audit ledger.
              </p>
              <AppLink
                href="/docs#audit-trail"
                className="mt-2 inline-flex h-10 items-center gap-2 rounded-[12px] bg-void px-5 text-xs font-semibold text-white transition-colors hover:bg-charcoal"
              >
                <span>Inspect Audit Spec</span>
                <ArrowUpRight className="size-3.5" />
              </AppLink>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:col-span-7">
              {auditChain.map((entry, idx) => (
                <div
                  key={entry.hash}
                  className="flex flex-col justify-between gap-3 rounded-[16px] bg-void p-4 text-white"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-card-aqua">
                      <GitBranch className="size-3" />
                      EVENT 0{idx + 1}
                    </span>
                    <CircleCheck className="size-4 text-lime" />
                  </div>
                  <div className="text-sm font-semibold text-white">{entry.action}</div>
                  <div className="rounded-[8px] border border-hairline bg-elevated px-2.5 py-1.5 font-mono text-[11px] text-lime">
                    sha256: {entry.hash}...
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card 4/4: Elevated Near-Black (#151515) with Affinity Lime & 4 Studio Accents */}
          <div className="grid gap-6 rounded-[20px] border border-hairline bg-elevated p-7 text-white md:p-9 lg:col-span-12 lg:grid-cols-12 lg:items-center">
            <div className="flex flex-col items-start gap-3 lg:col-span-5">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-lime">
                <Terminal className="size-3.5" />
                4/4 &middot; Phase 4 CLI, Polyglot SDKs &amp; Drift
              </span>
              <h3 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
                Zero-Disk Runtime Delivery &amp; Live Fleet Convergence
              </h3>
              <p className="text-sm leading-relaxed text-[#C4C4C4]">
                Close the loop between Control Plane state and running microservices. Inject secrets in memory with{" "}
                <code className="rounded bg-void px-1.5 py-0.5 font-mono text-xs text-lime">iconfigly run</code>,
                poll bundles with{" "}
                <code className="rounded bg-void px-1.5 py-0.5 font-mono text-xs text-studio-cyan">304 Not Modified</code>{" "}
                ETags across Node.js, Go, and Java 21 / Spring Boot 3.4, and catch drifted or stale instances before
                rollouts stall.
              </p>
              <AppLink
                href="/docs#cli-sdks-fleet"
                className="mt-2 inline-flex h-10 items-center gap-2 rounded-[12px] bg-lime px-5 text-xs font-semibold text-ink transition-colors hover:bg-lime-hover"
              >
                <span>Explore CLI &amp; SDK Guides</span>
                <ArrowUpRight className="size-3.5" />
              </AppLink>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
              {[
                {
                  badge: "iconfigly-cli",
                  title: "Zero-Disk Go CLI",
                  detail: "In-memory os/exec injection, 0600 PAT store, config pull/diff, --watch hot-restart, and --psql leases.",
                  tag: "Go 1.27 / Cobra",
                  tagClass: "bg-lime/15 text-lime",
                },
                {
                  badge: "@iconfigly/sdk",
                  title: "Node.js / TypeScript SDK",
                  detail: "Zero runtime dependencies, native fetch, private #bundle snapshot, EventEmitter reload events, and ±15% jitter.",
                  tag: "ESM + CJS",
                  tagClass: "bg-studio-cyan/15 text-studio-cyan",
                },
                {
                  badge: "iconfigly-sdk-go",
                  title: "Idiomatic Go SDK",
                  detail: "100% stdlib, lock-free atomic.Pointer[RuntimeBundle] reads, OnUpdate callbacks, and SIGTERM deregister.",
                  tag: "Zero Deps",
                  tagClass: "bg-studio-orchid/15 text-studio-orchid",
                },
                {
                  badge: "iconfigly-sdk-ja",
                  title: "Java 21 & Spring Boot 3.4",
                  detail: "HttpClient core plus EnvironmentPostProcessor mapping db.pool.max -> DB_POOL_MAX for @Value binding.",
                  tag: "Spring Starter",
                  tagClass: "bg-studio-periwinkle/15 text-studio-periwinkle",
                },
              ].map((runtime) => (
                <div
                  key={runtime.badge}
                  className="flex flex-col justify-between gap-2.5 rounded-[16px] border border-hairline bg-void/70 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-white">{runtime.badge}</span>
                    <span className={`rounded-[6px] px-2.5 py-0.5 font-mono text-[10px] font-semibold ${runtime.tagClass}`}>
                      {runtime.tag}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-white">{runtime.title}</div>
                  <p className="text-xs leading-relaxed text-[#C4C4C4]">{runtime.detail}</p>
                </div>
              ))}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-[14px] border border-lime/30 bg-lime/10 px-4 py-3 text-xs sm:col-span-2">
                <span className="inline-flex items-center gap-2 font-semibold text-lime">
                  <Activity className="size-4" />
                  DriftWorker Active: 90s Stale Sweep &middot; 10m Stalled Rollout Outbox Alerts
                </span>
                <span className="font-mono text-[11px] text-[#ECECEC]">
                  Config &and; Resource &and; Secret VersionVector
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
