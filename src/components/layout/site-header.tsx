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
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200/80 bg-white/95 backdrop-blur-md">
      <div
        ref={progressRef}
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-hero-gradient will-change-transform"
      />
      <div className="flex h-16 w-full items-center justify-between px-6 sm:px-10 lg:px-14 xl:px-20">
        <div className="flex items-center gap-4">
          <AppLink href="/" aria-label={`${site.name} home`}>
            <Logo name={site.name} />
          </AppLink>
          <span className="hidden items-center gap-1.5 rounded-full border border-signal/25 bg-signal/8 px-2.5 py-0.5 text-[11px] font-semibold text-signal sm:inline-flex">
            <span className="size-1.5 rounded-full bg-mint" />
            v{appVersion} GA
          </span>
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {primaryNavigation.map((item) => (
            <AppLink
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-zinc-600 transition-colors hover:text-ink"
            >
              {item.label}
            </AppLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <AppLink
            href={site.links.docs}
            aria-label="GitHub Repository"
            className="hidden rounded-full border border-zinc-200 p-2 text-zinc-700 transition-colors hover:border-ink hover:text-ink sm:inline-flex"
          >
            <GithubIcon className="size-4" />
          </AppLink>
          <AppLink
            href={consoleLink.href}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-ink px-5 text-xs font-semibold text-white shadow-xs transition-all duration-200 hover:bg-signal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2"
          >
            <span>{consoleLink.label}</span>
            <ArrowUpRight aria-hidden className="size-3.5" strokeWidth={2.5} />
          </AppLink>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            className="inline-flex items-center justify-center rounded-lg p-2 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 md:hidden"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-b border-zinc-200 bg-white px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {primaryNavigation.map((item) => (
              <AppLink
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1 text-sm font-medium text-zinc-700 hover:text-signal"
              >
                {item.label}
              </AppLink>
            ))}
            <div className="pt-2">
              <AppLink
                href={site.links.docs}
                className="flex items-center gap-2 py-1 text-sm font-medium text-zinc-600"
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
