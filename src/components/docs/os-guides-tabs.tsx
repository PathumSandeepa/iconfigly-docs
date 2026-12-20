"use client";

import { useState } from "react";
import { CheckCircle2, Info, Laptop, Layers, Terminal } from "lucide-react";
import type { OSPlatformGuide } from "@/domain/docs";
import { CodeBlock } from "@/components/ui/code-block";
import { cn } from "@/lib/utils";

interface OSGuidesTabsProps {
  readonly guides: readonly OSPlatformGuide[];
}

export function OSGuidesTabs({ guides }: OSGuidesTabsProps) {
  const [activeOS, setActiveOS] = useState<OSPlatformGuide["os"]>("mac");
  const currentGuide = guides.find((g) => g.os === activeOS) ?? guides[0];

  return (
    <div className="flex flex-col gap-6 rounded-[20px] border border-hairline bg-elevated p-6 text-white sm:p-8">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-lime">
          <Laptop className="size-4" />
          <span>Cross-Platform Execution Matrix</span>
        </div>
        <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Environment Guides: macOS, Linux &amp; Windows
        </h3>
        <p className="text-sm leading-relaxed text-[#C4C4C4]">
          Select your host OS for Docker Compose startup commands, OpenBao readiness checks, and CLI/SDK test runners.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-b border-hairline pb-4">
        {guides.map((guide) => {
          const isActive = guide.os === activeOS;
          return (
            <button
              key={guide.os}
              type="button"
              onClick={() => setActiveOS(guide.os)}
              className={cn(
                "inline-flex items-center gap-2 rounded-[10px] px-4 py-2 text-xs font-semibold transition-colors",
                isActive
                  ? "bg-lime text-ink"
                  : "border border-hairline bg-void text-[#D8D8D8] hover:border-muted hover:text-white",
              )}
            >
              <span>{guide.name}</span>
              <span
                className={cn(
                  "rounded-[4px] px-1.5 py-0.5 font-mono text-[10px]",
                  isActive ? "bg-ink/15 text-ink" : "bg-elevated text-[#B0A79E]",
                )}
              >
                {guide.os.toUpperCase()}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-[12px] border border-hairline bg-void/70 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-lime" />
            <span className="text-xs font-semibold text-white">Active Environment: {currentGuide.name}</span>
          </div>
          <span className="rounded-[6px] border border-hairline bg-elevated px-2.5 py-0.5 font-mono text-[11px] text-[#C4C4C4]">
            {currentGuide.badge}
          </span>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <div className="flex flex-col gap-3">
            <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-white">
              <CheckCircle2 className="size-3.5 text-lime" />
              <span>Host Prerequisites</span>
            </h4>
            <ul className="flex flex-col gap-2.5 rounded-[14px] border border-hairline bg-void/60 p-4">
              {currentGuide.prerequisites.map((req) => (
                <li key={req} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#D8D8D8]">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-lime" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-white">
              <Info className="size-3.5 text-studio-cyan" />
              <span>Kernel &amp; Filesystem Architecture</span>
            </h4>
            <ul className="flex flex-col gap-2.5 rounded-[14px] border border-hairline bg-void/60 p-4">
              {currentGuide.architectureNotes.map((note) => (
                <li key={note} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#D8D8D8]">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-studio-cyan" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-white">
              <Terminal className="size-3.5 text-lime" />
              <span>Bootstrap &amp; Launch Sequence</span>
            </h4>
            <span className="text-[11px] text-muted">Copy &amp; execute in root repository</span>
          </div>
          <CodeBlock code={currentGuide.bootstrapCommands} title={`${currentGuide.os}-bootstrap.sh`} />
        </div>

        <div className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-white">
              <Layers className="size-3.5 text-studio-orchid" />
              <span>Platform Verification &amp; Test Commands</span>
            </h4>
            <span className="text-[11px] text-muted">Verification in running containers</span>
          </div>
          <CodeBlock code={currentGuide.testCommands} title={`${currentGuide.os}-test-suite.sh`} />
        </div>
      </div>
    </div>
  );
}
