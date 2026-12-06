"use client";

import { useId } from "react";
import { capabilities } from "@/content/capabilities";
import {
  ScrollScrubBand,
  StaggeredContainer,
} from "@/components/brand/animated-elements";
import { SectionHeading } from "@/components/layout/section-heading";
import { CapabilityCard } from "@/components/sections/capability-card";

export function CapabilitiesSection() {
  const gradId = useId().replace(/:/g, "");

  return (
    <ScrollScrubBand yOffset={36} initialScale={0.975} scrub={0.8}>
      <section
        id="capabilities"
        aria-labelledby="capabilities-heading"
        className="relative mt-16 flex scroll-mt-24 flex-col gap-8 overflow-hidden rounded-3xl border border-zinc-200/80 bg-white bg-dot-matrix p-6 shadow-2xs md:p-10"
      >
        {/* Soft white radial veil so text remains crisp over dot matrix */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/85 via-white/55 to-white/90"
        />

        {/* Subtle flowing ribbon corner motif echoing hero */}
        <svg
          aria-hidden
          viewBox="0 0 320 90"
          fill="none"
          className="pointer-events-none absolute -right-6 -top-2 h-20 w-64 opacity-50"
        >
          <defs>
            <linearGradient id={gradId} x1="0" y1="45" x2="320" y2="45" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f47463" />
              <stop offset="50%" stopColor="#df488e" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
          <path
            d="M 10 62 C 80 12, 145 88, 210 34 C 250 2, 285 45, 315 24"
            stroke={`url(#${gradId})`}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>

        <div className="relative z-10 flex flex-col gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-hero-gradient">
            Core Platform
          </span>
          <SectionHeading
            id="capabilities-heading"
            title="Core Platform Capabilities"
            description="The foundational primitives every platform team needs: single-pane topology, scoped RBAC, and tamper-evident audit trails."
          />
        </div>

        <StaggeredContainer
          selector="[data-capability-card]"
          stagger={0.12}
          scrub={0.75}
          className="relative z-10 grid gap-5 md:grid-cols-3"
        >
          {capabilities.map((capability) => (
            <div key={capability.id} data-capability-card>
              <CapabilityCard capability={capability} />
            </div>
          ))}
        </StaggeredContainer>
      </section>
    </ScrollScrubBand>
  );
}
