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
        tl.from(badgeRef.current, { y: -15, opacity: 0, duration: 0.6 });
      }

      if (titleRef.current) {
        tl.from(titleRef.current, { y: 25, opacity: 0, duration: 0.75 }, "-=0.3");
      }

      if (descRef.current) {
        tl.from(descRef.current, { y: 20, opacity: 0, duration: 0.6 }, "-=0.3");
      }

      if (statsRef.current) {
        tl.from(statsRef.current, { y: 15, opacity: 0, duration: 0.5 }, "-=0.2");
      }
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden border-b border-zinc-200/80 bg-linear-to-b from-zinc-50 via-white to-zinc-50/50 py-16"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start gap-4">
          <div
            ref={badgeRef}
            className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-3.5 py-1 text-xs font-semibold text-brand"
          >
            <BookOpen className="size-3.5 text-brand" />
            <span>Platform Documentation &amp; Engineering Manual</span>
            <span className="text-zinc-300">/</span>
            <span className="font-mono text-zinc-600">v{appVersion} Stable</span>
          </div>

          <h1
            ref={titleRef}
            className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl"
          >
            Engineering Guides, OS Runtimes &amp; API Specs
          </h1>

          <p
            ref={descRef}
            className="max-w-3xl text-sm leading-relaxed text-zinc-600 sm:text-base"
          >
            Developer manual covering Docker Compose setup on macOS, Linux, and Windows, OpenBao secret rotation and
            dynamic SQL leases, test runners, SHA-256 audit chains, and Go 1.27 / Next.js 16 function specs.
          </p>

          <div
            ref={statsRef}
            className="mt-2 flex flex-wrap items-center gap-6 border-t border-zinc-200/80 pt-4 text-xs font-medium text-zinc-600"
          >
            <div className="flex items-center gap-2">
              <BookOpen className="size-4 text-brand" />
              <span>20+ Internal Go Packages</span>
            </div>
            <div className="flex items-center gap-2">
              <Terminal className="size-4 text-brand" />
              <span>macOS, Linux &amp; Windows</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="size-4 text-brand" />
              <span>OpenBao 2.1, Argon2id &amp; SHA-256 Ledger</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
