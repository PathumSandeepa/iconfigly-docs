"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export interface TocGroup {
  readonly label: string;
  readonly items: ReadonlyArray<{ readonly id: string; readonly label: string }>;
}

export function DocsToc({ groups }: { readonly groups: readonly TocGroup[] }) {
  const [activeId, setActiveId] = useState<string>(groups[0]?.items[0]?.id ?? "");

  useEffect(() => {
    const ids = groups.flatMap((g) => g.items.map((i) => i.id));
    const elements = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [groups]);

  return (
    <nav aria-label="Documentation sections" className="flex flex-col gap-10">
      {groups.map((group) => (
        <div key={group.label} className="flex flex-col gap-4">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-muted">{group.label}</span>
          <ul className="flex flex-col gap-1 border-l border-hairline">
            {group.items.map((item) => {
              const isActive = item.id === activeId;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={cn(
                      "-ml-px block border-l-2 py-2 pl-5 text-[15px] leading-snug transition-colors",
                      isActive
                        ? "border-lime font-semibold text-white"
                        : "border-transparent text-[#B0A79E] hover:text-white",
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
