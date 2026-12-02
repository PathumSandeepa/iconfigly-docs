"use client";

import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { ensureGsapRegistered, gsap, REDUCED_MOTION_QUERY, useGSAP } from "@/lib/gsap";
import { site } from "@/content/site";
import { ArrowBadge } from "@/components/brand/arrow-badge";
import {
  AnimatedStarBadge,
  AsteriskDecoration,
  SparkleDecoration,
} from "@/components/brand/decorations";
import { AppLink } from "@/components/ui/app-link";
import { ButtonLink } from "@/components/ui/button-link";

function InlineArrowPill() {
  const pillRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (!pillRef.current) return;

      const mm = gsap.matchMedia();
      mm.add(REDUCED_MOTION_QUERY, () => {
        gsap.set(pillRef.current, { clearProps: "all" });
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(pillRef.current, {
          scale: 1.05,
          duration: 2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      return () => mm.revert();
    },
    { scope: pillRef },
  );

  return (
    <span
      ref={pillRef}
      data-hero-pill
      aria-hidden
      className="mx-1 inline-flex h-10 w-20 items-center justify-center rounded-full bg-lime align-middle shadow-xs md:mx-3 md:h-14 md:w-28 lg:h-16 lg:w-32 select-none will-change-transform"
    >
      <ArrowRight className="size-7 text-ink md:size-10" strokeWidth={2.2} />
    </span>
  );
}

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const leftDecorRef = useRef<HTMLDivElement>(null);
  const rightDecorRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (!containerRef.current) return;

      const mm = gsap.matchMedia();
      mm.add(REDUCED_MOTION_QUERY, () => {
        gsap.set(
          [
            badgeRef.current,
            headlineRef.current,
            descRef.current,
            actionsRef.current,
            leftDecorRef.current,
            rightDecorRef.current,
          ],
          { clearProps: "all" },
        );
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        if (badgeRef.current) {
          tl.from(badgeRef.current, {
            y: -16,
            opacity: 0,
            duration: 0.75,
          });
        }

        if (headlineRef.current) {
          tl.from(
            headlineRef.current,
            {
              y: 30,
              opacity: 0,
              duration: 0.95,
            },
            "-=0.45",
          );
        }

        if (descRef.current) {
          tl.from(
            descRef.current,
            {
              y: 18,
              opacity: 0,
              duration: 0.75,
            },
            "-=0.6",
          );
        }

        if (actionsRef.current) {
          tl.from(
            actionsRef.current,
            {
              y: 18,
              opacity: 0,
              duration: 0.75,
            },
            "-=0.55",
          );
        }

        const scrollTargets = {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.75,
        };

        if (leftDecorRef.current) {
          gsap.to(leftDecorRef.current, {
            y: -52,
            x: -18,
            ease: "none",
            scrollTrigger: scrollTargets,
          });
        }

        if (rightDecorRef.current) {
          gsap.to(rightDecorRef.current, {
            y: 44,
            x: 18,
            ease: "none",
            scrollTrigger: scrollTargets,
          });
        }

        if (headlineRef.current) {
          gsap.to(headlineRef.current, {
            y: -26,
            ease: "none",
            scrollTrigger: scrollTargets,
          });
        }

        const pill = containerRef.current?.querySelector("[data-hero-pill]");
        if (pill) {
          gsap.to(pill, {
            x: 12,
            ease: "none",
            scrollTrigger: scrollTargets,
          });
        }
      });

      return () => mm.revert();
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      className="relative flex flex-col items-center gap-6 pb-12 pt-8 text-center md:pt-14"
    >
      <div
        ref={leftDecorRef}
        className="pointer-events-none absolute left-0 top-6 hidden size-16 md:block lg:left-6 will-change-transform"
      >
        <AsteriskDecoration className="size-16" delay={0.2} />
      </div>
      <div
        ref={rightDecorRef}
        className="pointer-events-none absolute right-0 top-6 hidden size-16 md:block lg:right-6 will-change-transform"
      >
        <SparkleDecoration className="size-16" delay={0.6} />
      </div>

      <div ref={badgeRef} className="flex flex-wrap items-center justify-center gap-3">
        <AnimatedStarBadge />
        <AppLink
          href="/releases"
          className="group inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white px-4 py-1.5 text-xs font-semibold text-zinc-800 shadow-2xs transition-colors hover:border-brand hover:shadow-xs"
        >
          <span className="flex size-2 rounded-full bg-emerald-500" />
          <span className="font-mono text-brand">v1.0.0 General Availability</span>
          <span className="text-zinc-300">•</span>
          <span className="text-zinc-600 group-hover:text-zinc-900">v2.0 In Active Development</span>
        </AppLink>
      </div>

      <h1
        ref={headlineRef}
        className="text-4xl font-extrabold leading-[1.12] tracking-tight text-zinc-900 sm:text-5xl md:text-6xl lg:text-7xl will-change-transform"
      >
        <span className="block">Take Control of Your</span>
        <span className="block">
          Platform
          <InlineArrowPill />
          with One
        </span>
        <span className="block">Control Plane</span>
      </h1>

      <p
        ref={descRef}
        className="max-w-2xl text-base leading-relaxed text-zinc-600 md:text-lg"
      >
        {site.description}
      </p>

      <div
        ref={actionsRef}
        className="flex flex-wrap items-center justify-center gap-4 pt-2"
      >
        <ButtonLink href="/docs" size="lg">
          <ArrowBadge direction="up-left" />
          Documentation
        </ButtonLink>
        <ButtonLink href="/releases" size="lg">
          Release Notes
          <ArrowBadge />
        </ButtonLink>
      </div>
    </section>
  );
}
