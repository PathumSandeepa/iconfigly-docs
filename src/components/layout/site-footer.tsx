import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { GithubIcon } from "@/components/icons/github-icon";
import { LogoMark } from "@/components/brand/logo";
import { AppLink } from "@/components/ui/app-link";

const PLATFORM_LINKS = [
  { href: "/", label: "Product overview" },
  { href: "/architecture", label: "Architecture" },
  { href: "/docs", label: "Documentation" },
  { href: "/releases", label: "Release notes" },
  { href: "/roadmap", label: "Roadmap" },
] as const;

const BUILD_LINKS = [
  { href: site.links.cli, label: "iconfigly-cli" },
  { href: site.links.sdkJs, label: "Node.js SDK" },
  { href: site.links.sdkGo, label: "Go SDK" },
  { href: site.links.sdkJava, label: "Java SDK" },
] as const;

const CODE_LINKS = [
  { href: site.links.api, label: "API" },
  { href: site.links.web, label: "Web console" },
  { href: site.links.infra, label: "Infrastructure" },
  { href: site.links.docs, label: "This site" },
] as const;

const LINK_CLASS =
  "inline-flex items-center gap-1.5 text-base font-medium text-ink underline-offset-4 decoration-2 hover:underline";

function FooterColumn({ title, children }: { readonly title: string; readonly children: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-4">
      <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ink/60">{title}</span>
      <div className="flex flex-col items-start gap-3">{children}</div>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-auto w-full overflow-hidden bg-lime text-ink">
      <div className="mx-auto w-full max-w-[96rem] px-6 pb-10 pt-16 sm:px-10 lg:px-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:gap-10">
          <div className="flex flex-col items-start gap-6">
            <span className="flex size-14 items-center justify-center rounded-[16px] bg-void">
              <LogoMark className="size-10" />
            </span>
            <p className="max-w-xs font-display text-3xl font-bold leading-[1.1] tracking-[-0.02em]">
              Take control of your config.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <AppLink
                href={site.links.console}
                className="inline-flex h-12 items-center gap-2 rounded-[12px] bg-void px-6 text-sm font-semibold text-white transition-colors hover:bg-charcoal"
              >
                <span>Launch console</span>
                <ArrowUpRight className="size-4" />
              </AppLink>
              <AppLink
                href={site.links.docs}
                aria-label="GitHub repository"
                className="inline-flex h-12 w-12 items-center justify-center rounded-[12px] border-2 border-ink transition-colors hover:bg-ink hover:text-lime"
              >
                <GithubIcon className="size-4" />
              </AppLink>
            </div>
          </div>

          <FooterColumn title="Explore">
            {PLATFORM_LINKS.map((l) => (
              <AppLink key={l.href} href={l.href} className={LINK_CLASS}>
                {l.label}
              </AppLink>
            ))}
          </FooterColumn>
          <FooterColumn title="Build with it">
            {BUILD_LINKS.map((l) => (
              <AppLink key={l.label} href={l.href} className={LINK_CLASS}>
                <span>{l.label}</span>
                <ArrowUpRight className="size-4" />
              </AppLink>
            ))}
          </FooterColumn>
          <FooterColumn title="Source code">
            {CODE_LINKS.map((l) => (
              <AppLink key={l.label} href={l.href} className={LINK_CLASS}>
                <span>{l.label}</span>
                <ArrowUpRight className="size-4" />
              </AppLink>
            ))}
          </FooterColumn>
        </div>

        <div
          aria-hidden
          className="mt-14 select-none whitespace-nowrap border-t-2 border-ink/20 pt-8 text-center font-display text-[min(15vw,11rem)] font-bold leading-[0.9] tracking-[-0.04em]"
        >
          iconfigly
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 text-sm text-ink/70">
          <span>
            © {new Date().getFullYear()} {site.name}. MIT licensed. Built by {site.author.name}.
          </span>
          <span className="font-mono text-xs">Go, PostgreSQL, OpenBao and Next.js</span>
        </div>
      </div>
    </footer>
  );
}
