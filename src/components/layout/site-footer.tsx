import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { GithubIcon } from "@/components/icons/github-icon";
import { AppLink } from "@/components/ui/app-link";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-muted/40 bg-void text-white">
      <div className="mx-auto w-full max-w-[90rem] px-6 pb-12 pt-16 sm:px-10 lg:px-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-3">
            <span className="text-base font-semibold text-white">Platform</span>
            <AppLink href="/" className="text-sm text-[#D8D8D8] transition-colors hover:text-lime">
              Product Overview
            </AppLink>
            <AppLink href="/architecture" className="text-sm text-[#D8D8D8] transition-colors hover:text-lime">
              Architecture &amp; 39 ADRs
            </AppLink>
            <AppLink href="/docs" className="text-sm text-[#D8D8D8] transition-colors hover:text-lime">
              Platform Documentation
            </AppLink>
            <AppLink href="/releases" className="text-sm text-[#D8D8D8] transition-colors hover:text-lime">
              Release Notes (v1 to v4)
            </AppLink>
            <AppLink href="/roadmap" className="text-sm text-[#D8D8D8] transition-colors hover:text-lime">
              9-Phase Roadmap
            </AppLink>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-base font-semibold text-white">Runtime &amp; SDKs</span>
            <AppLink
              href={site.links.cli}
              className="inline-flex items-center gap-1 text-sm text-[#D8D8D8] transition-colors hover:text-lime"
            >
              <span>iconfigly-cli (Go CLI)</span>
              <ArrowUpRight className="size-3.5 text-muted" />
            </AppLink>
            <AppLink
              href={site.links.sdkJs}
              className="inline-flex items-center gap-1 text-sm text-[#D8D8D8] transition-colors hover:text-lime"
            >
              <span>@iconfigly/sdk (Node.js / TS)</span>
              <ArrowUpRight className="size-3.5 text-muted" />
            </AppLink>
            <AppLink
              href={site.links.sdkGo}
              className="inline-flex items-center gap-1 text-sm text-[#D8D8D8] transition-colors hover:text-lime"
            >
              <span>iconfigly-sdk-go (Go 1.27)</span>
              <ArrowUpRight className="size-3.5 text-muted" />
            </AppLink>
            <AppLink
              href={site.links.sdkJava}
              className="inline-flex items-center gap-1 text-sm text-[#D8D8D8] transition-colors hover:text-lime"
            >
              <span>iconfigly-sdk-ja (Java 21 / Spring)</span>
              <ArrowUpRight className="size-3.5 text-muted" />
            </AppLink>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-base font-semibold text-white">Core Repositories</span>
            <AppLink
              href={site.links.api}
              className="inline-flex items-center gap-1 text-sm text-[#D8D8D8] transition-colors hover:text-lime"
            >
              <span>iconfigly-api (Go Monolith)</span>
              <ArrowUpRight className="size-3.5 text-muted" />
            </AppLink>
            <AppLink
              href={site.links.web}
              className="inline-flex items-center gap-1 text-sm text-[#D8D8D8] transition-colors hover:text-lime"
            >
              <span>iconfigly-web (Next.js Console)</span>
              <ArrowUpRight className="size-3.5 text-muted" />
            </AppLink>
            <AppLink
              href={site.links.infra}
              className="inline-flex items-center gap-1 text-sm text-[#D8D8D8] transition-colors hover:text-lime"
            >
              <span>iconfigly-infra (Docker Stack)</span>
              <ArrowUpRight className="size-3.5 text-muted" />
            </AppLink>
            <AppLink
              href={site.links.docs}
              className="inline-flex items-center gap-1 text-sm text-[#D8D8D8] transition-colors hover:text-lime"
            >
              <span>iconfigly-docs (Blueprints)</span>
              <ArrowUpRight className="size-3.5 text-muted" />
            </AppLink>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-base font-semibold text-white">Get Started</span>
            <p className="text-sm leading-relaxed text-[#C4C4C4]">
              100% self-hosted on Docker Compose. Zero cloud cost, zero SaaS lock-in, and complete audit control.
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-2.5">
              <AppLink
                href={site.links.console}
                className="inline-flex h-10 items-center gap-1.5 rounded-[12px] bg-lime px-4 text-xs font-semibold text-ink transition-colors hover:bg-lime-hover"
              >
                <span>Launch Console</span>
                <ArrowUpRight className="size-3.5" />
              </AppLink>
              <AppLink
                href={site.links.docs}
                className="inline-flex h-10 items-center gap-1.5 rounded-[12px] border border-hairline bg-elevated px-3.5 text-xs font-medium text-white transition-colors hover:border-muted"
              >
                <GithubIcon className="size-3.5" />
                <span>GitHub</span>
              </AppLink>
            </div>
          </div>
        </div>

        {/* Signature Affinity-style oversized architectural vector-node wordmark */}
        <div className="relative my-14 overflow-hidden border-y border-muted/30 py-8 sm:my-16 sm:py-10">
          <div className="relative flex items-center justify-between">
            <span
              aria-hidden
              className="select-none font-display text-[clamp(3.75rem,14vw,11.5rem)] font-bold leading-[0.88] tracking-[-0.045em] text-[#8E8A85]/65"
            >
              iconfigly
            </span>

            {/* Architectural node & multiplayer cursor pill inspired by Affinity's footer wordmark */}
            <div className="pointer-events-none absolute right-[8%] top-[18%] hidden items-center gap-2 sm:flex">
              <span className="size-3 rounded-full border-2 border-lime bg-void shadow-[0_0_0_4px_rgba(167,241,117,0.18)]" />
              <span className="h-px w-10 bg-lime/70" />
              <span className="rounded-[6px] bg-lime px-2.5 py-1 font-mono text-[11px] font-semibold text-ink shadow-md">
                v4.0 GA &middot; Fleet Synced
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-muted">
          <div className="flex flex-wrap items-center gap-4">
            <span>© {new Date().getFullYear()} {site.name}. MIT Licensed Open-Source Platform.</span>
            <span className="hidden text-hairline sm:inline">|</span>
            <span>Built by {site.author.name}</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-[#C4C4C4]">
            <span>Go 1.27</span>
            <span className="text-hairline">&middot;</span>
            <span>PostgreSQL 18</span>
            <span className="text-hairline">&middot;</span>
            <span>OpenBao 2.1</span>
            <span className="text-hairline">&middot;</span>
            <span>Next.js 16</span>
            <span className="text-hairline">&middot;</span>
            <span>CLI &amp; Polyglot SDKs</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
