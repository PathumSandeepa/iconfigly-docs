import type { ReactNode } from "react";
import { CheckCircle2, ChevronDown } from "lucide-react";
import type { ReleaseVersion } from "@/domain/release";
import { adrRangeLabel } from "@/content/facts";
import { cn } from "@/lib/utils";

interface ReleaseSectionProps {
  readonly release: ReleaseVersion;
  readonly tone: "void" | "charcoal";
  readonly featured?: boolean;
}

const CONTAINER = "mx-auto w-full max-w-[84rem] px-6 sm:px-10 lg:px-16";

function Disclosure({
  title,
  count,
  defaultOpen,
  children,
}: {
  readonly title: string;
  readonly count: string;
  readonly defaultOpen?: boolean;
  readonly children: ReactNode;
}) {
  return (
    <details open={defaultOpen} className="group border-t border-hairline">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-8 [&::-webkit-details-marker]:hidden">
        <span className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-5">
          <span className="font-display text-2xl font-bold text-white sm:text-3xl">{title}</span>
          <span className="font-mono text-sm text-muted">{count}</span>
        </span>
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-hairline bg-elevated text-[#D8D8D8] transition-colors group-hover:border-muted group-hover:text-white">
          <ChevronDown className="size-5 transition-transform duration-200 group-open:rotate-180" />
        </span>
      </summary>
      <div className="pb-14 pt-2">{children}</div>
    </details>
  );
}

export function ReleaseSection({ release, tone, featured }: ReleaseSectionProps) {
  const id = `v${release.version}`;
  const phase = release.phase;
  const adrRange = adrRangeLabel(release);

  return (
    <section
      id={id}
      className={cn(
        "w-full scroll-mt-44 border-t border-hairline/70 py-28 text-white md:py-40",
        tone === "void" ? "bg-void" : "bg-charcoal",
      )}
    >
      <div className={CONTAINER}>
        <header className="flex flex-col gap-8">
          <div className="flex flex-wrap items-center gap-4">
            <span className="rounded-full bg-lime px-4 py-1.5 font-mono text-sm font-bold text-ink">
              v{release.version}
            </span>
            <span className="text-base font-semibold text-lime">{release.label}</span>
            <span className="font-mono text-sm text-muted">Released {release.releaseDate}</span>
            {featured && (
              <span className="rounded-full border border-lime/40 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-lime">
                Latest
              </span>
            )}
          </div>
          <h2 className="max-w-4xl font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-6xl">
            {release.title}
          </h2>
          <p className="max-w-3xl text-xl leading-[1.75] text-[#C4C4C4]">{release.summary}</p>
        </header>

        {release.metrics && (
          <dl className="mt-20 grid gap-x-12 gap-y-12 border-y border-hairline py-14 sm:grid-cols-2 lg:grid-cols-4">
            {release.metrics.map((metric) => (
              <div key={metric.label} className="min-w-0">
                <dt className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-lime sm:text-5xl">{metric.value}</dt>
                <dd className="mt-4 text-lg leading-snug text-[#C4C4C4]">{metric.label}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-20">
          <h3 className="font-mono text-sm font-semibold uppercase tracking-[0.18em] text-lime">
            Phase {phase} highlights
          </h3>
          <ul className="mt-10 grid gap-x-16 gap-y-7 lg:grid-cols-2">
            {release.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-4 text-lg leading-[1.65] text-[#ECECEC]">
                <CheckCircle2 className="mt-1 size-5 shrink-0 text-lime" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-24 flex flex-col">
          <Disclosure title="Deliverables" count={`${release.subPhases.length} sub-phases`} defaultOpen={featured}>
            <ol className="flex flex-col divide-y divide-hairline">
              {release.subPhases.map((sub) => (
                <li key={sub.id} className="grid gap-5 py-10 first:pt-2 md:grid-cols-[19rem_1fr] md:gap-14">
                  <div className="flex min-w-0 flex-col items-start gap-3">
                    <span className="font-mono text-base font-semibold text-lime">{sub.code}</span>
                    <span className="max-w-full break-words font-mono text-sm leading-relaxed text-muted">{sub.scope}</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold leading-snug text-white">{sub.title}</h4>
                    <p className="mt-3 text-lg leading-[1.75] text-[#C4C4C4]">{sub.deliverable}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Disclosure>

          {release.adrs && (
            <Disclosure title="Architecture decisions" count={adrRange ?? `${release.adrs.length} ADRs`}>
              <ol className="flex flex-col divide-y divide-hairline">
                {release.adrs.map((adr) => (
                  <li key={adr.id} className="grid gap-5 py-10 first:pt-2 md:grid-cols-[14rem_1fr] md:gap-14">
                    <div className="flex flex-col items-start gap-3">
                      <span className="font-mono text-base font-bold text-lime">{adr.id}</span>
                      <span className="text-sm text-muted">{adr.area}</span>
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold leading-snug text-white">{adr.decision}</h4>
                      <p className="mt-3 text-lg leading-[1.75] text-[#C4C4C4]">{adr.rationale}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Disclosure>
          )}

          {release.repositories && (
            <Disclosure title="Repositories" count={`${release.repositories.length} in scope`}>
              <ul className="flex flex-col divide-y divide-hairline">
                {release.repositories.map((item) => (
                  <li key={item.repo} className="grid gap-4 py-8 first:pt-2 md:grid-cols-[14rem_1fr] md:gap-14">
                    <div className="flex flex-col items-start gap-3">
                      <span className="break-all font-mono text-base font-bold text-white">{item.repo}</span>
                      <span className="rounded-full bg-lime/15 px-3 py-0.5 font-mono text-xs font-semibold text-lime">
                        {item.status}
                      </span>
                    </div>
                    <p className="text-lg leading-[1.75] text-[#C4C4C4]">{item.role}</p>
                  </li>
                ))}
              </ul>
            </Disclosure>
          )}

          {release.endpointGroups && (
            <Disclosure
              title="REST API surface"
              count={`${release.endpointGroups.reduce((n, g) => n + g.endpoints.length, 0)} endpoints`}
            >
              <div className="flex flex-col gap-14">
                {release.endpointGroups.map((group) => (
                  <div key={group.group} className="flex flex-col gap-5">
                    <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
                      <h4 className="text-xl font-semibold text-white">{group.group}</h4>
                      <span className="break-all font-mono text-sm text-muted">{group.basePath}</span>
                    </div>
                    <ul className="flex flex-col divide-y divide-hairline rounded-[20px] border border-hairline bg-elevated">
                      {group.endpoints.map((ep) => (
                        <li key={ep} className="break-all px-7 py-4 font-mono text-[15px] leading-relaxed text-[#ECECEC]">
                          {ep}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Disclosure>
          )}
          <div className="border-t border-hairline" />
        </div>
      </div>
    </section>
  );
}
