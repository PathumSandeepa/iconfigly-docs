"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import type { TestSuiteCommand } from "@/domain/docs";
import { CodeBlock } from "@/components/ui/code-block";
import { cn } from "@/lib/utils";

interface TestCommandsViewProps {
  readonly commands: readonly TestSuiteCommand[];
}

const TABS = [
  { id: "all", label: "All suites" },
  { id: "api", label: "API (Go)" },
  { id: "web", label: "Web (Next.js)" },
  { id: "infra", label: "Infra, CLI and SDKs" },
] as const;

export function TestCommandsView({ commands }: TestCommandsViewProps) {
  const [filter, setFilter] = useState<(typeof TABS)[number]["id"]>("all");
  const filtered = filter === "all" ? commands : commands.filter((c) => c.target === filter);

  return (
    <div className="flex flex-col gap-12">
      <div role="tablist" aria-label="Test target" className="flex flex-wrap gap-3">
        {TABS.map((tab) => {
          const isActive = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setFilter(tab.id)}
              className={cn(
                "h-12 rounded-full px-7 text-base font-semibold transition-colors",
                isActive
                  ? "bg-lime text-ink"
                  : "border border-hairline bg-elevated text-[#D8D8D8] hover:border-muted hover:text-white",
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <ol className="flex flex-col divide-y divide-hairline border-y border-hairline">
        {filtered.map((test) => (
          <li key={test.name} className="flex flex-col gap-6 py-12">
            <div className="flex flex-wrap items-center gap-4">
              <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">{test.name}</h3>
              <span className="rounded-full border border-hairline bg-elevated px-3.5 py-1 font-mono text-xs font-semibold uppercase text-lime">
                {test.target}
              </span>
            </div>
            <p className="max-w-3xl text-lg leading-[1.75] text-[#C4C4C4]">{test.purpose}</p>
            <CodeBlock code={test.command} title="terminal" />
            <p className="flex items-start gap-3 text-base leading-[1.7] text-lime">
              <CheckCircle2 className="mt-1 size-5 shrink-0" />
              <span>{test.expectation}</span>
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
