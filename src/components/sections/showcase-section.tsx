"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Terminal } from "lucide-react";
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
}

const STAGES: readonly WorkbenchStage[] = [
  {
    id: "catalog",
    label: "Catalog",
    title: "Every service and secret pointer, mapped.",
    summary:
      "Register microservices, PostgreSQL, Redis, Kafka and OpenBao references across DEV, QA, UAT and PROD with explicit dependency edges.",
    href: "/docs#catalog-management",
    activePillClass: "bg-studio-cyan text-ink",
    dotColor: "bg-studio-cyan",
    panelTitle: "payments-api / dependency topology",
  },
  {
    id: "rbac",
    label: "Access",
    title: "Scoped roles with short-lived leases.",
    summary:
      "Permissions flow down from Org to Project, Environment and Resource. Temporary OpenBao SQL roles and break-glass review keep access honest.",
    href: "/docs#rbac-governance",
    activePillClass: "bg-studio-orchid text-ink",
    dotColor: "bg-studio-orchid",
    panelTitle: "authz.Can / effective permissions",
  },
  {
    id: "audit",
    label: "Audit",
    title: "A ledger nobody can quietly edit.",
    summary:
      "Rotations, leases, bundle requests and break-glass actions are appended to a PostgreSQL log that can't be edited, with each row chained to the last by SHA-256.",
    href: "/docs#audit-trail",
    activePillClass: "bg-studio-coral text-ink",
    dotColor: "bg-studio-coral",
    panelTitle: "audit_logs / cryptographic hash chain",
  },
  {
    id: "runtime",
    label: "Runtime",
    title: "Config reaches production, and you can watch it arrive.",
    summary:
      "Config, resources and secrets reach your services in one bundle through the CLI or the JS, Go and Java SDKs. Cached responses are cheap (304 ETag), and you can see which instances are behind.",
    href: "/docs#cli-sdks-fleet",
    activePillClass: "bg-studio-periwinkle text-ink",
    dotColor: "bg-studio-periwinkle",
    panelTitle: "payment-service (UAT) / live fleet",
  },
] as const;

const ROW = "flex items-center justify-between gap-6 rounded-[18px] border border-hairline bg-void/60 px-6 py-5";

export function ShowcaseSection() {
  const [activeId, setActiveId] = useState<StageId>("runtime");
  const activeStage = STAGES.find((s) => s.id === activeId) ?? STAGES[0];

  return (
    <section
      aria-label="Unified control plane workbench"
      className="relative w-full bg-charcoal py-28 text-white md:py-40"
    >
      <div className="mx-auto w-full max-w-[96rem] px-6 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-display text-5xl font-bold leading-[1.02] tracking-[-0.03em] text-white sm:text-7xl lg:text-[5.5rem]">
            No more <span className="italic font-semibold">tool switching.</span>
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-[1.7] text-[#C4C4C4] sm:text-xl sm:leading-[1.7]">
            Topology, access, audit and rollouts live in one place, so nobody has to stitch four tools together at 2 a.m.
          </p>
        </div>

        <div className="mt-16 flex justify-center">
          <div
            role="tablist"
            aria-label="Control plane studios"
            className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-hairline bg-elevated p-2.5 shadow-lg"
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
                    "inline-flex h-12 items-center gap-2.5 rounded-full px-7 text-base font-semibold transition-all duration-200",
                    isActive ? stage.activePillClass : "text-[#D8D8D8] hover:bg-hairline hover:text-white",
                  )}
                >
                  <span className={cn("size-2 rounded-full", isActive ? "bg-ink" : stage.dotColor)} />
                  <span>{stage.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-6xl overflow-hidden rounded-[28px] border border-hairline bg-elevated shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]">
          <div className="flex items-center gap-3 border-b border-hairline bg-void/70 px-8 py-5">
            <span className={cn("size-3 rounded-full", activeStage.dotColor)} />
            <span className="font-mono text-sm font-medium text-white">{activeStage.panelTitle}</span>
          </div>

          <div className="grid gap-12 p-8 sm:p-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:p-16">
            <div className="flex flex-col items-start justify-center">
              <h3 className="font-display text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl">
                {activeStage.title}
              </h3>
              <p className="mt-6 text-base leading-[1.75] text-[#C4C4C4] sm:text-lg sm:leading-[1.75]">
                {activeStage.summary}
              </p>
              <AppLink
                href={activeStage.href}
                className="mt-10 inline-flex h-12 items-center gap-2 rounded-[12px] bg-white px-6 text-sm font-semibold text-void transition-colors hover:bg-[#ECECEC]"
              >
                <span>Open the spec</span>
                <ArrowUpRight className="size-4" />
              </AppLink>
            </div>

            <div className="flex flex-col justify-center gap-4">
              {activeId === "catalog" &&
                [
                  { name: "payments-api", kind: "Go 1.27 service", tier: "PROD healthy" },
                  { name: "payments-db", kind: "PostgreSQL 18", tier: "Dynamic lease" },
                  { name: "openbao-kv", kind: "OpenBao 2.1", tier: "KV v2 rotated" },
                ].map((node) => (
                  <div key={node.name} className={ROW}>
                    <div>
                      <div className="font-mono text-base font-semibold text-white">{node.name}</div>
                      <div className="mt-1 text-sm text-[#B0A79E]">{node.kind}</div>
                    </div>
                    <span className="rounded-full bg-studio-cyan/15 px-4 py-1.5 font-mono text-xs font-semibold text-studio-cyan">
                      {node.tier}
                    </span>
                  </div>
                ))}

              {activeId === "rbac" &&
                [
                  { team: "Platform", scope: "All environments", level: "Write", tone: "bg-lime/15 text-lime" },
                  { team: "Payments", scope: "PROD via lease", level: "Lease", tone: "bg-studio-coral/15 text-studio-coral" },
                  { team: "Security", scope: "Review only", level: "Read", tone: "bg-studio-orchid/15 text-studio-orchid" },
                ].map((row) => (
                  <div key={row.team} className={ROW}>
                    <div>
                      <div className="text-base font-semibold text-white">{row.team}</div>
                      <div className="mt-1 text-sm text-[#B0A79E]">{row.scope}</div>
                    </div>
                    <span className={cn("rounded-full px-4 py-1.5 font-mono text-xs font-semibold", row.tone)}>
                      {row.level}
                    </span>
                  </div>
                ))}

              {activeId === "audit" && (
                <>
                  {[
                    { seq: "#0419", action: "runtime.bundle_resolved", hash: "9c4a12b0...f18a" },
                    { seq: "#0418", action: "secret_ref.rotated", hash: "8f3c91a4...d20e" },
                    { seq: "#0417", action: "access.lease_issued", hash: "4d21e80b...91f7" },
                  ].map((entry) => (
                    <div key={entry.seq} className={ROW}>
                      <div>
                        <div className="font-mono text-base font-semibold text-white">{entry.action}</div>
                        <div className="mt-1 font-mono text-sm text-lime">{entry.hash}</div>
                      </div>
                      <span className="rounded-full bg-studio-coral/15 px-4 py-1.5 font-mono text-xs font-semibold text-studio-coral">
                        {entry.seq}
                      </span>
                    </div>
                  ))}
                  <div className="flex items-center gap-3 rounded-[18px] border border-lime/30 bg-lime/10 px-6 py-4 text-sm font-semibold text-lime">
                    <CheckCircle2 className="size-5" />
                    Hash chain verified, 0 tampered rows
                  </div>
                </>
              )}

              {activeId === "runtime" && (
                <>
                  <div className="rounded-[18px] border border-hairline bg-void p-6 font-mono text-sm leading-relaxed">
                    <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold text-studio-periwinkle">
                      <Terminal className="size-4" />
                      Zero-disk injection
                    </div>
                    <div className="text-white">$ iconfigly run --env uat -- npm start</div>
                    <div className="mt-2 text-[#B0A79E]">
                      <span className="text-lime">200 OK</span> bundle v15, 0 .env files written
                    </div>
                  </div>
                  {[
                    { id: "pod-pay-7f9b2", sdk: "Go SDK", status: "IN_SYNC", tone: "bg-lime/15 text-lime" },
                    { id: "spring-pay-01", sdk: "Java SDK", status: "IN_SYNC", tone: "bg-lime/15 text-lime" },
                    { id: "pod-pay-9e4d1", sdk: "Go SDK", status: "DRIFTED", tone: "bg-studio-coral/15 text-studio-coral" },
                  ].map((inst) => (
                    <div key={inst.id} className={ROW}>
                      <div>
                        <div className="font-mono text-base font-semibold text-white">{inst.id}</div>
                        <div className="mt-1 text-sm text-[#B0A79E]">{inst.sdk}</div>
                      </div>
                      <span className={cn("rounded-full px-4 py-1.5 font-mono text-xs font-semibold", inst.tone)}>
                        {inst.status}
                      </span>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
