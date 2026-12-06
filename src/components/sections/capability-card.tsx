import type { Capability } from "@/domain/capability";
import { ArrowBadge } from "@/components/brand/arrow-badge";
import { capabilityVisuals } from "@/components/sections/capability-visuals";
import { AppLink } from "@/components/ui/app-link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const docAnchors: Record<string, string> = {
  catalog: "/docs#catalog-management",
  access: "/docs#rbac-governance",
  audit: "/docs#audit-trail",
};

export function CapabilityCard({ capability }: { readonly capability: Capability }) {
  const Visual = capabilityVisuals[capability.visual];
  const { highlighted } = capability;
  const isAudit = capability.id === "audit";
  const docLink = docAnchors[capability.id] ?? "/docs";

  return (
    <Card
      className={cn(
        "flex h-full flex-col gap-4 rounded-[2rem] border p-6 shadow-2xs transition-all duration-200 hover:-translate-y-0.5",
        highlighted
          ? "border-ink bg-ink bg-dot-matrix-dark text-white shadow-md"
          : isAudit
            ? "border-zinc-200/90 bg-sand/50 hover:border-mint/60"
            : "border-zinc-200/90 bg-white hover:border-signal/60",
      )}
    >
      <CardHeader>
        <CardTitle className={highlighted ? "text-white" : "text-ink"}>{capability.title}</CardTitle>
        <AppLink href={docLink} aria-label={`Read documentation for ${capability.title}`}>
          <ArrowBadge tone={highlighted ? "gradient" : isAudit ? "mint" : "signal"} />
        </AppLink>
      </CardHeader>

      <Separator
        className={cn(
          "h-0.5",
          highlighted
            ? "bg-hero-gradient"
            : isAudit
              ? "bg-gradient-to-r from-mint to-ice/60"
              : "bg-gradient-to-r from-signal to-amber",
        )}
      />

      <CardContent className="flex-1">
        <CardDescription className={highlighted ? "text-zinc-300" : "text-ink/70"}>
          {capability.summary}
        </CardDescription>
        <div
          className={cn(
            "mt-auto rounded-2xl p-4",
            highlighted
              ? "bg-hero-gradient shadow-[0_10px_24px_-8px_rgba(255,72,0,0.45)]"
              : isAudit
                ? "border border-mint/25 bg-white"
                : "border border-signal/20 bg-canvas",
          )}
        >
          <Visual />
        </div>
      </CardContent>
    </Card>
  );
}
