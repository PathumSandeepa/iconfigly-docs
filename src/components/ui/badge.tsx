import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-[6px] px-2.5 py-1 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        brand: "bg-lime text-ink font-semibold",
        soft: "border border-hairline bg-elevated text-[#D8D8D8]",
        signal: "bg-lime/15 text-lime border border-lime/30",
        amber: "bg-studio-coral/15 text-studio-coral border border-studio-coral/30",
        mint: "bg-lime/15 text-lime border border-lime/30",
        ice: "bg-studio-cyan/15 text-studio-cyan border border-studio-cyan/30",
        orchid: "bg-studio-orchid/15 text-studio-orchid border border-studio-orchid/30",
        periwinkle: "bg-studio-periwinkle/15 text-studio-periwinkle border border-studio-periwinkle/30",
        ink: "bg-void text-white border border-hairline",
        gradient: "bg-affinity-lime-cyan text-ink font-semibold",
        lime: "bg-lime text-ink font-semibold",
        outline: "border border-[#505050] bg-transparent text-[#D8D8D8]",
        lightOutline: "border border-[#505050] bg-transparent text-void",
        highlight: "border border-lime/50 bg-lime/10 text-lime",
      },
    },
    defaultVariants: {
      variant: "soft",
    },
  },
);

type BadgeProps = ComponentProps<"span"> & VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
