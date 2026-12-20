"use client";

import { useState } from "react";
import { CheckCircle2, Play, Target } from "lucide-react";
import type { TestSuiteCommand } from "@/domain/docs";
import { CodeBlock } from "@/components/ui/code-block";
import { cn } from "@/lib/utils";

interface TestCommandsViewProps {
  readonly commands: readonly TestSuiteCommand[];
}

export function TestCommandsView({ commands }: TestCommandsViewProps) {
  const [filter, setFilter] = useState<"all" | "api" | "web" | "infra">("all");

  const filteredCommands = filter === "all" ? commands : commands.filter((c) => c.target === filter);

  return (
    <div className="flex flex-col gap-6 rounded-[20px] border border-hairline bg-elevated p-6 text-white sm:p-8">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-studio-cyan">
          <Play className="size-4" />
          <span>Verification &amp; Quality Assurance</span>
        </div>
        <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Automated Test Suites &amp; Static Analysis
        </h3>
        <p className="text-sm leading-relaxed text-[#C4C4C4]">
          Every layer of the platform contains automated verification. Execute unit tests, concurrent race checks,
          polyglot SDK suites, end-to-end browser workflows, and schema migrations against live Docker containers.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-b border-hairline pb-4">
        {(
          [
            { id: "all", label: "All Suites" },
            { id: "api", label: "API Backend (Go)" },
            { id: "web", label: "Web Frontend (Next.js)" },
            { id: "infra", label: "Infra, CLI & SDKs" },
          ] as const
        ).map((tab) => {
          const isActive = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={cn(
                "rounded-[10px] px-3.5 py-2 text-xs font-semibold transition-colors",
                isActive
                  ? "bg-lime text-ink"
                  : "border border-hairline bg-void text-[#D8D8D8] hover:border-muted hover:text-white",
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {filteredCommands.map((test) => (
          <div
            key={test.name}
            className="flex flex-col justify-between gap-4 rounded-[16px] border border-hairline bg-void/65 p-5"
          >
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-white">{test.name}</span>
                <span className="inline-flex items-center gap-1 rounded-[6px] border border-hairline bg-elevated px-2 py-0.5 font-mono text-[10px] font-semibold text-lime">
                  <Target className="size-2.5" />
                  {test.target.toUpperCase()}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[#C4C4C4]">{test.purpose}</p>
            </div>

            <div className="flex flex-col gap-2.5">
              <CodeBlock code={test.command} title="terminal command" />
              <div className="flex items-start gap-2 rounded-[10px] border border-lime/25 bg-lime/10 p-2.5 text-[11px] text-lime">
                <CheckCircle2 className="mt-0.5 size-3.5 shrink-0" />
                <span className="font-mono">{test.expectation}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
