"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { BookOpen, Shield, Terminal } from "lucide-react";
import { useAppVersion } from "@/components/providers/version-provider";

export function DocsHero() {
  const appVersion = useAppVersion();
  const containerRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (badgeRef.current) {
        tl.from(badgeRef.current, { y: -12, opacity: 0, duration: 0.55 });
      }
      if (titleRef.current) {
        tl.from(titleRef.current, { y: 20, opacity: 0, duration: 0.65 }, "-=0.3");
      }
      if (descRef.current) {
        tl.from(descRef.current, { y: 16, opacity: 0, duration: 0.55 }, "-=0.3");
      }
      if (statsRef.current) {
        tl.from(statsRef.current, { y: 14, opacity: 0, duration: 0.45 }, "-=0.2");
      }
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden border-b border-hairline/70 bg-void py-16 text-white md:py-20"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-affinity-glow" />
      <div className="relative z-10 mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col items-start gap-5">
          <div
            ref={badgeRef}
            className="inline-flex items-center gap-2 rounded-[6px] border border-hairline bg-elevated px-3.5 py-1.5 text-xs font-medium text-[#D8D8D8]"
          >
            <BookOpen className="size-3.5 text-lime" />
            <span>Platform Documentation &amp; Engineering Manual</span>
            <span className="text-hairline">/</span>
            <span className="font-mono font-semibold text-lime">v{appVersion} Stable</span>
          </div>

          <h1
            ref={titleRef}
            className="font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl"
          >
            Engineering Guides, OS Runtimes &amp;{" "}
            <span className="italic font-semibold text-lime">API Specs.</span>
          </h1>

          <p ref={descRef} className="max-w-3xl text-base leading-relaxed text-[#C4C4C4] sm:text-lg">
            Developer manual covering Docker Compose setup on macOS, Linux, and Windows, OpenBao secret rotation and
            dynamic SQL leases, iconfigly-cli zero-disk injection, Node.js / Go / Java 21 SDKs, ETag runtime bundles,
            live fleet drift telemetry, and test runners.
          </p>

          <div
            ref={statsRef}
            className="mt-2 flex flex-wrap items-center gap-6 border-t border-hairline pt-5 text-xs font-medium text-[#C4C4C4]"
          >
            <div className="flex items-center gap-2">
              <BookOpen className="size-4 text-lime" />
              <span>8 Active Repos &middot; CLI + 3 SDKs</span>
            </div>
            <div className="flex items-center gap-2">
              <Terminal className="size-4 text-studio-cyan" />
              <span>macOS, Linux &amp; Windows</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="size-4 text-studio-orchid" />
              <span>OpenBao 2.1, ETag 304 &amp; SHA-256 Ledger</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
