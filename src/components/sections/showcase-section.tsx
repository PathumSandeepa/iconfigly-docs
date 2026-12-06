"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, GitBranch, Layers, Lock, ShieldCheck } from "lucide-react";
import { AppLink } from "@/components/ui/app-link";
import { cn } from "@/lib/utils";

type StageId = "catalog" | "rbac" | "audit";

interface WorkbenchStage {
  readonly id: StageId;
  readonly step: string;
  readonly title: string;
  readonly eyebrow: string;
  readonly summary: string;
  readonly href: string;
  readonly badgeClass: string;
  readonly panelTitle: string;
  readonly panelTag: string;
}

const STAGES: readonly WorkbenchStage[] = [
  {
    id: "catalog",
    step: "01",
    title: "Service Catalog & Graph",
    eyebrow: "Topology",
    summary:
      "Register microservices, PostgreSQL, Redis, Kafka, and external APIs across DEV, QA, UAT, and PROD with explicit dependency edges.",
    href: "/docs#catalog-management",
    badgeClass: "bg-signal text-white",
    panelTitle: "payments-api · Dependency Topology",
    panelTag: "4 Environments · 3 Shared Resources",
  },
  {
    id: "rbac",
    step: "02",
    title: "Scoped RBAC & Inheritance",
    eyebrow: "Governance",
    summary:
      "Evaluate permissions hierarchically across Org → Project → Environment → Resource with ancestor inheritance and instant inspection.",
    href: "/docs#rbac-governance",
    badgeClass: "bg-amber text-ink",
    panelTitle: "authz.Can · Effective Permission Matrix",
    panelTag: "Hierarchical Scope Evaluation",
  },
  {
    id: "audit",
    step: "03",
    title: "Tamper-Evident Audit Ledger",
    eyebrow: "Verification",
    summary:
      "Every mutation appends to a trigger-protected PostgreSQL ledger where each row hashes the previous SHA-256 digest.",
    href: "/docs#audit-trail",
    badgeClass: "bg-mint text-white",
    panelTitle: "audit_logs · Cryptographic Hash Chain",
    panelTag: "BEFORE UPDATE/DELETE Trigger Locked",
  },
] as const;

export function ShowcaseSection() {
  const [activeId, setActiveId] = useState<StageId>("catalog");
  const activeStage = STAGES.find((s) => s.id === activeId) ?? STAGES[0];

  return (
    <section
      aria-label="Unified control plane workbench"
      className="relative w-full border-y border-zinc-200/80 bg-white py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14">
        {/* Top Full-Width Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-signal/25 bg-signal/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-signal">
              Control Plane Workbench
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              Every service, scope, and audit proof in one connected plane.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6 border-t border-zinc-200/80 pt-4 lg:border-t-0 lg:pt-0">
            <div>
              <span className="block text-2xl font-extrabold text-signal">4 Tiers</span>
              <span className="text-xs text-zinc-500">DEV · QA · UAT · PROD</span>
            </div>
            <div className="h-8 w-px bg-zinc-200" aria-hidden />
            <div>
              <span className="block text-2xl font-extrabold text-ink">3 Scopes</span>
              <span className="text-xs text-zinc-500">Org → Project → Env</span>
            </div>
            <div className="h-8 w-px bg-zinc-200" aria-hidden />
            <div>
              <span className="block text-2xl font-extrabold text-mint-hover">SHA-256</span>
              <span className="text-xs text-zinc-500">Verified Ledger</span>
            </div>
          </div>
        </div>

        {/* Interactive Split Workbench: Left Stage Selector | Right Live Console Preview */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Interactive Selector List */}
          <div className="flex flex-col gap-4 lg:col-span-5" role="tablist" aria-label="Control plane layers">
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
                    "group flex w-full flex-col gap-2.5 rounded-[1.5rem] border p-6 text-left transition-all duration-200",
                    isActive
                      ? "border-ink bg-canvas shadow-sm"
                      : "border-zinc-200/90 bg-white hover:border-signal/50 hover:bg-canvas/40",
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={cn(
                        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold",
                        stage.badgeClass,
                      )}
                    >
                      {stage.step} · {stage.eyebrow}
                    </span>
                    <span className="text-xs font-semibold text-zinc-400 group-hover:text-signal">
                      {isActive ? "Active View" : "Inspect →"}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold tracking-tight text-ink">{stage.title}</h3>
                  <p className="text-sm leading-relaxed text-zinc-600">{stage.summary}</p>
                </button>
              );
            })}
          </div>

          {/* Right Live Obsidian Workbench Preview */}
          <div className="flex flex-col justify-between rounded-[2rem] border border-zinc-800 bg-ink bg-dot-matrix-dark p-6 text-white shadow-lg sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5" aria-hidden>
                  <span className="size-2.5 rounded-full bg-signal" />
                  <span className="size-2.5 rounded-full bg-amber" />
                  <span className="size-2.5 rounded-full bg-mint" />
                </div>
                <span className="font-mono text-xs font-bold text-white sm:text-sm">
                  {activeStage.panelTitle}
                </span>
              </div>
              <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[11px] font-semibold text-amber">
                {activeStage.panelTag}
              </span>
            </div>

            {/* Dynamic Stage Visual Content */}
            <div className="my-6 flex-1">
              {activeId === "catalog" && (
                <div className="flex flex-col gap-4">
                  <div className="grid grid-cols-4 gap-2.5">
                    {["DEV", "QA", "UAT", "PROD"].map((env, idx) => (
                      <div
                        key={env}
                        className={cn(
                          "rounded-xl border px-3 py-2.5 text-center font-mono text-xs font-bold",
                          idx === 3
                            ? "border-signal bg-signal text-white"
                            : "border-white/10 bg-white/5 text-zinc-200",
                        )}
                      >
                        {env}
                      </div>
                    ))}
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      { name: "payments-api", kind: "Go 1.27 Service", tier: "PROD · Healthy" },
                      { name: "postgres-core", kind: "PostgreSQL 18", tier: "Read/Write Binding" },
                      { name: "redis-session", kind: "Cache Cluster", tier: "TTL 24h Session" },
                      { name: "checkout-events", kind: "Kafka Topic", tier: "Outbox Consumer" },
                    ].map((node) => (
                      <div
                        key={node.name}
                        className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4"
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex size-9 items-center justify-center rounded-xl bg-signal/20 text-signal">
                            <Layers className="size-4" />
                          </span>
                          <div>
                            <div className="font-mono text-xs font-bold text-white">{node.name}</div>
                            <div className="text-[11px] text-zinc-400">{node.kind}</div>
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-amber">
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
                  <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 font-mono text-xs text-zinc-300">
                    <Lock className="size-4 text-amber" />
                    <span>Scope Inheritance:</span>
                    <span className="text-white font-bold">Org</span>
                    <span className="text-zinc-500">→</span>
                    <span className="text-white font-bold">Project (Checkout)</span>
                    <span className="text-zinc-500">→</span>
                    <span className="rounded bg-signal px-2 py-0.5 font-bold text-white">PROD</span>
                  </div>

                  <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                    <div className="grid grid-cols-4 border-b border-white/10 px-4 py-3 text-xs font-bold text-zinc-400">
                      <span>Team</span>
                      <span className="text-center">DEV</span>
                      <span className="text-center">UAT</span>
                      <span className="text-center">PROD</span>
                    </div>
                    {[
                      { team: "Platform", levels: ["Write", "Write", "Write"] },
                      { team: "Payments", levels: ["Write", "Read", "None"] },
                      { team: "Security", levels: ["Read", "Read", "Read"] },
                    ].map((row) => (
                      <div
                        key={row.team}
                        className="grid grid-cols-4 items-center border-b border-white/5 px-4 py-3.5 text-xs last:border-b-0"
                      >
                        <span className="font-bold text-white">{row.team}</span>
                        {row.levels.map((lvl, i) => (
                          <span key={`${row.team}-${i}`} className="flex items-center justify-center gap-1.5">
                            <span
                              className={cn(
                                "size-2 rounded-full",
                                lvl === "Write" ? "bg-mint" : lvl === "Read" ? "bg-amber" : "bg-zinc-600",
                              )}
                            />
                            <span className="font-mono text-zinc-200">{lvl}</span>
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
                    { seq: "#0418", action: "secret_ref.rotated · payments-db", actor: "pathum@iconfigly.dev", hash: "8f3c91a4…d20e" },
                    { seq: "#0417", action: "role_binding.granted · PROD Read", actor: "sec-lead@iconfigly.dev", hash: "4d21e80b…91f7" },
                    { seq: "#0416", action: "service.bound · payments-api -> redis", actor: "ci-runner@iconfigly.dev", hash: "e91ab702…c03a" },
                  ].map((entry) => (
                    <div
                      key={entry.seq}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5"
                    >
                      <div className="flex items-center gap-3">
                        <span className="rounded-lg bg-mint/15 px-2.5 py-1 font-mono text-xs font-bold text-mint">
                          {entry.seq}
                        </span>
                        <div>
                          <div className="font-mono text-xs font-bold text-white">{entry.action}</div>
                          <div className="text-[11px] text-zinc-400">actor: {entry.actor}</div>
                        </div>
                      </div>
                      <span className="font-mono text-xs text-amber">{entry.hash}</span>
                    </div>
                  ))}
                  <div className="mt-1 flex items-center justify-center gap-2 rounded-xl border border-mint/30 bg-mint/10 py-2.5 text-xs font-bold text-mint">
                    <CheckCircle2 className="size-4" />
                    <span>Full Cryptographic Hash Chain Verified · 0 Tampered Rows</span>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <ShieldCheck className="size-4 text-mint" />
                <span>Backed by PostgreSQL 18 native uuidv7() + RFC 9457 error contracts</span>
              </div>
              <AppLink
                href={activeStage.href}
                className="inline-flex items-center gap-1.5 rounded-full bg-signal px-4 py-2 text-xs font-bold text-white transition-transform hover:-translate-y-0.5"
              >
                <span>Open Spec</span>
                <ArrowUpRight className="size-3.5" />
              </AppLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
