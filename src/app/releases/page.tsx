import type { Metadata } from "next";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { v1ReleaseNotes, v2ReleaseNotes, v3ReleaseNotes, v4ReleaseNotes } from "@/content/release-notes";
import { site } from "@/content/site";
import type { ReleaseVersion } from "@/domain/release";
import { PageLayout } from "@/components/layout/page-layout";
import { AppLink } from "@/components/ui/app-link";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: `Release Notes | ${site.name}`,
  description:
    "Official changelogs for v4.0.0 Developer CLI, Polyglot SDKs & Live Fleet Drift, v3.0.0 OpenBao Secret Engine and Break-Glass, v2.0.0 Change-Safety Core, and v1.0.0 Foundation.",
};

function ReleaseDetailsBlock({
  release,
  deliverablesHeading,
  adrsHeading,
  adrsSublabel,
  reposHeading,
  endpointsHeading,
}: {
  readonly release: ReleaseVersion;
  readonly deliverablesHeading: string;
  readonly adrsHeading?: string;
  readonly adrsSublabel?: string;
  readonly reposHeading?: string;
  readonly endpointsHeading?: string;
}) {
  return (
    <>
      {release.metrics && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {release.metrics.map((metric) => (
            <div key={metric.label} className="rounded-[16px] border border-hairline bg-elevated p-5">
              <span className="block font-display text-3xl font-bold text-lime">{metric.value}</span>
              <span className="mt-1 block text-xs font-medium text-[#C4C4C4]">{metric.label}</span>
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-col gap-4">
        <h3 className="font-display text-xl font-bold text-white sm:text-2xl">{deliverablesHeading}</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          {release.subPhases.map((sub) => (
            <div key={sub.id} className="flex flex-col gap-3 rounded-[16px] border border-hairline bg-elevated p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-lime">{sub.code}</span>
                <span className="rounded-[6px] border border-hairline bg-void px-2 py-0.5 font-mono text-[11px] text-[#C4C4C4]">
                  {sub.scope}
                </span>
              </div>
              <Separator className="bg-hairline" />
              <div className="flex flex-col gap-1.5">
                <h4 className="text-sm font-semibold text-white">{sub.title}</h4>
                <p className="text-xs leading-relaxed text-[#C4C4C4]">{sub.deliverable}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {release.adrs && adrsHeading && (
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-xl font-bold text-white sm:text-2xl">{adrsHeading}</h3>
            {adrsSublabel && <span className="font-mono text-xs text-muted">{adrsSublabel}</span>}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {release.adrs.map((adr) => (
              <div
                key={adr.id}
                className="flex flex-col gap-2 rounded-[16px] border border-hairline bg-elevated p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-bold text-lime">{adr.id}</span>
                  <span className="rounded-[6px] border border-hairline bg-void px-2.5 py-0.5 text-[11px] font-medium text-[#D8D8D8]">
                    {adr.area}
                  </span>
                </div>
                <h4 className="text-sm font-semibold text-white">{adr.decision}</h4>
                <p className="text-xs leading-relaxed text-[#C4C4C4]">{adr.rationale}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {release.repositories && release.endpointGroups && reposHeading && endpointsHeading && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <h3 className="font-display text-xl font-bold text-white">{reposHeading}</h3>
            <div className="flex flex-col gap-3">
              {release.repositories.map((item) => (
                <div key={item.repo} className="rounded-[16px] border border-hairline bg-elevated p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-white">{item.repo}</span>
                    <Badge variant="signal" className="text-[11px]">
                      {item.status}
                    </Badge>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#C4C4C4]">{item.role}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-7">
            <h3 className="font-display text-xl font-bold text-white">{endpointsHeading}</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {release.endpointGroups.map((group) => (
                <div key={group.group} className="rounded-[16px] border border-hairline bg-elevated p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-xs font-semibold text-white">{group.group}</h4>
                    <span className="rounded-[6px] bg-lime/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-lime">
                      {group.endpoints.length} routes
                    </span>
                  </div>
                  <p className="mt-1 truncate font-mono text-[10px] text-muted">{group.basePath}</p>
                  <ul className="mt-2.5 flex flex-col gap-1">
                    {group.endpoints.map((ep) => (
                      <li key={ep} className="font-mono text-[11px] text-[#ECECEC]">
                        {ep}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function ReleasesPage() {
  return (
    <PageLayout>
      <div className="relative overflow-hidden border-b border-hairline/70 bg-void py-16 text-white md:py-20">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-affinity-glow" />
        <div className="relative z-10 mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col gap-4">
            <div className="inline-flex w-fit items-center gap-2 rounded-[6px] border border-hairline bg-elevated px-3 py-1 font-mono text-xs font-semibold text-lime">
              <span>Release Governance</span>
              <span className="text-hairline">/</span>
              <span className="text-[#C4C4C4]">Milestone Changelogs</span>
            </div>
            <h1 className="font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl">
              Version Milestones &amp;{" "}
              <span className="italic font-semibold text-lime">Release Notes.</span>
            </h1>
            <p className="max-w-3xl text-base leading-relaxed text-[#C4C4C4] sm:text-lg">
              Verified releases, sub-phase deliverables, architectural decisions, and REST API additions across all 8
              active iconfigly repositories.
            </p>
          </div>
        </div>
      </div>

      <div className="w-full bg-charcoal text-white">
        <div className="mx-auto max-w-[90rem] px-6 py-16 sm:px-10 lg:px-14">
          <div className="flex flex-col gap-20">
            {/* Phase 4 (v4.0.0) Highlight Card */}
            <section className="flex flex-col gap-8">
              <div className="rounded-[20px] border border-lime/40 bg-void p-8 text-white md:p-10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex size-2.5 rounded-full bg-lime" />
                    <Badge variant="lime" className="font-mono text-xs font-bold">
                      v{v4ReleaseNotes.version}
                    </Badge>
                    <span className="text-sm font-semibold text-lime">{v4ReleaseNotes.label}</span>
                  </div>
                  <span className="font-mono text-xs text-muted">Released: {v4ReleaseNotes.releaseDate}</span>
                </div>

                <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-white md:text-4xl">
                  {v4ReleaseNotes.title}
                </h2>
                <p className="mt-3 max-w-4xl text-sm leading-relaxed text-[#C4C4C4] sm:text-base">
                  {v4ReleaseNotes.summary}
                </p>

                <div className="mt-8">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-lime">
                    Key Phase 4 Capabilities
                  </h3>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {v4ReleaseNotes.highlights.map((highlight) => (
                      <div
                        key={highlight}
                        className="flex items-start gap-2.5 rounded-[14px] border border-hairline bg-elevated p-4 text-xs text-[#ECECEC]"
                      >
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-lime" />
                        <span className="leading-snug">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <ReleaseDetailsBlock
                release={v4ReleaseNotes}
                deliverablesHeading="Phase 4 Sub-Phase Deliverables (4.0 to 4.9)"
                adrsHeading="Phase 4 Architectural Decision Records (ADR-031 to ADR-039)"
                adrsSublabel="Phase 4 Engineering Blueprint"
                reposHeading="Active Repositories in Phase 4"
                endpointsHeading="Phase 4 REST API Surface (5 Endpoints)"
              />
            </section>

            {/* Phase 3 (v3.0.0) */}
            <section className="flex flex-col gap-8 border-t border-hairline pt-16">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Badge variant="lime" className="font-mono text-sm font-bold">
                    v{v3ReleaseNotes.version}
                  </Badge>
                  <Badge variant="signal">{v3ReleaseNotes.label}</Badge>
                </div>
                <span className="font-mono text-xs text-muted">Released: {v3ReleaseNotes.releaseDate}</span>
              </div>

              <div>
                <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">{v3ReleaseNotes.title}</h2>
                <p className="mt-2.5 max-w-4xl text-sm leading-relaxed text-[#C4C4C4]">{v3ReleaseNotes.summary}</p>
              </div>

              <ReleaseDetailsBlock
                release={v3ReleaseNotes}
                deliverablesHeading="Phase 3 Sub-Phase Deliverables (3.0 to 3.9)"
                adrsHeading="Phase 3 Architectural Decision Records (ADR-023 to ADR-030)"
                adrsSublabel="Phase 3 Engineering Blueprint"
                reposHeading="Active Repositories in Phase 3"
                endpointsHeading="Phase 3 REST API Surface (7 Endpoints)"
              />
            </section>

            {/* Phase 2 (v2.0.0) */}
            <section className="flex flex-col gap-8 border-t border-hairline pt-16">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Badge variant="lime" className="font-mono text-sm font-bold">
                    v{v2ReleaseNotes.version}
                  </Badge>
                  <Badge variant="signal">{v2ReleaseNotes.label}</Badge>
                </div>
                <span className="font-mono text-xs text-muted">Released: {v2ReleaseNotes.releaseDate}</span>
              </div>

              <div>
                <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">{v2ReleaseNotes.title}</h2>
                <p className="mt-2.5 max-w-4xl text-sm leading-relaxed text-[#C4C4C4]">{v2ReleaseNotes.summary}</p>
              </div>

              <ReleaseDetailsBlock
                release={v2ReleaseNotes}
                deliverablesHeading="Phase 2 Sub-Phase Deliverables (2.0 to 2.10)"
                adrsHeading="Phase 2 Architectural Decision Records (ADR-013 to ADR-022)"
                adrsSublabel="Phase 2 Engineering Blueprint"
                reposHeading="Active Repositories in Phase 2"
                endpointsHeading="Phase 2 REST API Surface (24 Endpoints)"
              />
            </section>

            {/* Phase 1 (v1.0.0) */}
            <section className="flex flex-col gap-8 border-t border-hairline pt-16">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Badge variant="lime" className="font-mono text-sm font-bold">
                    v{v1ReleaseNotes.version}
                  </Badge>
                  <Badge variant="signal">{v1ReleaseNotes.label}</Badge>
                </div>
                <span className="font-mono text-xs text-muted">Released: {v1ReleaseNotes.releaseDate}</span>
              </div>

              <div>
                <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">{v1ReleaseNotes.title}</h2>
                <p className="mt-2.5 max-w-4xl text-sm leading-relaxed text-[#C4C4C4]">{v1ReleaseNotes.summary}</p>
              </div>

              <ReleaseDetailsBlock
                release={v1ReleaseNotes}
                deliverablesHeading="Phase 1 Sub-Phase Deliverables (1.0 to 1.10)"
              />
            </section>

            {/* Up Next CTA on Pure Black */}
            <section className="rounded-[20px] border border-lime/35 bg-void p-8 text-white md:p-10">
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-lime">Up Next</span>
                  <h3 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                    Explore the 9-Phase Product Roadmap
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#C4C4C4]">
                    Phases 1 through 4 are shipped. Next up: Phase 5 Kubernetes Operator and Helm charts, followed by
                    Phase 6 Enterprise Identity (OIDC/SAML SSO) and GitOps integration.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <AppLink
                    href="/roadmap"
                    className="inline-flex h-12 items-center gap-2 rounded-[12px] bg-lime px-6 text-sm font-medium text-ink transition-colors hover:bg-lime-hover"
                  >
                    <span>View Full Roadmap</span>
                    <ArrowUpRight className="size-4" />
                  </AppLink>
                  <AppLink
                    href="/docs"
                    className="inline-flex h-12 items-center gap-2 rounded-[12px] bg-stone px-6 text-sm font-medium text-ink transition-colors hover:bg-stone-hover"
                  >
                    <span>Platform Guides</span>
                  </AppLink>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
