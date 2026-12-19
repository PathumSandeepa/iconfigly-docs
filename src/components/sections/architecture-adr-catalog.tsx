"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { AdrCategory, ArchitectureDecision } from "@/domain/architecture";
import { cn } from "@/lib/utils";

type FilterValue = "all" | AdrCategory;

const FILTER_OPTIONS: ReadonlyArray<{ readonly value: FilterValue; readonly label: string }> = [
  { value: "all", label: "All Decisions" },
  { value: "core", label: "Core & Data" },
  { value: "security", label: "Security & Auth" },
  { value: "change-safety", label: "Change Safety (v2)" },
  { value: "secrets-engine", label: "OpenBao & Leases (v3)" },
  { value: "runtime-sdks", label: "CLI, SDKs & Fleet (v4)" },
];

const categoryStyles: Record<AdrCategory, { idClass: string; badgeClass: string; borderHover: string }> = {
  core: {
    idClass: "text-signal",
    badgeClass: "border-signal/25 bg-signal/10 text-signal",
    borderHover: "hover:border-signal/60",
  },
  security: {
    idClass: "text-ink",
    badgeClass: "border-amber/35 bg-amber/15 text-amber-800",
    borderHover: "hover:border-amber/70",
  },
  "change-safety": {
    idClass: "text-mint-hover",
    badgeClass: "border-mint/30 bg-mint/12 text-mint-hover",
    borderHover: "hover:border-mint/60",
  },
  "secrets-engine": {
    idClass: "text-brand",
    badgeClass: "border-brand/25 bg-brand/10 text-brand",
    borderHover: "hover:border-brand/60",
  },
  "runtime-sdks": {
    idClass: "text-signal",
    badgeClass: "border-signal/25 bg-signal/10 text-signal",
    borderHover: "hover:border-signal/60",
  },
};

export function ArchitectureAdrCatalog({
  decisions,
}: {
  readonly decisions: readonly ArchitectureDecision[];
}) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return decisions.filter((adr) => {
      if (activeFilter !== "all" && adr.category !== activeFilter) return false;
      if (!q) return true;
      return (
        adr.id.toLowerCase().includes(q) ||
        adr.area.toLowerCase().includes(q) ||
        adr.decision.toLowerCase().includes(q) ||
        adr.rationale.toLowerCase().includes(q)
      );
    });
  }, [decisions, activeFilter, query]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-zinc-200/80 bg-white p-4 shadow-2xs md:flex-row md:items-center">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter ADRs by category">
          {FILTER_OPTIONS.map((opt) => {
            const count =
              opt.value === "all"
                ? decisions.length
                : decisions.filter((d) => d.category === opt.value).length;
            const isActive = activeFilter === opt.value;

            return (
              <button
                key={opt.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(opt.value)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all",
                  isActive
                    ? "bg-ink text-white shadow-xs"
                    : "border border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-signal/50 hover:text-ink",
                )}
              >
                <span>{opt.label}</span>
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.2 font-mono text-[10px]",
                    isActive ? "bg-white/20 text-white" : "bg-zinc-200/70 text-zinc-600",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <label className="relative block w-full md:w-72">
          <Search aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search ADR, technology, topic..."
            className="h-9 w-full rounded-full border border-zinc-200 bg-zinc-50 pl-9 pr-4 text-xs text-ink placeholder:text-zinc-400 focus:border-signal focus:bg-white focus:outline-none"
          />
        </label>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-10 text-center text-sm text-zinc-500">
          No architecture decisions matched &ldquo;{query}&rdquo;. Try clearing your search filter.
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((adr) => {
            const style = categoryStyles[adr.category];
            return (
              <article
                key={adr.id}
                className={cn(
                  "flex flex-col justify-between gap-4 rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-2xs transition-all duration-200 hover:-translate-y-0.5",
                  style.borderHover,
                )}
              >
                <div className="flex flex-col gap-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className={cn("font-mono text-xs font-extrabold", style.idClass)}>
                        {adr.id}
                      </span>
                      <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-600">
                        {adr.phase}
                      </span>
                    </div>
                    <span className={cn("rounded-full border px-3 py-0.5 text-[11px] font-semibold", style.badgeClass)}>
                      {adr.area}
                    </span>
                  </div>

                  <h3 className="text-base font-bold tracking-tight text-ink sm:text-lg">
                    {adr.decision}
                  </h3>

                  <p className="text-sm leading-relaxed text-zinc-600">
                    {adr.rationale}
                  </p>
                </div>

                <div className="rounded-xl border border-zinc-200/70 bg-zinc-50/90 px-4 py-3 text-xs leading-relaxed text-zinc-600">
                  <span className="font-semibold text-ink">Rejected Alternative: </span>
                  {adr.alternative}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
