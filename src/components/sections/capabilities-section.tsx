"use client";

import { ArrowUpRight, CircleCheck, GitBranch, Layers, Lock, ShieldCheck } from "lucide-react";
import { accessColumns, accessRows, auditChain, environmentTiers, sampleResources } from "@/content/samples";
import { AppLink } from "@/components/ui/app-link";
import { FeatureIcon } from "@/components/icons/feature-icon";
import { cn } from "@/lib/utils";

const tierBadgeTone: readonly string[] = [
  "bg-signal/12 text-signal border-signal/25",
  "bg-amber/15 text-amber-800 border-amber/30",
  "bg-ice/10 text-ice border-ice/25",
  "bg-ink text-white border-ink",
];

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="relative w-full scroll-mt-24 bg-white py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-signal">
              Core Platform
            </span>
            <h2 id="capabilities-heading" className="mt-1 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              Core Platform Capabilities
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-600 md:text-right">
            The foundational primitives every platform team needs: single-pane topology, scoped RBAC, and tamper-evident audit trails.
          </p>
        </div>

        {/* Asymmetric Full-Width Bento Showcase (completely redesigned!) */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Bento Card 1 (7 Cols): Service Catalog & Environment Bindings */}
          <div className="flex flex-col justify-between gap-6 rounded-[2rem] border border-zinc-200/90 bg-canvas p-7 shadow-2xs md:p-9 lg:col-span-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-signal px-3 py-1 text-[11px] font-bold text-white">
                  <Layers className="size-3.5" />
                  01 · Service Catalog
                </span>
                <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-ink">
                  Single-Pane Service &amp; Resource Topology
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-600">
                  Register microservices and shared infrastructure resources across DEV, QA, UAT, and PROD—then map every many-to-many binding in one place.
                </p>
              </div>
              <AppLink
                href="/docs#catalog-management"
                aria-label="Read Service Catalog documentation"
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-ink text-white transition-colors hover:bg-signal"
              >
                <ArrowUpRight className="size-4" />
              </AppLink>
            </div>

            <div className="rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-2xs">
              <div className="grid grid-cols-4 gap-2">
                {environmentTiers.map((tier, idx) => (
                  <span
                    key={tier}
                    className={cn(
                      "rounded-xl border py-2 text-center font-mono text-xs font-bold",
                      tierBadgeTone[idx] ?? "border-zinc-200 bg-zinc-50 text-ink",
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
                    className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200/70 bg-canvas px-3 py-2.5 text-xs"
                  >
                    <span className="flex min-w-0 items-center gap-2 font-semibold text-ink">
                      <FeatureIcon name={resource.icon} className="size-4 shrink-0 text-signal" />
                      <span className="truncate font-mono">{resource.name}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[10px] font-bold text-zinc-500">{resource.kind}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bento Card 2 (5 Cols): Signal Orange Scoped Access Matrix */}
          <div className="flex flex-col justify-between gap-6 rounded-[2rem] bg-signal p-7 text-white shadow-md md:p-9 lg:col-span-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold text-white">
                  <Lock className="size-3.5" />
                  02 · Scoped RBAC
                </span>
                <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-white">
                  Granular Access &amp; Inheritance
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/90">
                  Grant roles at Org, Project, or Environment scope and audit effective access in real time.
                </p>
              </div>
              <AppLink
                href="/docs#rbac-governance"
                aria-label="Read Scoped Access documentation"
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-ink transition-transform hover:-translate-y-0.5"
              >
                <ArrowUpRight className="size-4" />
              </AppLink>
            </div>

            <div className="rounded-2xl bg-white p-4 text-ink shadow-xs">
              <div className="grid grid-cols-[auto_repeat(3,minmax(0,1fr))] gap-1.5 text-xs">
                <span aria-hidden />
                {accessColumns.map((col) => (
                  <span key={col} className="rounded-lg bg-canvas py-1.5 text-center font-mono font-bold text-ink">
                    {col}
                  </span>
                ))}
                {accessRows.map((row) => (
                  <div key={row.team} className="contents">
                    <span className="flex items-center rounded-lg bg-canvas px-2.5 py-2 font-bold text-ink">
                      {row.team}
                    </span>
                    {row.levels.map((level, i) => (
                      <span
                        key={`${row.team}-${i}`}
                        className="flex items-center justify-center gap-1 rounded-lg border border-zinc-200/70 bg-white px-1 py-2 text-[11px] font-semibold"
                      >
                        <span
                          className={cn(
                            "size-1.5 rounded-full",
                            level === "write" ? "bg-mint" : level === "read" ? "bg-amber" : "bg-zinc-300",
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

          {/* Bento Card 3 (12 Cols Full-Width Split): Immutable Audit & Blast-Radius Safety */}
          <div className="grid gap-6 rounded-[2rem] border border-zinc-200/90 bg-sand/60 p-7 shadow-2xs md:p-9 lg:col-span-12 lg:grid-cols-12 lg:items-center">
            <div className="flex flex-col items-start gap-3 lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-mint/30 bg-white px-3 py-1 text-[11px] font-bold text-mint-hover">
                <ShieldCheck className="size-3.5 text-mint" />
                03 · Immutable Audit &amp; Blast Radius
              </span>
              <h3 className="text-2xl font-extrabold tracking-tight text-ink">
                Every Mutation Verified &amp; Impact-Scored
              </h3>
              <p className="text-sm leading-relaxed text-zinc-600">
                Before any configuration or secret pointer rolls out, recursive CTEs calculate downstream blast radius—and every executed change seals into the SHA-256 audit ledger.
              </p>
              <AppLink
                href="/docs#audit-trail"
                className="mt-1 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-signal"
              >
                <span>Inspect Audit Spec</span>
                <ArrowUpRight className="size-3.5" />
              </AppLink>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:col-span-7">
              {auditChain.map((entry, idx) => (
                <div
                  key={entry.hash}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-2xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-signal">
                      <GitBranch className="size-3" />
                      EVENT 0{idx + 1}
                    </span>
                    <CircleCheck className="size-4 text-mint" />
                  </div>
                  <div className="text-sm font-bold text-ink">{entry.action}</div>
                  <div className="rounded-lg bg-canvas px-2.5 py-1.5 font-mono text-[11px] text-zinc-600">
                    sha256: {entry.hash}…
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
