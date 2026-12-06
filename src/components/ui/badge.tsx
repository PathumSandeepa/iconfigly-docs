import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
  {
    variants: {
      variant: {
        brand: "bg-signal text-white",
        soft: "bg-signal/10 text-signal",
        signal: "border border-signal/25 bg-signal/10 text-signal",
        amber: "border border-amber/35 bg-amber/15 text-amber-800",
        mint: "border border-mint/30 bg-mint/12 text-mint-hover",
        ice: "border border-ice/30 bg-ice/10 text-ice",
        ink: "bg-ink text-white",
        gradient: "bg-hero-gradient text-white",
        lime: "bg-gold text-ink",
        outline: "border border-ink/20 bg-white text-ink/75",
        highlight: "border-2 border-signal/60 bg-white text-inherit",
      },
    },
    defaultVariants: {
      variant: "brand",
    },
  },
);

type BadgeProps = ComponentProps<"span"> & VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
