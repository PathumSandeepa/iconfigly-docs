import Image from "next/image";
import logoImg from "../../../public/logo.png";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { readonly className?: string }) {
  return (
    <Image
      src={logoImg}
      alt=""
      width={512}
      height={512}
      aria-hidden
      priority
      className={cn("size-11 object-contain", className)}
    />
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
        "inline-flex items-center gap-2 font-display text-[1.6rem] font-bold tracking-[-0.03em]",
        tone === "dark" ? "text-white" : "text-void",
      )}
    >
      <LogoMark />
      <span>{name}</span>
    </span>
  );
}
