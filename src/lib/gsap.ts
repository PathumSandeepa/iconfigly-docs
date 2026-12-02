"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

let pluginsRegistered = false;

/**
 * Registers GSAP ScrollTrigger and React integration once on the client
 * and configures sensible defaults for GPU-composited scroll animations.
 */
export function ensureGsapRegistered(): void {
  if (typeof window === "undefined" || pluginsRegistered) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger, useGSAP);
  gsap.defaults({ force3D: true });
  ScrollTrigger.defaults({
    fastScrollEnd: true,
    preventOverlaps: true,
  });

  pluginsRegistered = true;
}

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export { gsap, ScrollTrigger, useGSAP };
