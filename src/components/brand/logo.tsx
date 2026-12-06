import { useId } from "react";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { readonly className?: string }) {
  const gradId = useId().replace(/:/g, "");

  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden className={cn("size-8", className)}>
      <defs>
        <linearGradient id={gradId} x1="6" y1="6" x2="26" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f47463" />
          <stop offset="50%" stopColor="#df488e" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" className="fill-ink" />
      <path
        d="M16 6.5L24.5 11.25V20.75L16 25.5L7.5 20.75V11.25L16 6.5Z"
        stroke={`url(#${gradId})`}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M16 6.5V16M24.5 20.75L16 16M7.5 20.75L16 16" stroke={`url(#${gradId})`} strokeWidth="1.5" />
      <circle cx="16" cy="16" r="3" className="fill-aqua" />
    </svg>
  );
}

export function Logo({ name }: { readonly name: string }) {
  return (
    <span className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-ink">
      <LogoMark />
      {name}
    </span>
  );
}
