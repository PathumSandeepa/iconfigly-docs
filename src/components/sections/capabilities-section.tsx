"use client";

import { useId } from "react";
import { capabilities } from "@/content/capabilities";
import { StaggeredContainer } from "@/components/brand/animated-elements";
import { SectionHeading } from "@/components/layout/section-heading";
import { CapabilityCard } from "@/components/sections/capability-card";

export function CapabilitiesSection() {
  const gradId = useId().replace(/:/g, "");

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="relative w-full scroll-mt-24 overflow-hidden bg-white py-16 md:py-24"
    >
      {/* Subtle full-width ribbon wave */}
      <svg
        aria-hidden
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-10 h-24 w-full opacity-25"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#f47463" />
            <stop offset="50%" stopColor="#df488e" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <path
          d="M -20 65 C 280 10, 560 115, 860 52 C 1120 -5, 1300 95, 1460 40"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative z-10 mx-auto flex w-full max-w-[96rem] flex-col gap-10 px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col gap-2">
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
          className="grid gap-6 md:grid-cols-3"
        >
          {capabilities.map((capability) => (
            <div key={capability.id} data-capability-card>
              <CapabilityCard capability={capability} />
            </div>
          ))}
        </StaggeredContainer>
      </div>
    </section>
  );
}
