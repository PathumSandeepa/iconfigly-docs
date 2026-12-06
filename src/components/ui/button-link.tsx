import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { AppLink } from "@/components/ui/app-link";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-full border-2 font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magenta focus-visible:ring-offset-2",
  {
    variants: {
      variant: {
        pill: "border-zinc-200 bg-white text-ink hover:border-magenta/40 hover:bg-zinc-50",
        solid: "border-brand bg-brand text-white hover:bg-brand-hover",
        gradient:
          "border-transparent bg-hero-gradient text-white shadow-[0_10px_24px_-6px_rgba(223,72,142,0.45)] hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-6px_rgba(124,58,237,0.5)]",
        aqua: "border-aqua bg-aqua text-ink hover:bg-aqua-hover hover:text-white",
        lime: "border-lime bg-lime text-ink hover:bg-lime/90",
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
