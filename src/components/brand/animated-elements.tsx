"use client";

import { useRef } from "react";
import { Sparkles, Star } from "lucide-react";
import { ensureGsapRegistered, gsap, REDUCED_MOTION_QUERY, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface FloatingStarProps {
  readonly className?: string;
  readonly size?: "sm" | "md" | "lg";
  readonly delay?: number;
}

export function FloatingStar({ className, size = "md", delay = 0 }: FloatingStarProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (!containerRef.current) return;

      const mm = gsap.matchMedia();
      mm.add(REDUCED_MOTION_QUERY, () => {
        gsap.set(containerRef.current, { clearProps: "all" });
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(containerRef.current, {
          y: -10,
          rotation: 180,
          duration: 3.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay,
        });
        gsap.to(containerRef.current, {
          scale: 1.18,
          duration: 2.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: delay + 0.4,
        });
        gsap.to(containerRef.current, {
          yPercent: -28,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.9,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef },
  );

  const sizeClasses = {
    sm: "size-4",
    md: "size-6",
    lg: "size-9",
  }[size];

  return (
    <div
      ref={containerRef}
      className={cn(
        "inline-flex items-center justify-center select-none text-lime drop-shadow-xs will-change-transform",
        className,
      )}
    >
      <Star className={cn(sizeClasses, "fill-lime stroke-lime")} />
    </div>
  );
}

interface FloatingSparklesProps {
  readonly className?: string;
  readonly delay?: number;
}

export function FloatingSparkles({ className, delay = 0.3 }: FloatingSparklesProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (!containerRef.current) return;

      const mm = gsap.matchMedia();
      mm.add(REDUCED_MOTION_QUERY, () => {
        gsap.set(containerRef.current, { clearProps: "all" });
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(containerRef.current, {
          scale: 1.24,
          opacity: 0.92,
          duration: 1.9,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay,
        });
        gsap.to(containerRef.current, {
          rotation: 90,
          duration: 5.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay,
        });
        gsap.to(containerRef.current, {
          yPercent: 24,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.9,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      className={cn(
        "inline-flex items-center justify-center select-none text-lime drop-shadow-xs will-change-transform",
        className,
      )}
    >
      <Sparkles className="size-6 fill-lime stroke-brand" />
    </div>
  );
}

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

/**
 * Wraps a marketing section or card group so its elevation, scale, and entrance
 * glide smoothly in sync with page scroll via GSAP ScrollTrigger scrub.
 */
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
