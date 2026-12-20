import { cn } from "@/lib/utils";

export function LogoMark({ className }: { readonly className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden className={cn("size-7", className)}>
      <rect x="2" y="2" width="28" height="28" rx="8" fill="#151515" stroke="#373434" strokeWidth="1.5" />
      <path
        d="M16 8L23 12V20L16 24L9 20V12L16 8Z"
        stroke="#FFFFFF"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path d="M16 8V16M23 20L16 16M9 20L16 16" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="1.35" />
      <circle cx="16" cy="16" r="2.75" fill="#A7F175" />
    </svg>
  );
}

export function Logo({
  name,
  tone = "dark",
}: {
  readonly name: string;
  readonly tone?: "dark" | "light";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 font-display text-[1.45rem] font-bold tracking-[-0.03em]",
        tone === "dark" ? "text-white" : "text-void",
      )}
    >
      <LogoMark />
      <span>{name}</span>
    </span>
  );
}
