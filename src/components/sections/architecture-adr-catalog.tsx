"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import type { AdrCategory, ArchitectureDecision } from "@/domain/architecture";
import { adrCategoryLabels } from "@/content/architecture";
import { cn } from "@/lib/utils";

type FilterValue = "all" | AdrCategory;

export function ArchitectureAdrCatalog({
  decisions,
}: {
  readonly decisions: readonly ArchitectureDecision[];
}) {
  const filterOptions = useMemo(() => {
    const present = (Object.keys(adrCategoryLabels) as AdrCategory[]).filter((category) =>
      decisions.some((d) => d.category === category),
    );
    return [
      { value: "all" as FilterValue, label: "All" },
      ...present.map((category) => ({ value: category as FilterValue, label: adrCategoryLabels[category] })),
    ];
  }, [decisions]);

  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>(decisions[0]?.id ?? "");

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

  const selectedIndex = Math.max(
    0,
    filtered.findIndex((adr) => adr.id === selectedId),
  );
  const selected = filtered[selectedIndex];
  const previous = filtered[selectedIndex - 1];
  const next = filtered[selectedIndex + 1];

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3" role="tablist" aria-label="Filter ADRs by category">
          {filterOptions.map((opt) => {
            const count =
              opt.value === "all" ? decisions.length : decisions.filter((d) => d.category === opt.value).length;
            const isActive = activeFilter === opt.value;

            return (
              <button
                key={opt.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(opt.value)}
                className={cn(
                  "inline-flex h-11 items-center gap-2.5 rounded-full px-5 text-[15px] font-semibold transition-colors",
                  isActive
                    ? "bg-void text-white"
                    : "border border-[#D8D8D8] bg-white text-[#373434] hover:border-void hover:text-void",
                )}
              >
                <span>{opt.label}</span>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 font-mono text-xs",
                    isActive ? "bg-lime text-ink" : "bg-[#ECECEC] text-[#505050]",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <label className="relative block w-full lg:max-w-sm">
          <Search aria-hidden className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-[#505050]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search decisions"
            className="h-12 w-full rounded-full border border-[#D8D8D8] bg-[#F6F6F6] pl-14 pr-6 text-base text-void placeholder:text-[#6b6b6b] focus:border-void focus:outline-none"
          />
        </label>
      </div>

      {!selected ? (
        <p className="border-y border-[#D8D8D8] py-16 text-center text-lg text-[#505050]">
          No decisions matched &ldquo;{query}&rdquo;. Try clearing the search.
        </p>
      ) : (
        <div className="grid gap-12 border-t border-[#D8D8D8] pt-10 lg:grid-cols-[24rem_1fr] lg:gap-16 xl:grid-cols-[28rem_1fr]">
          <ul className="order-2 flex max-h-[44rem] flex-col overflow-y-auto pr-2 lg:order-1">
            {filtered.map((adr) => {
              const isActive = adr.id === selected.id;
              return (
                <li key={adr.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(adr.id)}
                    aria-current={isActive}
                    className={cn(
                      "flex w-full items-baseline gap-4 border-l-4 py-4 pl-5 pr-3 text-left transition-colors",
                      isActive
                        ? "border-void bg-[#F6F6F6] text-void"
                        : "border-transparent text-[#505050] hover:bg-[#F6F6F6] hover:text-void",
                    )}
                  >
                    <span className="w-[4.5rem] shrink-0 font-mono text-sm font-bold">{adr.id.replace("ADR-", "")}</span>
                    <span className={cn("text-base leading-snug", isActive && "font-semibold")}>{adr.decision}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <article className="order-1 flex flex-col lg:order-2 lg:sticky lg:top-52 lg:self-start">
            <div className="flex flex-wrap items-center gap-4">
              <span className="font-mono text-xl font-bold text-void">{selected.id}</span>
              <span className="rounded-full bg-void px-3.5 py-1 font-mono text-xs font-semibold text-lime">
                {selected.phase}
              </span>
              <span className="text-base text-[#505050]">{selected.area}</span>
            </div>

            <h3 className="mt-8 font-display text-4xl font-bold leading-[1.1] tracking-[-0.02em] text-void sm:text-5xl">
              {selected.decision}
            </h3>

            <p className="mt-8 text-xl leading-[1.75] text-[#373434]">{selected.rationale}</p>

            <div className="mt-10 border-l-4 border-lime pl-6">
              <p className="font-mono text-sm font-semibold uppercase tracking-[0.14em] text-[#505050]">
                What we decided against
              </p>
              <p className="mt-3 text-lg leading-[1.7] text-[#373434]">{selected.alternative}</p>
            </div>

            <div className="mt-12 flex items-center justify-between gap-4 border-t border-[#D8D8D8] pt-6">
              <button
                type="button"
                disabled={!previous}
                onClick={() => previous && setSelectedId(previous.id)}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-[#D8D8D8] px-5 text-[15px] font-semibold text-void transition-colors enabled:hover:border-void disabled:opacity-35"
              >
                <ArrowLeft className="size-4" />
                Previous
              </button>
              <span className="font-mono text-sm text-[#505050]">
                {selectedIndex + 1} of {filtered.length}
              </span>
              <button
                type="button"
                disabled={!next}
                onClick={() => next && setSelectedId(next.id)}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-void px-5 text-[15px] font-semibold text-white transition-colors enabled:hover:bg-charcoal disabled:opacity-35"
              >
                Next
                <ArrowRight className="size-4" />
              </button>
            </div>
          </article>
        </div>
      )}
    </div>
  );
}
