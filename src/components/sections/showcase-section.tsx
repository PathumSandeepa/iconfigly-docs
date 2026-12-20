"use client";

import { useState } from "react";
import { Activity, ArrowUpRight, CheckCircle2, GitBranch, Layers, Lock, ShieldCheck, Terminal } from "lucide-react";
import { AppLink } from "@/components/ui/app-link";
import { cn } from "@/lib/utils";

type StageId = "catalog" | "rbac" | "audit" | "runtime";

interface WorkbenchStage {
  readonly id: StageId;
  readonly label: string;
  readonly title: string;
  readonly summary: string;
  readonly href: string;
  readonly activePillClass: string;
  readonly dotColor: string;
  readonly panelTitle: string;
  readonly panelTag: string;
}

const STAGES: readonly WorkbenchStage[] = [
  {
    id: "catalog",
    label: "Catalog",
    title: "Service Catalog & OpenBao Refs",
    summary:
      "Register microservices, PostgreSQL, Redis, Kafka, and OpenBao secret pointers across DEV, QA, UAT, and PROD with explicit dependency edges.",
    href: "/docs#catalog-management",
    activePillClass: "bg-studio-cyan text-ink",
    dotColor: "bg-studio-cyan",
    panelTitle: "payments-api / Dependency Topology",
    panelTag: "4 Environments · OpenBao Connected",
  },
  {
    id: "rbac",
    label: "RBAC & Leases",
    title: "Scoped RBAC & Ephemeral Leases",
    summary:
      "Evaluate permissions down Org -> Project -> Environment -> Resource, issue temporary OpenBao SQL roles, and enforce Break-Glass review.",
    href: "/docs#rbac-governance",
    activePillClass: "bg-studio-orchid text-ink",
    dotColor: "bg-studio-orchid",
    panelTitle: "authz.Can / Effective Permission Matrix",
    panelTag: "Hierarchical Scope Evaluation",
  },
  {
    id: "audit",
    label: "Audit Ledger",
    title: "Tamper-Evident Audit Ledger",
    summary:
      "Every rotation, dynamic lease, bundle resolve, and Break-Glass action appends to a trigger-protected PostgreSQL ledger with SHA-256 chaining.",
    href: "/docs#audit-trail",
    activePillClass: "bg-studio-coral text-ink",
    dotColor: "bg-studio-coral",
    panelTitle: "audit_logs / Cryptographic Hash Chain",
    panelTag: "BEFORE UPDATE / DELETE Locked",
  },
  {
    id: "runtime",
    label: "CLI & SDK Fleet",
    title: "CLI, Polyglot SDKs & Live Fleet",
    summary:
      "Deliver atomic config + resource + secret bundles with 304 ETag caching via iconfigly-cli and JS, Go, or Java 21 SDKs, then track rollout drift.",
    href: "/docs#cli-sdks-fleet",
    activePillClass: "bg-studio-periwinkle text-ink",
    dotColor: "bg-studio-periwinkle",
    panelTitle: "payment-service (UAT) / Live Fleet & Rollouts",
    panelTag: "ETag 304 + Jittered Heartbeats",
  },
] as const;

export function ShowcaseSection() {
  const [activeId, setActiveId] = useState<StageId>("runtime");
  const activeStage = STAGES.find((s) => s.id === activeId) ?? STAGES[0];

  return (
    <section
      aria-label="Unified control plane workbench"
      className="relative w-full bg-charcoal py-20 text-white md:py-28"
    >
      <div className="mx-auto w-full max-w-[90rem] px-6 sm:px-10 lg:px-14">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-4xl font-bold leading-[1.02] tracking-[-0.025em] text-white sm:text-6xl lg:text-[4.75rem]">
            No more <span className="italic font-semibold">tool switching.</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#C4C4C4] sm:text-lg">
            Catalog topology, scoped RBAC, OpenBao dynamic leases, SHA-256 audit proofs, and polyglot fleet rollouts
            live inside one unified control plane.
          </p>
        </div>

        {/* Affinity-style floating pill switcher */}
        <div className="mt-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Control plane studios"
            className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-hairline bg-elevated p-2 shadow-lg"
          >
            {STAGES.map((stage) => {
              const isActive = stage.id === activeId;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(stage.id)}
                  className={cn(
                    "inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-all duration-200",
                    isActive
                      ? stage.activePillClass
                      : "text-[#D8D8D8] hover:bg-hairline hover:text-white",
                  )}
                >
                  <span
                    className={cn(
                      "size-2 rounded-full",
                      isActive ? "bg-ink" : stage.dotColor,
                    )}
                  />
                  <span>{stage.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Stage Window */}
        <div className="mx-auto mt-8 max-w-5xl overflow-hidden rounded-[20px] border border-hairline bg-elevated shadow-[0_30px_90px_-30px_rgba(0,0,0,0.85)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-void/70 px-6 py-4">
            <div className="flex items-center gap-3">
              <span className={cn("size-2.5 rounded-full", activeStage.dotColor)} />
              <span className="font-mono text-xs font-semibold text-white sm:text-sm">
                {activeStage.panelTitle}
              </span>
            </div>
            <span className="rounded-[6px] border border-hairline bg-elevated px-3 py-1 font-mono text-[11px] text-[#D8D8D8]">
              {activeStage.panelTag}
            </span>
          </div>

          <div className="p-6 sm:p-8">
            <div className="mb-6 flex flex-col justify-between gap-4 border-b border-hairline/70 pb-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">{activeStage.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#C4C4C4]">{activeStage.summary}</p>
              </div>
              <AppLink
                href={activeStage.href}
                className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-[12px] bg-white px-4 text-xs font-semibold text-void transition-colors hover:bg-[#ECECEC]"
              >
                <span>Open Spec</span>
                <ArrowUpRight className="size-3.5" />
              </AppLink>
            </div>

            {activeId === "catalog" && (
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-4 gap-2.5">
                  {["DEV", "QA", "UAT", "PROD"].map((env, idx) => (
                    <div
                      key={env}
                      className={cn(
                        "rounded-[12px] border px-3 py-2.5 text-center font-mono text-xs font-bold",
                        idx === 3
                          ? "border-studio-cyan bg-studio-cyan text-ink"
                          : "border-hairline bg-void/60 text-[#D8D8D8]",
                      )}
                    >
                      {env}
                    </div>
                  ))}
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    { name: "payments-api", kind: "Go 1.27 Service", tier: "PROD Healthy" },
                    { name: "payments-db", kind: "PostgreSQL 18", tier: "Dynamic SQL Lease" },
                    { name: "openbao-kv", kind: "OpenBao 2.1", tier: "KV v2 Rotated" },
                    { name: "checkout-events", kind: "Kafka Topic", tier: "Outbox Consumer" },
                  ].map((node) => (
                    <div
                      key={node.name}
                      className="flex items-center justify-between rounded-[14px] border border-hairline bg-void/60 p-4"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex size-9 items-center justify-center rounded-[10px] bg-studio-cyan/15 text-studio-cyan">
                          <Layers className="size-4" />
                        </span>
                        <div>
                          <div className="font-mono text-xs font-bold text-white">{node.name}</div>
                          <div className="text-[11px] text-[#B0A79E]">{node.kind}</div>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-[6px] bg-charcoal px-2.5 py-1 font-mono text-[10px] font-semibold text-studio-cyan">
                        <GitBranch className="size-3" />
                        {node.tier}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeId === "rbac" && (
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-2 rounded-[14px] border border-hairline bg-void/60 px-4 py-3 font-mono text-xs text-[#C4C4C4]">
                  <Lock className="size-4 text-studio-orchid" />
                  <span>Scope Inheritance:</span>
                  <span className="font-bold text-white">Org</span>
                  <span className="text-muted">-&gt;</span>
                  <span className="font-bold text-white">Project (Checkout)</span>
                  <span className="text-muted">-&gt;</span>
                  <span className="rounded-[6px] bg-studio-orchid px-2 py-0.5 font-bold text-ink">PROD</span>
                </div>

                <div className="overflow-hidden rounded-[14px] border border-hairline bg-void/60">
                  <div className="grid grid-cols-4 border-b border-hairline px-4 py-3 text-xs font-semibold text-muted">
                    <span>Team</span>
                    <span className="text-center">DEV</span>
                    <span className="text-center">UAT</span>
                    <span className="text-center">PROD</span>
                  </div>
                  {[
                    { team: "Platform", levels: ["Write", "Write", "Write"] },
                    { team: "Payments", levels: ["Write", "Read", "Lease"] },
                    { team: "Security", levels: ["Read", "Read", "Review"] },
                  ].map((row) => (
                    <div
                      key={row.team}
                      className="grid grid-cols-4 items-center border-b border-hairline/60 px-4 py-3.5 text-xs last:border-b-0"
                    >
                      <span className="font-semibold text-white">{row.team}</span>
                      {row.levels.map((lvl, i) => (
                        <span key={`${row.team}-${i}`} className="flex items-center justify-center gap-1.5">
                          <span
                            className={cn(
                              "size-2 rounded-full",
                              lvl === "Write"
                                ? "bg-lime"
                                : lvl === "Read" || lvl === "Review"
                                  ? "bg-studio-orchid"
                                  : "bg-studio-coral",
                            )}
                          />
                          <span className="font-mono text-[#ECECEC]">{lvl}</span>
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeId === "audit" && (
              <div className="flex flex-col gap-3">
                {[
                  { seq: "#0419", action: "runtime.bundle_resolved (payment-service v15)", actor: "cli-laptop-a18c", hash: "9c4a12b0...f18a" },
                  { seq: "#0418", action: "secret_ref.rotated (payments-db v2)", actor: "pathum@iconfigly.dev", hash: "8f3c91a4...d20e" },
                  { seq: "#0417", action: "access.dynamic_lease_issued (60m)", actor: "dev@iconfigly.dev", hash: "4d21e80b...91f7" },
                ].map((entry) => (
                  <div
                    key={entry.seq}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-hairline bg-void/60 px-4 py-3.5"
                  >
                    <div className="flex items-center gap-3">
                      <span className="rounded-[6px] bg-studio-coral/15 px-2.5 py-1 font-mono text-xs font-bold text-studio-coral">
                        {entry.seq}
                      </span>
                      <div>
                        <div className="font-mono text-xs font-semibold text-white">{entry.action}</div>
                        <div className="text-[11px] text-[#B0A79E]">actor: {entry.actor}</div>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-lime">{entry.hash}</span>
                  </div>
                ))}
                <div className="mt-1 flex items-center justify-center gap-2 rounded-[12px] border border-lime/30 bg-lime/10 py-2.5 text-xs font-semibold text-lime">
                  <CheckCircle2 className="size-4" />
                  <span>Hash Chain Verified &mdash; 0 Tampered Rows</span>
                </div>
              </div>
            )}

            {activeId === "runtime" && (
              <div className="flex flex-col gap-4">
                <div className="rounded-[14px] border border-hairline bg-void p-4 font-mono text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#B0A79E]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-studio-periwinkle">
                      <Terminal className="size-3.5" />
                      Zero-Disk Process Injection
                    </span>
                    <span className="rounded-[6px] bg-lime/15 px-2 py-0.5 text-[10px] font-semibold text-lime">
                      304 Not Modified (&lt;2ms)
                    </span>
                  </div>
                  <div className="mt-2 overflow-x-auto text-white">
                    $ iconfigly run --project core-banking --service payment-service --env uat -- npm start
                  </div>
                </div>

                <div className="rounded-[14px] border border-hairline bg-void/60 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                      <Activity className="size-3.5 text-lime" />
                      Rollout Convergence (CR #118 -&gt; v15)
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-lime">
                      3 / 4 instances IN_SYNC (75%)
                    </span>
                  </div>
                  <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-charcoal">
                    <div className="h-full w-3/4 rounded-full bg-lime" />
                  </div>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  {[
                    { id: "pod-pay-7f9b2", sdk: "SDK_GO", ver: "v15", status: "IN_SYNC", tone: "text-lime bg-lime/15" },
                    { id: "pod-pay-3c1a8", sdk: "SDK_JS", ver: "v15", status: "IN_SYNC", tone: "text-lime bg-lime/15" },
                    { id: "spring-pay-01", sdk: "SDK_JAVA", ver: "v15", status: "IN_SYNC", tone: "text-lime bg-lime/15" },
                    { id: "pod-pay-9e4d1", sdk: "SDK_GO", ver: "v14", status: "DRIFTED", tone: "text-studio-coral bg-studio-coral/15" },
                  ].map((inst) => (
                    <div
                      key={inst.id}
                      className="flex items-center justify-between gap-2 rounded-[12px] border border-hairline bg-void/60 px-3.5 py-2.5"
                    >
                      <div>
                        <div className="font-mono text-xs font-semibold text-white">{inst.id}</div>
                        <div className="font-mono text-[10px] text-[#B0A79E]">
                          {inst.sdk} &middot; config {inst.ver}
                        </div>
                      </div>
                      <span className={`rounded-[6px] px-2.5 py-0.5 font-mono text-[10px] font-semibold ${inst.tone}`}>
                        {inst.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline bg-void/50 px-6 py-3.5 text-xs text-[#B0A79E]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-lime" />
              <span>PostgreSQL 18 uuidv7(), OpenBao 2.1, ETag Runtime Bundles &amp; RFC 9457</span>
            </div>
            <span className="font-mono text-[11px] text-[#C4C4C4]">iconfigly-api · Go 1.27.2</span>
          </div>
        </div>
      </div>
    </section>
  );
}
