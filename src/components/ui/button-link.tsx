import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { AppLink } from "@/components/ui/app-link";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-full border-2 font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2",
  {
    variants: {
      variant: {
        pill: "border-zinc-200 bg-white text-ink hover:border-ink hover:bg-zinc-50",
        solid: "border-ink bg-ink text-white hover:border-signal hover:bg-signal",
        gradient:
          "border-transparent bg-hero-gradient text-white shadow-[0_12px_26px_-8px_rgba(255,72,0,0.48)] hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-8px_rgba(255,72,0,0.55)]",
        lime: "border-gold bg-gold text-ink hover:bg-gold/90",
      },
      size: {
        default: "h-10 gap-2 px-5 text-sm",
        lg: "h-13 gap-3 pl-2.5 pr-6 text-sm md:text-base",
      },
    },
    defaultVariants: {
      variant: "pill",
      size: "default",
    },
  },
);

type ButtonLinkProps = ComponentProps<"a"> &
  VariantProps<typeof buttonVariants> & { href: string };

export function ButtonLink({ className, variant, size, ...props }: ButtonLinkProps) {
  return <AppLink className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
