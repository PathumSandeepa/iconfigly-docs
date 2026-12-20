import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { AppLink } from "@/components/ui/app-link";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-[12px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-void",
  {
    variants: {
      variant: {
        lime: "bg-lime text-ink hover:bg-lime-hover active:bg-lime-active",
        stone: "bg-stone text-ink hover:bg-stone-hover active:bg-muted",
        white: "bg-white text-void hover:bg-[#ECECEC] active:bg-[#D8D8D8]",
        solid: "bg-lime text-ink hover:bg-lime-hover active:bg-lime-active",
        pill: "border border-hairline bg-elevated text-white hover:bg-hairline",
        gradient: "bg-lime text-ink hover:bg-lime-hover active:bg-lime-active",
      },
      size: {
        default: "h-10 gap-2 px-5 text-sm",
        lg: "h-12 gap-2.5 px-6 text-base",
      },
    },
    defaultVariants: {
      variant: "lime",
      size: "default",
    },
  },
);

type ButtonLinkProps = ComponentProps<"a"> &
  VariantProps<typeof buttonVariants> & { href: string };

export function ButtonLink({ className, variant, size, ...props }: ButtonLinkProps) {
  return <AppLink className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
