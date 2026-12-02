"use client";

import { useRef } from "react";
import { Asterisk, Sparkle, Star } from "lucide-react";
import { ensureGsapRegistered, gsap, REDUCED_MOTION_QUERY, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface DecorationProps {
  readonly className?: string;
  readonly delay?: number;
}

export function AsteriskDecoration({ className, delay = 0 }: DecorationProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (!ref.current) return;

      const mm = gsap.matchMedia();
      mm.add(REDUCED_MOTION_QUERY, () => {
        gsap.set(ref.current, { clearProps: "all" });
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(ref.current, {
          rotation: 360,
          duration: 18,
          repeat: -1,
          ease: "none",
          delay,
        });
        gsap.to(ref.current, {
          scale: 1.12,
          duration: 2.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay,
        });
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      className={cn("inline-flex items-center justify-center select-none will-change-transform", className)}
    >
      <Asterisk aria-hidden strokeWidth={3.5} className="size-full text-lime" />
    </div>
  );
}

export function SparkleDecoration({ className, delay = 0.5 }: DecorationProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (!ref.current) return;

      const mm = gsap.matchMedia();
      mm.add(REDUCED_MOTION_QUERY, () => {
        gsap.set(ref.current, { clearProps: "all" });
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(ref.current, {
          scale: 1.2,
          opacity: 0.85,
          duration: 2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay,
        });
        gsap.to(ref.current, {
          rotation: 45,
          duration: 6.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay,
        });
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      className={cn("inline-flex items-center justify-center select-none will-change-transform", className)}
    >
      <Sparkle aria-hidden strokeWidth={1.5} className="size-full fill-lime text-lime" />
    </div>
  );
}

export function AnimatedStarBadge({ className }: { readonly className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (!ref.current) return;

      const mm = gsap.matchMedia();
      mm.add(REDUCED_MOTION_QUERY, () => {
        gsap.set(ref.current, { clearProps: "all" });
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(ref.current, {
          y: -4,
          duration: 2.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-lime/60 bg-lime/10 px-3 py-1 text-xs font-semibold text-zinc-900 shadow-2xs backdrop-blur-xs select-none will-change-transform",
        className,
      )}
    >
      <Star className="size-3.5 fill-lime text-lime" />
      <span>Production Core</span>
    </div>
  );
}
