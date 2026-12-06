import { cva } from "class-variance-authority";
import type { ShowcaseTile as ShowcaseTileModel } from "@/domain/showcase";
import { FeatureIcon } from "@/components/icons/feature-icon";
import { cn } from "@/lib/utils";

const tileVariants = cva(
  "relative flex min-w-0 flex-1 flex-col items-center justify-center gap-3 overflow-hidden rounded-[1.75rem] px-3 text-center transition-shadow duration-300",
  {
    variants: {
      tone: {
        brand: "border border-zinc-200/90 bg-white bg-dot-matrix text-ink shadow-xs",
        ink: "border border-zinc-800 bg-ink bg-dot-matrix-dark text-white shadow-sm",
      },
      emphasis: {
        compact: "hidden h-36 sm:flex md:h-48 lg:h-56",
        tall: "h-44 md:h-60 lg:h-72",
        hero: "h-56 flex-[1.25] border-0 bg-hero-gradient text-white shadow-[0_20px_44px_-12px_rgba(223,72,142,0.45)] md:h-72 lg:h-[22rem]",
      },
    },
  },
);

const accentPositions: readonly string[] = [
  "left-3 top-5 md:left-5",
  "right-3 top-3 md:right-5",
  "bottom-4 left-1/2 -translate-x-1/2 md:bottom-5",
];

const accentIconTones: readonly string[] = ["text-coral", "text-violet", "text-aqua-hover"];

const compactIconColorById: Record<string, string> = {
  catalog: "text-coral",
  audit: "text-aqua",
};

const inkIconColorById: Record<string, string> = {
  graph: "text-coral",
  rbac: "text-aqua",
};

export function ShowcaseTile({ tile }: { readonly tile: ShowcaseTileModel }) {
  const isHero = tile.emphasis === "hero";
  const isInk = tile.tone === "ink" && !isHero;
  const iconToneClass = isHero
    ? "text-white drop-shadow-xs"
    : isInk
      ? (inkIconColorById[tile.id] ?? "text-coral")
      : (compactIconColorById[tile.id] ?? "text-magenta");

  return (
    <div className={cn(tileVariants({ tone: tile.tone, emphasis: tile.emphasis }))}>
      {isHero && (
        <div
          aria-hidden
          className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-aqua/25 blur-2xl"
        />
      )}
      {tile.accents.map((accent, index) => (
        <span
          key={accent}
          className={cn(
            "absolute inline-flex size-9 items-center justify-center rounded-xl bg-white/95 shadow-sm ring-1 ring-white/40 md:size-10",
            accentPositions[index],
            accentIconTones[index] ?? "text-magenta",
          )}
        >
          <FeatureIcon name={accent} className="size-4.5 md:size-5" />
        </span>
      ))}
      <FeatureIcon name={tile.icon} className={cn("relative z-10 size-11 md:size-14 lg:size-16", iconToneClass)} strokeWidth={1.6} />
      <span
        className={cn(
          "relative z-10 text-xs font-semibold tracking-tight md:text-sm",
          isHero || isInk ? "text-white" : "text-ink",
        )}
      >
        {tile.label}
      </span>
    </div>
  );
}
