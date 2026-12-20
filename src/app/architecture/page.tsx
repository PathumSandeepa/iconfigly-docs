import type { Metadata } from "next";
import { ArrowUpRight, Terminal } from "lucide-react";
import {
  architectureDecisions,
  boundedContexts,
  dddLayers,
  requestLifecycleSteps,
  securityControls,
  verificationGates,
} from "@/content/architecture";
import { site } from "@/content/site";
import { adrCount, contextCount } from "@/content/facts";
import { PageLayout } from "@/components/layout/page-layout";
import { ArchitectureAdrCatalog } from "@/components/sections/architecture-adr-catalog";
import { AppLink } from "@/components/ui/app-link";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: `Architecture & ADRs | ${site.name}`,
  description: `Domain-Driven Design layers, ${contextCount} bounded contexts, the request lifecycle, OpenBao secrets, runtime bundles, and ${adrCount} Architectural Decision Records.`,
};

const SECTION_LINKS = [
  { href: "#ddd-layers", label: "Layers" },
  { href: "#request-flow", label: "Request flow" },
  { href: "#bounded-contexts", label: "Contexts" },
  { href: "#security-model", label: "Security" },
  { href: "#adrs", label: "Decisions" },
  { href: "#verification", label: "Testing" },
] as const;

const HERO_STATS = [
  { value: "4", label: "DDD layers per module" },
  { value: String(boundedContexts.length), label: "Bounded contexts" },
  { value: String(architectureDecisions.length), label: "Documented decisions" },
] as const;

const toneText = {
  signal: "text-lime",
  amber: "text-studio-coral",
  ink: "text-studio-cyan",
  mint: "text-studio-orchid",
} as const;

const toneBg = {
  signal: "bg-lime",
  amber: "bg-studio-coral",
  ink: "bg-studio-cyan",
  mint: "bg-studio-orchid",
} as const;

const CONTAINER = "mx-auto w-full max-w-[84rem] px-6 sm:px-10 lg:px-16";

function SectionIntro({
  eyebrow,
  title,
  body,
  tone = "dark",
}: {
  readonly eyebrow: string;
  readonly title: string;
  readonly body: string;
  readonly tone?: "dark" | "light";
}) {
  return (
    <div className="max-w-3xl">
      <span
        className={cn(
          "font-mono text-sm font-semibold uppercase tracking-[0.18em]",
          tone === "dark" ? "text-lime" : "text-[#505050]",
        )}
      >
        {eyebrow}
      </span>
      <h2
        className={cn(
          "mt-6 font-display text-4xl font-bold leading-[1.06] tracking-[-0.03em] sm:text-6xl",
          tone === "dark" ? "text-white" : "text-void",
        )}
      >
        {title}
      </h2>
      <p
        className={cn(
          "mt-8 text-lg leading-[1.75] sm:text-xl sm:leading-[1.75]",
          tone === "dark" ? "text-[#C4C4C4]" : "text-[#373434]",
        )}
      >
        {body}
      </p>
    </div>
  );
}

export default function ArchitecturePage() {
  return (
    <PageLayout>
      <div className="flex w-full flex-col">
        <section className="relative w-full overflow-hidden bg-void py-28 text-white md:py-40">
          
          <div className={cn(CONTAINER, "relative z-10")}>
            <span className="inline-flex items-center gap-3 rounded-full border border-hairline bg-elevated/80 px-5 py-2 text-sm text-[#D8D8D8]">
              <span className="size-2 rounded-full bg-lime" />
              Engineering blueprint
            </span>
            <h1 className="mt-10 max-w-5xl font-display text-6xl font-bold leading-[0.98] tracking-[-0.035em] text-white sm:text-8xl">
              How iconfigly is <span className="italic font-semibold text-lime">built.</span>
            </h1>
            <p className="mt-10 max-w-3xl text-xl leading-[1.75] text-[#C4C4C4] sm:text-2xl sm:leading-[1.7]">
              A modular Go monolith with Domain-Driven design, PostgreSQL 18 with UUIDv7 keys, OpenBao secrets, ETag
              config bundles and an append-only audit log. Every choice is written down as an ADR.
            </p>

            <dl className="mt-20 grid gap-10 border-t border-hairline pt-14 sm:grid-cols-3">
              {HERO_STATS.map((stat) => (
                <div key={stat.label}>
                  <dt className="font-display text-7xl font-bold leading-none tracking-tight text-lime sm:text-8xl">
                    {stat.value}
                  </dt>
                  <dd className="mt-4 text-lg text-[#C4C4C4]">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <nav
          aria-label="Architecture sections"
          className="sticky top-24 z-40 border-y border-hairline bg-void/95 backdrop-blur-md"
        >
          <div className={cn(CONTAINER, "flex gap-2 overflow-x-auto py-4")}>
            {SECTION_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="shrink-0 rounded-full px-5 py-2.5 text-[15px] font-medium text-[#D8D8D8] transition-colors hover:bg-elevated hover:text-lime"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>

        <section id="ddd-layers" className="w-full scroll-mt-44 bg-charcoal py-28 text-white md:py-40">
          <div className={cn(CONTAINER, "flex flex-col gap-20")}>
            <SectionIntro
              eyebrow="Inward dependency rule"
              title="Four layers inside every module."
              body="Every directory under internal/<module>/ follows Clean Architecture. Transport, SQL and OpenBao code depend on the domain, and the domain never depends on them."
            />
            <ol className="flex flex-col divide-y divide-hairline border-y border-hairline">
              {dddLayers.map((layer) => (
                <li
                  key={layer.step}
                  className="grid gap-6 py-12 md:grid-cols-[8rem_1fr_1.3fr] md:items-start md:gap-12 md:py-14"
                >
                  <span className={cn("font-display text-6xl font-bold leading-none", toneText[layer.tone])}>
                    {layer.step}
                  </span>
                  <div>
                    <h3 className="font-display text-3xl font-bold text-white">{layer.name}</h3>
                    <p className="mt-3 font-mono text-sm text-muted">{layer.files}</p>
                    <span
                      className={cn(
                        "mt-5 inline-flex rounded-full px-4 py-1.5 font-mono text-xs font-semibold text-ink",
                        toneBg[layer.tone],
                      )}
                    >
                      {layer.rule}
                    </span>
                  </div>
                  <p className="text-lg leading-[1.75] text-[#C4C4C4]">{layer.summary}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="request-flow" className="w-full scroll-mt-44 bg-void py-28 text-white md:py-40">
          <div className={cn(CONTAINER, "flex flex-col gap-20")}>
            <SectionIntro
              eyebrow="End-to-end request flow"
              title="From browser click to atomic audit commit."
              body="Same-origin proxy, zero CORS, and context cancellation end to end."
            />
            <ol className="relative flex flex-col gap-6 md:gap-8">
              {requestLifecycleSteps.map((item) => (
                <li
                  key={item.step}
                  className="grid gap-6 rounded-[28px] border border-hairline bg-elevated p-8 md:grid-cols-[6rem_1fr] md:gap-10 md:p-12"
                >
                  <span className="flex size-16 items-center justify-center rounded-[18px] bg-lime font-mono text-xl font-bold text-ink">
                    {item.step}
                  </span>
                  <div>
                    <span className="font-mono text-sm font-semibold text-studio-cyan">{item.actor}</span>
                    <h3 className="mt-3 font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
                      {item.action}
                    </h3>
                    <p className="mt-4 max-w-3xl text-lg leading-[1.75] text-[#C4C4C4]">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="bounded-contexts" className="w-full scroll-mt-44 bg-charcoal py-28 text-white md:py-40">
          <div className={cn(CONTAINER, "flex flex-col gap-20")}>
            <SectionIntro
              eyebrow="Domain-driven design"
              title={`${boundedContexts.length} bounded contexts, kept apart by the compiler.`}
              body="Go's internal/ rule keeps each package private. It covers the Foundation, Change Safety, OpenBao Secrets and Runtime modules."
            />
            <div className="flex flex-col gap-24">
              {Array.from(new Set(boundedContexts.map((c) => c.phase))).map((phase) => {
                const group = boundedContexts.filter((c) => c.phase === phase);
                return (
                  <div key={phase} className="grid gap-10 lg:grid-cols-[14rem_1fr] lg:gap-16">
                    <div className="lg:sticky lg:top-52 lg:self-start">
                      <p className="font-display text-5xl font-bold leading-none text-lime">{phase}</p>
                      <p className="mt-4 text-lg text-[#B0A79E]">
                        {group.length} {group.length === 1 ? "context" : "contexts"}
                      </p>
                    </div>
                    <ul className="flex flex-col divide-y divide-hairline border-y border-hairline">
                      {group.map((ctx) => (
                        <li key={ctx.name} className="grid gap-6 py-12 md:grid-cols-[1fr_1.4fr] md:gap-14">
                          <div>
                            <h3 className="font-display text-3xl font-bold leading-tight text-white">{ctx.name}</h3>
                            <p className="mt-3 break-all font-mono text-sm text-[#B0A79E]">{ctx.pkg}</p>
                            <p className="mt-4 font-mono text-sm font-semibold text-lime">{ctx.category}</p>
                          </div>
                          <div>
                            <p className="text-lg leading-[1.75] text-[#D8D8D8]">{ctx.summary}</p>
                            <p className="mt-5 font-mono text-sm leading-[1.9] text-[#B0A79E]">
                              {ctx.keyArtifacts.join(", ")}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="security-model" className="w-full scroll-mt-44 bg-void py-28 text-white md:py-40">
          <div className={cn(CONTAINER, "flex flex-col gap-20")}>
            <SectionIntro
              eyebrow="Security"
              title="Security built into the design."
              body="Revocable sessions, short-lived OpenBao credentials, redacted secrets, break-glass review and an audit log nobody can edit."
            />
            <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
              {securityControls.map((ctrl) => (
                <article
                  key={ctrl.title}
                  className="flex flex-col gap-6 rounded-[28px] border border-hairline bg-elevated p-10 lg:p-12"
                >
                  <span className={cn("font-mono text-sm font-semibold", toneText[ctrl.tone])}>{ctrl.mechanism}</span>
                  <h3 className="font-display text-2xl font-bold leading-snug text-white sm:text-3xl">{ctrl.title}</h3>
                  <p className="text-base leading-[1.75] text-[#C4C4C4]">{ctrl.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="adrs" className="w-full scroll-mt-44 bg-white py-28 text-void md:py-40">
          <div className={cn(CONTAINER, "flex flex-col gap-20")}>
            <SectionIntro
              tone="light"
              eyebrow="Architecture decision records"
              title={`Choices and tradeoffs, ADR-001 to ADR-${String(architectureDecisions.length).padStart(3, "0")}.`}
              body="Filter by domain or search every decision, including the alternatives that were considered and why they lost."
            />
            <ArchitectureAdrCatalog decisions={architectureDecisions} />
          </div>
        </section>

        <section id="verification" className="w-full scroll-mt-44 bg-charcoal py-28 text-white md:py-40">
          <div className={cn(CONTAINER, "grid gap-16 lg:grid-cols-[1fr_1.2fr] lg:gap-24")}>
            <div className="flex flex-col items-start">
              <span className="inline-flex rounded-full bg-lime px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-ink">
                Verified
              </span>
              <h2 className="mt-8 font-display text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-6xl">
                Tested at every layer.
              </h2>
              <p className="mt-8 text-lg leading-[1.75] text-[#C4C4C4]">
                Table-driven Go unit tests, race-detector sweeps, OpenBao and PostgreSQL container integration tests,
                SDK contract suites and Playwright end-to-end specs cover every bounded context.
              </p>
              <div className="mt-12 flex flex-wrap items-center gap-4">
                <AppLink
                  href="/releases"
                  className="inline-flex h-14 items-center gap-2.5 rounded-[14px] bg-lime px-8 text-base font-semibold text-ink transition-colors hover:bg-lime-hover"
                >
                  <span>Release notes</span>
                  <ArrowUpRight className="size-5" />
                </AppLink>
                <AppLink
                  href="/docs"
                  className="inline-flex h-14 items-center rounded-[14px] bg-stone px-8 text-base font-medium text-ink transition-colors hover:bg-stone-hover"
                >
                  Platform guides
                </AppLink>
              </div>
            </div>

            <div className="flex flex-col gap-5">
              {verificationGates.map((gate) => (
                <div key={gate.label} className="rounded-[24px] border border-hairline bg-elevated p-8 lg:p-10">
                  <div className="flex items-center gap-3">
                    <span className={cn("size-2.5 rounded-full", toneBg[gate.tone])} />
                    <span className="text-lg font-semibold text-white">{gate.label}</span>
                  </div>
                  <code className="mt-5 flex items-center gap-3 overflow-x-auto rounded-[14px] border border-hairline bg-void px-5 py-4 font-mono text-sm text-lime">
                    <Terminal className="size-4 shrink-0 text-muted" />
                    <span className="whitespace-nowrap">{gate.command}</span>
                  </code>
                  <p className="mt-5 text-base leading-[1.7] text-[#C4C4C4]">{gate.scope}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
