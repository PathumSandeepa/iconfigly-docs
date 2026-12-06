import type { ComponentType } from "react";
import { CircleCheck, Link2 } from "lucide-react";
import type { CapabilityVisual } from "@/domain/capability";
import type { AccessLevel } from "@/domain/sample";
import {
  accessColumns,
  accessRows,
  auditChain,
  environmentTiers,
  sampleResources,
} from "@/content/samples";
import { FeatureIcon } from "@/components/icons/feature-icon";
import { cn } from "@/lib/utils";

const chipClassName = "rounded-xl bg-white text-xs font-medium text-ink shadow-2xs ring-1 ring-zinc-200/70";

const levelDot: Record<AccessLevel, string> = {
  write: "bg-aqua",
  read: "bg-magenta/70",
  none: "bg-ink/15",
};

const levelLabel: Record<AccessLevel, string> = {
  write: "Write",
  read: "Read",
  none: "None",
};

const tierStyles: readonly string[] = [
  "text-coral-hover",
  "text-magenta",
  "text-violet",
  "text-aqua-hover",
];

function CatalogVisualContent() {
  return (
    <div className="flex flex-col gap-2">
      <div className="grid grid-cols-4 gap-1.5">
        {environmentTiers.map((tier, index) => (
          <span
            key={tier}
            className={cn(chipClassName, "py-1.5 text-center font-semibold", tierStyles[index] ?? "text-coral-hover")}
          >
            {tier}
          </span>
        ))}
      </div>
      {sampleResources.map((resource) => (
        <div key={resource.name} className={cn(chipClassName, "flex items-center justify-between gap-2 px-3 py-2")}>
          <span className="flex min-w-0 items-center gap-2">
            <FeatureIcon name={resource.icon} className="size-4 shrink-0 text-coral-hover" />
            <span className="truncate">{resource.name}</span>
          </span>
          <span className="text-[10px] font-semibold text-magenta">{resource.kind}</span>
        </div>
      ))}
    </div>
  );
}

function AccessVisualContent() {
  return (
    <div className="grid grid-cols-[auto_repeat(3,minmax(0,1fr))] gap-1.5">
      <span aria-hidden />
      {accessColumns.map((column) => (
        <span key={column} className="rounded-xl bg-white/95 py-1.5 text-center text-xs font-semibold text-ink shadow-2xs">
          {column}
        </span>
      ))}
      {accessRows.map((row) => (
        <div key={row.team} className="contents">
          <span className="flex items-center whitespace-nowrap rounded-xl bg-white/95 px-2.5 py-2 text-xs font-semibold text-ink shadow-2xs">
            {row.team}
          </span>
          {row.levels.map((level, index) => (
            <span
              key={accessColumns[index]}
              className="flex items-center justify-center gap-1 rounded-xl bg-white/95 px-1 py-2 text-[11px] font-medium text-ink shadow-2xs"
            >
              <span className={cn("size-1.5 rounded-full", levelDot[level])} />
              {levelLabel[level]}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

function AuditVisualContent() {
  return (
    <div className="flex flex-col items-stretch gap-1.5">
      {auditChain.map((entry, index) => (
        <div key={entry.hash} className="flex flex-col items-center gap-1.5">
          <div className={cn(chipClassName, "flex w-full items-center justify-between gap-2 px-3 py-2")}>
            <span>{entry.action}</span>
            <span className="font-mono text-ink/50">{entry.hash}…</span>
          </div>
          {index < auditChain.length - 1 && <Link2 aria-hidden className="size-4 text-aqua-hover" />}
        </div>
      ))}
      <span className={cn(chipClassName, "mt-1 flex items-center justify-center gap-1.5 py-2 font-semibold text-aqua-hover")}>
        <CircleCheck aria-hidden className="size-4 text-aqua" />
        Chain verified
      </span>
    </div>
  );
}

export const capabilityVisuals: Record<CapabilityVisual, ComponentType> = {
  catalog: CatalogVisualContent,
  access: AccessVisualContent,
  audit: AuditVisualContent,
};
