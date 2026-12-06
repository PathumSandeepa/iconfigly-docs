"use client";

import { capabilities } from "@/content/capabilities";
import { StaggeredContainer } from "@/components/brand/animated-elements";
import { SectionHeading } from "@/components/layout/section-heading";
import { CapabilityCard } from "@/components/sections/capability-card";

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="relative w-full scroll-mt-24 overflow-hidden bg-white py-16 md:py-24"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-[96rem] flex-col gap-10 px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-signal">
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
