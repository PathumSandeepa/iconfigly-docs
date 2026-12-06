"use client";

import { useId, useRef } from "react";
import { ensureGsapRegistered, gsap, REDUCED_MOTION_QUERY, useGSAP } from "@/lib/gsap";
import { showcaseTiles } from "@/content/showcase";
import { ShowcaseTile } from "@/components/sections/showcase-tile";

export function ShowcaseSection() {
  const containerRef = useRef<HTMLElement>(null);
  const gradId = useId().replace(/:/g, "");

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (!containerRef.current) return;
      const tiles = Array.from(
        containerRef.current.querySelectorAll<HTMLElement>(".showcase-tile-item"),
      );
      if (tiles.length === 0) return;

      const mm = gsap.matchMedia();
      mm.add(REDUCED_MOTION_QUERY, () => {
        gsap.set(tiles, { clearProps: "all" });
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(tiles, {
          y: 36,
          opacity: 0,
          stagger: 0.09,
          duration: 0.85,
          ease: "power3.out",
          delay: 0.25,
          clearProps: "transform",
        });

        const midIndex = (tiles.length - 1) / 2;
        tiles.forEach((tile, index) => {
          const distanceFromCenter = Math.abs(index - midIndex);
          const scrubY = distanceFromCenter === 0 ? -24 : distanceFromCenter <= 1 ? -10 : 14;
          gsap.fromTo(
            tile,
            { y: scrubY * -0.5 },
            {
              y: scrubY,
              ease: "none",
              scrollTrigger: {
                trigger: containerRef.current,
                start: "top 85%",
                end: "bottom 15%",
                scrub: 0.85,
              },
            },
          );
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      aria-label="Product highlights"
      className="relative flex items-center justify-center gap-3 pb-16 md:gap-5"
    >
      {/* Subtle flowing spline echoing hero ribbon behind showcase tiles */}
      <svg
        aria-hidden
        viewBox="0 0 1200 180"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-36 w-full -translate-y-1/2 opacity-40"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#f47463" />
            <stop offset="45%" stopColor="#df488e" />
            <stop offset="75%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <path
          d="M -20 110 C 200 20, 380 170, 600 85 C 820 0, 1000 160, 1220 65"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>

      {showcaseTiles.map((tile) => (
        <div
          key={tile.id}
          className="showcase-tile-item flex min-w-0 flex-1 will-change-transform transition-transform duration-300 ease-out hover:-translate-y-1.5"
        >
          <ShowcaseTile tile={tile} />
        </div>
      ))}
    </section>
  );
}
