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
      <div className="flex flex-col justify-between gap-4 rounded-[16px] border border-[#D8D8D8] bg-[#F6F6F6] p-4 md:flex-row md:items-center">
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
                  "inline-flex items-center gap-1.5 rounded-[10px] px-3.5 py-2 text-xs font-semibold transition-colors",
                  isActive
                    ? "bg-void text-white"
                    : "border border-[#D8D8D8] bg-white text-[#373434] hover:border-void hover:text-void",
                )}
              >
                <span>{opt.label}</span>
                <span
                  className={cn(
                    "rounded-[4px] px-1.5 py-0.5 font-mono text-[10px]",
                    isActive ? "bg-lime text-ink" : "bg-[#ECECEC] text-[#505050]",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <label className="relative block w-full md:w-72">
          <Search aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#505050]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search ADR, technology, topic..."
            className="h-10 w-full rounded-[10px] border border-[#D8D8D8] bg-white pl-10 pr-4 text-xs text-void placeholder:text-[#505050] focus:border-void focus:outline-none"
          />
        </label>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[20px] border border-dashed border-[#B0A79E] bg-[#F6F6F6] p-10 text-center text-sm text-[#505050]">
          No architecture decisions matched &ldquo;{query}&rdquo;. Try clearing your search filter.
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((adr) => (
            <article
              key={adr.id}
              className="flex flex-col justify-between gap-4 rounded-[20px] bg-[#F6F6F6] p-6 transition-colors hover:bg-[#ECECEC]"
            >
              <div className="flex flex-col gap-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-void">{adr.id}</span>
                    <span className="rounded-[6px] bg-void px-2 py-0.5 font-mono text-[10px] font-semibold text-lime">
                      {adr.phase}
                    </span>
                  </div>
                  <span className="inline-flex h-7 items-center rounded-[6px] border border-[#505050] px-2.5 text-[11px] font-medium text-void">
                    {adr.area}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold tracking-tight text-void sm:text-xl">
                  {adr.decision}
                </h3>

                <p className="text-sm leading-relaxed text-[#373434]">{adr.rationale}</p>
              </div>

              <div className="rounded-[12px] border border-[#D8D8D8] bg-white px-4 py-3 text-xs leading-relaxed text-[#373434]">
                <span className="font-semibold text-void">Rejected Alternative: </span>
                {adr.alternative}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
