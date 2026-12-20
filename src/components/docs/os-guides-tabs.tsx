"use client";

import { useState } from "react";
import type { OSPlatformGuide } from "@/domain/docs";
import { CodeBlock } from "@/components/ui/code-block";
import { cn } from "@/lib/utils";

interface OSGuidesTabsProps {
  readonly guides: readonly OSPlatformGuide[];
}

function BulletList({ items, dot }: { readonly items: readonly string[]; readonly dot: string }) {
  return (
    <ul className="flex flex-col gap-4">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-4 text-lg leading-[1.7] text-[#D8D8D8]">
          <span className={cn("mt-3 size-2 shrink-0 rounded-full", dot)} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function OSGuidesTabs({ guides }: OSGuidesTabsProps) {
  const [activeOS, setActiveOS] = useState<OSPlatformGuide["os"]>("mac");
  const currentGuide = guides.find((g) => g.os === activeOS) ?? guides[0];

  return (
    <div className="flex flex-col gap-12">
      <div role="tablist" aria-label="Operating system" className="flex flex-wrap gap-3">
        {guides.map((guide) => {
          const isActive = guide.os === activeOS;
          return (
            <button
              key={guide.os}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveOS(guide.os)}
              className={cn(
                "h-12 rounded-full px-7 text-base font-semibold transition-colors",
                isActive
                  ? "bg-lime text-ink"
                  : "border border-hairline bg-elevated text-[#D8D8D8] hover:border-muted hover:text-white",
              )}
            >
              {guide.name}
            </button>
          );
        })}
      </div>

      <p className="font-mono text-sm text-lime">{currentGuide.badge}</p>

      <div className="flex flex-col gap-5">
        <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">Prerequisites</h3>
        <BulletList items={currentGuide.prerequisites} dot="bg-lime" />
      </div>

      <div className="flex flex-col gap-5">
        <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">How it runs on this host</h3>
        <BulletList items={currentGuide.architectureNotes} dot="bg-studio-cyan" />
      </div>

      <div className="flex flex-col gap-5">
        <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">Bootstrap the stack</h3>
        <p className="text-lg leading-[1.7] text-[#C4C4C4]">Run these from the root of the repository.</p>
        <CodeBlock code={currentGuide.bootstrapCommands} title={`${currentGuide.os}-bootstrap.sh`} />
      </div>

      <div className="flex flex-col gap-5">
        <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">Verify it works</h3>
        <p className="text-lg leading-[1.7] text-[#C4C4C4]">Checks that run against the live containers.</p>
        <CodeBlock code={currentGuide.testCommands} title={`${currentGuide.os}-test-suite.sh`} />
      </div>
    </div>
  );
}
