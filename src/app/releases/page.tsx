import type { Metadata } from "next";
import { v1ReleaseNotes, v2ReleaseNotes, v3ReleaseNotes, v4ReleaseNotes } from "@/content/release-notes";
import { site } from "@/content/site";
import type { ReleaseVersion } from "@/domain/release";
import { ArrowBadge } from "@/components/brand/arrow-badge";
import { PageLayout } from "@/components/layout/page-layout";
import { AppLink } from "@/components/ui/app-link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: `Release Notes | ${site.name}`,
  description:
    "Official changelogs for v3.0.0 OpenBao Secret Engine and Break-Glass, v2.0.0 Change-Safety Core, and v1.0.0 Foundation.",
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
            <div key={metric.label} className="rounded-2xl border border-zinc-200 bg-zinc-50/60 p-5 shadow-2xs">
              <span className="block text-3xl font-extrabold text-brand">{metric.value}</span>
              <span className="text-xs font-medium text-zinc-600">{metric.label}</span>
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-col gap-4">
        <h3 className="text-lg font-bold text-zinc-900">{deliverablesHeading}</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          {release.subPhases.map((sub) => (
            <Card key={sub.id} className="border-zinc-200 p-5 shadow-2xs">
              <CardHeader className="items-center">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold text-brand">{sub.code}</span>
                  <span className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-600">
                    {sub.scope}
                  </span>
                </div>
              </CardHeader>
              <Separator className="bg-zinc-100" />
              <CardContent className="mt-3 gap-2">
                <CardTitle className="text-sm font-bold text-zinc-900">{sub.title}</CardTitle>
                <CardDescription className="text-xs leading-relaxed text-zinc-600">
                  {sub.deliverable}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {release.adrs && adrsHeading && (
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-bold text-zinc-900">{adrsHeading}</h3>
            {adrsSublabel && <span className="text-xs font-medium text-zinc-500">{adrsSublabel}</span>}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {release.adrs.map((adr) => (
              <div
                key={adr.id}
                className="flex flex-col gap-2 rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-2xs"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-bold text-brand">{adr.id}</span>
                  <span className="rounded-full bg-zinc-100 px-3 py-0.5 text-[11px] font-medium text-zinc-700">
                    {adr.area}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-zinc-900">{adr.decision}</h4>
                <p className="text-xs leading-relaxed text-zinc-600">{adr.rationale}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {release.repositories && release.endpointGroups && reposHeading && endpointsHeading && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <h3 className="text-lg font-bold text-zinc-900">{reposHeading}</h3>
            <div className="flex flex-col gap-3">
              {release.repositories.map((item) => (
                <div
                  key={item.repo}
                  className="rounded-2xl border border-zinc-200 bg-zinc-50/60 p-4 shadow-2xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-zinc-900">{item.repo}</span>
                    <Badge variant="soft" className="text-[11px]">
                      {item.status}
                    </Badge>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">{item.role}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-7">
            <h3 className="text-lg font-bold text-zinc-900">{endpointsHeading}</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {release.endpointGroups.map((group) => (
                <div
                  key={group.group}
                  className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-2xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-xs font-bold text-zinc-900">{group.group}</h4>
                    <span className="rounded-md bg-brand/10 px-2 py-0.5 font-mono text-[10px] font-bold text-brand">
                      {group.endpoints.length} routes
                    </span>
                  </div>
                  <p className="mt-1 truncate font-mono text-[10px] text-zinc-500">{group.basePath}</p>
                  <ul className="mt-2.5 flex flex-col gap-1">
                    {group.endpoints.map((ep) => (
                      <li key={ep} className="font-mono text-[11px] text-zinc-700">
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
      <div className="relative overflow-hidden border-b border-zinc-200/80 bg-zinc-50/50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand">
              <span>Release Governance</span>
              <span>/</span>
              <span>Milestone Changelogs</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
              Version Milestones &amp; Release Notes
            </h1>
            <p className="max-w-3xl text-sm leading-relaxed text-zinc-600 sm:text-base">
              Verified releases, sub-phase deliverables, architectural decisions, and REST API additions across the
              iconfigly repositories.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-16">
          <section className="flex flex-col gap-8">
            <div className="rounded-3xl border-2 border-brand bg-brand p-8 text-white shadow-xs md:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-2.5 rounded-full bg-lime" />
                  <Badge variant="lime" className="font-mono text-xs font-bold">
                    v{v4ReleaseNotes.version}
                  </Badge>
                  <span className="text-sm font-semibold text-lime">{v4ReleaseNotes.label}</span>
                </div>
                <span className="text-xs font-medium text-white/75">Released: {v4ReleaseNotes.releaseDate}</span>
              </div>

              <h2 className="mt-4 text-2xl font-bold tracking-tight text-white md:text-3xl">
                {v4ReleaseNotes.title}
              </h2>
              <p className="mt-2 max-w-4xl text-sm leading-relaxed text-white/90">
                {v4ReleaseNotes.summary}
              </p>

              <div className="mt-8">
                <h3 className="text-xs font-bold uppercase tracking-wider text-lime">Key Phase 4 Capabilities</h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {v4ReleaseNotes.highlights.map((highlight) => (
                    <div
                      key={highlight}
                      className="flex items-start gap-2.5 rounded-2xl bg-white/10 p-4 text-xs text-white backdrop-blur-xs"
                    >
                      <ArrowBadge tone="lime" className="size-6 shrink-0 text-zinc-900" />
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

          <section className="flex flex-col gap-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 pb-4">
              <div className="flex items-center gap-3">
                <Badge variant="brand" className="font-mono text-sm font-bold">
                  v{v3ReleaseNotes.version}
                </Badge>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                  {v3ReleaseNotes.label}
                </span>
              </div>
              <span className="text-xs text-zinc-500">Released: {v3ReleaseNotes.releaseDate}</span>
            </div>

            <div>
              <h2 className="text-3xl font-bold tracking-tight text-zinc-900">
                {v3ReleaseNotes.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{v3ReleaseNotes.summary}</p>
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
          <section className="flex flex-col gap-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 pb-4">
              <div className="flex items-center gap-3">
                <Badge variant="brand" className="font-mono text-sm font-bold">
                  v{v2ReleaseNotes.version}
                </Badge>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                  {v2ReleaseNotes.label}
                </span>
              </div>
              <span className="text-xs text-zinc-500">Released: {v2ReleaseNotes.releaseDate}</span>
            </div>

            <div>
              <h2 className="text-3xl font-bold tracking-tight text-zinc-900">
                {v2ReleaseNotes.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{v2ReleaseNotes.summary}</p>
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
          <section className="flex flex-col gap-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 pb-4">
              <div className="flex items-center gap-3">
                <Badge variant="brand" className="font-mono text-sm font-bold">
                  v{v1ReleaseNotes.version}
                </Badge>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                  {v1ReleaseNotes.label}
                </span>
              </div>
              <span className="text-xs text-zinc-500">Released: {v1ReleaseNotes.releaseDate}</span>
            </div>

            <div>
              <h2 className="text-3xl font-bold tracking-tight text-zinc-900">
                {v1ReleaseNotes.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{v1ReleaseNotes.summary}</p>
            </div>

            <ReleaseDetailsBlock
              release={v1ReleaseNotes}
              deliverablesHeading="Phase 1 Sub-Phase Deliverables (1.0 to 1.10)"
            />
          </section>

          <section className="rounded-3xl border-2 border-brand bg-brand p-8 text-white md:p-10">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-wider text-lime">Up Next</span>
                <h3 className="mt-1 text-2xl font-bold">Explore the 9-Phase Product Roadmap</h3>
                <p className="mt-2 text-xs leading-relaxed text-white/90">
                  Phases 1 through 3 are shipped. Next up: Phase 4 Developer CLI and Polyglot SDKs (Go, TypeScript,
                  Java), followed by Phase 5 Kubernetes Operator and Helm charts.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <AppLink
                  href="/roadmap"
                  className="inline-flex items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-xs font-bold text-zinc-900 hover:bg-lime/90"
                >
                  View Full Roadmap
                  <ArrowBadge tone="brand" className="size-5" />
                </AppLink>
                <AppLink
                  href="/docs"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/20"
                >
                  Platform Guides
                </AppLink>
              </div>
            </div>
          </section>
        </div>
      </div>
    </PageLayout>
  );
}
