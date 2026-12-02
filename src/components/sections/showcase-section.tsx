"use client";

import { useRef } from "react";
import { ensureGsapRegistered, gsap, REDUCED_MOTION_QUERY, useGSAP } from "@/lib/gsap";
import { showcaseTiles } from "@/content/showcase";
import { ShowcaseTile } from "@/components/sections/showcase-tile";

export function ShowcaseSection() {
  const containerRef = useRef<HTMLElement>(null);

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
      className="flex items-center justify-center gap-3 pb-16 md:gap-5"
    >
      {showcaseTiles.map((tile) => (
        <div
          key={tile.id}
          className="showcase-tile-item flex flex-1 min-w-0 will-change-transform transition-transform duration-300 ease-out hover:-translate-y-1.5"
        >
          <ShowcaseTile tile={tile} />
        </div>
      ))}
    </section>
  );
}
