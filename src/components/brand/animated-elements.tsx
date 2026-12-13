"use client";

import { useRef } from "react";
import { ensureGsapRegistered, gsap, REDUCED_MOTION_QUERY, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface AnimatedTextRevealProps {
  readonly children: React.ReactNode;
  readonly className?: string;
  readonly delay?: number;
  readonly scrub?: boolean | number;
}

export function AnimatedTextReveal({
  children,
  className,
  delay = 0.08,
  scrub = 0.65,
}: AnimatedTextRevealProps) {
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
        gsap.fromTo(
          ref.current,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            delay: scrub === false ? delay : 0,
            scrollTrigger: {
              trigger: ref.current,
              start: "top 92%",
              end: "top 68%",
              scrub,
              once: scrub === false,
            },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}

interface StaggeredContainerProps {
  readonly children: React.ReactNode;
  readonly className?: string;
  readonly selector?: string;
  readonly stagger?: number;
  readonly delay?: number;
  readonly scrub?: boolean | number;
}

export function StaggeredContainer({
  children,
  className,
  selector = "[data-animate]",
  stagger = 0.09,
  delay = 0,
  scrub = 0.7,
}: StaggeredContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (!containerRef.current) return;
      const elements = containerRef.current.querySelectorAll(selector);
      if (elements.length === 0) return;

      const mm = gsap.matchMedia();
      mm.add(REDUCED_MOTION_QUERY, () => {
        gsap.set(elements, { clearProps: "all" });
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          elements,
          { y: 32, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            stagger,
            delay: scrub === false ? delay : 0,
            ease: scrub === false ? "power3.out" : "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 92%",
              end: "top 64%",
              scrub,
              once: scrub === false,
            },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: containerRef },
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

interface ScrollScrubBandProps {
  readonly children: React.ReactNode;
  readonly className?: string;
  readonly yOffset?: number;
  readonly initialScale?: number;
  readonly scrub?: number;
}

export function ScrollScrubBand({
  children,
  className,
  yOffset = 34,
  initialScale = 0.975,
  scrub = 0.8,
}: ScrollScrubBandProps) {
  const bandRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (!bandRef.current) return;

      const mm = gsap.matchMedia();
      mm.add(REDUCED_MOTION_QUERY, () => {
        gsap.set(bandRef.current, { clearProps: "all" });
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          bandRef.current,
          { y: yOffset, opacity: 0.25, scale: initialScale },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: bandRef.current,
              start: "top 92%",
              end: "top 58%",
              scrub,
            },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: bandRef },
  );

  return (
    <div ref={bandRef} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}
