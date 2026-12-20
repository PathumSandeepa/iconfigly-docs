"use client";

import { useState } from "react";
import { Code2, Cpu, FileCode2 } from "lucide-react";
import type { CodeReferenceSpec } from "@/domain/docs";
import { CodeBlock } from "@/components/ui/code-block";
import { cn } from "@/lib/utils";

interface CodeReferencesViewProps {
  readonly specs: readonly CodeReferenceSpec[];
}

export function CodeReferencesView({ specs }: CodeReferencesViewProps) {
  const layers = Array.from(new Set(specs.map((s) => s.layer)));
  const [activeLayer, setActiveLayer] = useState<string>(layers[0] ?? "");

  const activeSpecs = specs.filter((s) => s.layer === activeLayer);

  return (
    <div className="flex flex-col gap-6 rounded-[20px] border border-hairline bg-elevated p-6 text-white sm:p-8">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-studio-orchid">
          <Code2 className="size-4" />
          <span>Internal Engineering Mechanics</span>
        </div>
        <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Function-Wise Codebase Reference
        </h3>
        <p className="text-sm leading-relaxed text-[#C4C4C4]">
          Technical breakdown of core HTTP handlers, OpenBao adapters, secret redaction helpers, runtime bundle &amp;
          telemetry services, iconfigly-cli supervisor, polyglot SDKs, and Next.js proxy routing.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-b border-hairline pb-4">
        {layers.map((layer) => {
          const isActive = layer === activeLayer;
          return (
            <button
              key={layer}
              type="button"
              onClick={() => setActiveLayer(layer)}
              className={cn(
                "inline-flex items-center gap-2 rounded-[10px] px-3.5 py-2 text-xs font-semibold transition-colors",
                isActive
                  ? "bg-lime text-ink"
                  : "border border-hairline bg-void text-[#D8D8D8] hover:border-muted hover:text-white",
              )}
            >
              <Cpu className="size-3.5" />
              <span>{layer}</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-5">
        {activeSpecs.map((spec) => (
          <div
            key={`${spec.packageOrModule}-${spec.symbol}`}
            className="flex flex-col gap-3.5 rounded-[16px] border border-hairline bg-void/65 p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <FileCode2 className="size-4 text-lime" />
                <span className="font-mono text-xs font-medium text-[#B0A79E]">{spec.packageOrModule}</span>
                <span className="text-hairline">/</span>
                <span className="font-mono text-sm font-bold text-white">{spec.symbol}</span>
              </div>
              <span className="rounded-[6px] border border-lime/30 bg-lime/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-lime">
                {spec.kind}
              </span>
            </div>

            <CodeBlock code={spec.signature} language="signature" />

            <p className="text-xs leading-relaxed text-[#D8D8D8]">{spec.description}</p>

            <div className="flex flex-col gap-2 rounded-[12px] border border-hairline bg-elevated p-4">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
                Implementation Details &amp; Guarantees
              </span>
              <ul className="flex flex-col gap-1.5">
                {spec.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2 text-xs leading-relaxed text-[#C4C4C4]">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-lime" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
