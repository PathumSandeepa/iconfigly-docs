"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ensureGsapRegistered, gsap, REDUCED_MOTION_QUERY, useGSAP } from "@/lib/gsap";
import { consoleLink, primaryNavigation } from "@/content/navigation";
import { site } from "@/content/site";
import { useAppVersion } from "@/components/providers/version-provider";
import { GithubIcon } from "@/components/icons/github-icon";
import { Logo } from "@/components/brand/logo";
import { AppLink } from "@/components/ui/app-link";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const appVersion = useAppVersion();

  useGSAP(() => {
    ensureGsapRegistered();
    if (!progressRef.current) return;

    const mm = gsap.matchMedia();
    mm.add(REDUCED_MOTION_QUERY, () => {
      gsap.set(progressRef.current, { scaleX: 0 });
    });
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.25,
          },
        },
      );
    });

    return () => mm.revert();
  });

  return (
    <header className="sticky top-0 z-50 w-full border-b border-hairline/70 bg-void/90 backdrop-blur-md">
      <div
        ref={progressRef}
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-lime will-change-transform"
      />
      <div className="mx-auto flex h-24 w-full max-w-[96rem] items-center justify-between px-6 sm:px-10 lg:px-16">
        <div className="flex items-center gap-4">
          <AppLink href="/" aria-label={`${site.name} home`}>
            <Logo name={site.name} />
          </AppLink>
          <span className="hidden items-center gap-1.5 rounded-full border border-hairline bg-elevated px-3 py-1.5 font-mono text-xs font-medium text-lime xl:inline-flex">
            <span className="size-1.5 rounded-full bg-lime" />
            v{appVersion} GA
          </span>
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-8 whitespace-nowrap lg:flex xl:gap-10">
          {primaryNavigation.map((item) => (
            <AppLink
              key={item.href}
              href={item.href}
              className="relative py-2 text-[15px] font-normal text-[#ECECEC] transition-colors hover:font-medium hover:text-white after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-white after:transition-transform hover:after:scale-x-100"
            >
              {item.label}
            </AppLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <AppLink
            href={site.links.docs}
            aria-label="GitHub Repository"
            className="hidden h-11 w-11 items-center justify-center rounded-[12px] border border-hairline bg-elevated text-[#ECECEC] transition-colors hover:border-muted hover:text-white sm:inline-flex"
          >
            <GithubIcon className="size-4" />
          </AppLink>
          <AppLink
            href={consoleLink.href}
            className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-[12px] bg-lime px-6 text-[15px] font-medium text-ink transition-colors duration-200 hover:bg-lime-hover active:bg-lime-active focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-void"
          >
            <span>{consoleLink.label}</span>
            <ArrowUpRight aria-hidden className="size-4" strokeWidth={2.2} />
          </AppLink>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] border border-hairline bg-elevated text-[#ECECEC] hover:bg-hairline hover:text-white lg:hidden"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-hairline bg-void px-6 py-5 lg:hidden">
          <nav className="flex flex-col gap-3">
            {primaryNavigation.map((item) => (
              <AppLink
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-[10px] px-3 py-2 text-base font-medium text-[#ECECEC] transition-colors hover:bg-elevated hover:text-lime"
              >
                {item.label}
              </AppLink>
            ))}
            <div className="mt-2 border-t border-hairline pt-3">
              <AppLink
                href={site.links.docs}
                className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-[#C4C4C4] hover:text-white"
              >
                <GithubIcon className="size-4" />
                GitHub Repository
              </AppLink>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
