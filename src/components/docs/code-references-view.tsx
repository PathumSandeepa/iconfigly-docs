"use client";

import { useState } from "react";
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
    <div className="flex flex-col gap-12">
      <div role="tablist" aria-label="Codebase layer" className="flex flex-wrap gap-3">
        {layers.map((layer) => {
          const isActive = layer === activeLayer;
          return (
            <button
              key={layer}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveLayer(layer)}
              className={cn(
                "h-12 rounded-full px-7 text-base font-semibold transition-colors",
                isActive
                  ? "bg-lime text-ink"
                  : "border border-hairline bg-elevated text-[#D8D8D8] hover:border-muted hover:text-white",
              )}
            >
              {layer}
            </button>
          );
        })}
      </div>

      <ol className="flex flex-col divide-y divide-hairline border-y border-hairline">
        {activeSpecs.map((spec) => (
          <li key={`${spec.packageOrModule}-${spec.symbol}`} className="flex flex-col gap-6 py-12">
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-4">
                <h3 className="break-all font-mono text-2xl font-bold text-white">{spec.symbol}</h3>
                <span className="rounded-full border border-lime/30 bg-lime/10 px-3.5 py-1 font-mono text-xs font-semibold text-lime">
                  {spec.kind}
                </span>
              </div>
              <p className="break-all font-mono text-sm text-[#B0A79E]">{spec.packageOrModule}</p>
            </div>

            <p className="max-w-3xl text-lg leading-[1.75] text-[#D8D8D8]">{spec.description}</p>
            <CodeBlock code={spec.signature} language="signature" />

            <ul className="flex flex-col gap-3.5">
              {spec.details.map((detail) => (
                <li key={detail} className="flex items-start gap-4 text-base leading-[1.7] text-[#C4C4C4]">
                  <span className="mt-2.5 size-2 shrink-0 rounded-full bg-lime" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
