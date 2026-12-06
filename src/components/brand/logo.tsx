import { cn } from "@/lib/utils";

export function LogoMark({ className }: { readonly className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden className={cn("size-8", className)}>
      <rect x="2" y="3" width="27" height="27" rx="6" className="fill-ink" />
      <path
        d="M15.5 8.5L22.5 12.5V20.5L15.5 24.5L8.5 20.5V12.5L15.5 8.5Z"
        stroke="#ffffff"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M15.5 8.5V16.5M22.5 20.5L15.5 16.5M8.5 20.5L15.5 16.5" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="1.4" />
      <circle cx="15.5" cy="16.5" r="2.75" className="fill-signal" />
      <rect x="25" y="2" width="5" height="5" rx="1.5" className="fill-signal" />
    </svg>
  );
}

export function Logo({ name }: { readonly name: string }) {
  return (
    <span className="inline-flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-ink">
      <LogoMark />
      {name}
    </span>
  );
}
