import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import {
  codeReferenceSpecs,
  documentationCategories,
  osPlatformGuides,
  testSuiteCommands,
} from "@/content/docs";
import { site } from "@/content/site";
import { CodeReferencesView } from "@/components/docs/code-references-view";
import { DocsHero } from "@/components/docs/docs-hero";
import { OSGuidesTabs } from "@/components/docs/os-guides-tabs";
import { TestCommandsView } from "@/components/docs/test-commands-view";
import { PageLayout } from "@/components/layout/page-layout";
import { AppLink } from "@/components/ui/app-link";

export const metadata: Metadata = {
  title: `Documentation | ${site.name}`,
  description:
    "Setup guides for macOS, Linux, and Windows, OpenBao secret engine docs, iconfigly-cli and polyglot SDK manuals (Node.js, Go, Java 21 / Spring Boot 3.4), live fleet drift specs, and test commands.",
};

export default function DocsPage() {
  return (
    <PageLayout>
      <DocsHero />

      <div className="w-full bg-charcoal text-white">
        <div className="mx-auto max-w-[90rem] px-6 py-14 sm:px-10 lg:px-14">
          <div className="grid gap-10 lg:grid-cols-4">
            <aside className="lg:col-span-1">
              <div className="sticky top-24 flex flex-col gap-4 rounded-[20px] border border-hairline bg-elevated p-5">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-lime">
                  Documentation Index
                </span>
                <nav className="flex flex-col gap-2">
                  <a
                    href="#os-matrix"
                    className="text-xs font-semibold text-white transition-colors hover:text-lime"
                  >
                    Cross-Platform OS Guides
                  </a>
                  <a
                    href="#test-suites"
                    className="text-xs font-semibold text-white transition-colors hover:text-lime"
                  >
                    Test Suites &amp; Verification
                  </a>
                  <a
                    href="#code-references"
                    className="text-xs font-semibold text-white transition-colors hover:text-lime"
                  >
                    Function-Level Specs
                  </a>
                  <div className="my-1 border-t border-hairline" />
                  {documentationCategories.map((cat) => (
                    <a
                      key={cat.id}
                      href={`#${cat.id}`}
                      className="text-xs font-normal text-[#C4C4C4] transition-colors hover:text-lime"
                    >
                      {cat.title}
                    </a>
                  ))}
                </nav>
                <div className="mt-2 border-t border-hairline pt-4">
                  <AppLink
                    href={site.links.console}
                    className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-[12px] bg-lime px-4 text-xs font-semibold text-ink transition-colors hover:bg-lime-hover"
                  >
                    <span>Launch Console</span>
                    <ArrowUpRight className="size-3.5" />
                  </AppLink>
                </div>
              </div>
            </aside>

            <main className="flex flex-col gap-12 lg:col-span-3">
              <section id="os-matrix" className="scroll-mt-24">
                <OSGuidesTabs guides={osPlatformGuides} />
              </section>

              <section id="test-suites" className="scroll-mt-24">
                <TestCommandsView commands={testSuiteCommands} />
              </section>

              <section id="code-references" className="scroll-mt-24">
                <CodeReferencesView specs={codeReferenceSpecs} />
              </section>

              {documentationCategories.map((cat) => (
                <section key={cat.id} id={cat.id} className="flex scroll-mt-24 flex-col gap-6">
                  <div className="border-b border-hairline pb-4">
                    <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {cat.title}
                    </h2>
                    <p className="mt-1.5 text-sm text-[#C4C4C4]">{cat.summary}</p>
                  </div>

                  <div className="flex flex-col gap-6">
                    {cat.sections.map((sec) => (
                      <div
                        key={sec.id}
                        id={sec.id}
                        className="flex flex-col gap-3.5 rounded-[20px] border border-hairline bg-elevated p-6"
                      >
                        <h3 className="text-lg font-semibold text-white">{sec.title}</h3>
                        <p className="text-sm leading-relaxed text-[#C4C4C4]">{sec.description}</p>

                        {sec.codeExample && (
                          <div className="mt-1 rounded-[14px] border border-hairline bg-void p-4 font-mono text-xs text-lime">
                            <pre className="overflow-x-auto whitespace-pre-wrap leading-relaxed">{sec.codeExample}</pre>
                          </div>
                        )}

                        <ul className="mt-2 flex flex-col gap-2">
                          {sec.bulletPoints.map((bp) => (
                            <li key={bp} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#D8D8D8]">
                              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-lime" />
                              <span>{bp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>
              ))}

              <div className="rounded-[20px] border border-lime/30 bg-void p-8 text-white">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-lime">
                  Architectural Blueprints
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                  Looking for the 39 ADRs &amp; Bounded Contexts?
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#C4C4C4]">
                  Read through the Domain-Driven Design bounded contexts, 39 Architectural Decision Records (ADR-001 to
                  ADR-039), OpenBao boundaries, and Phase 4 CLI/SDK contracts.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <AppLink
                    href="/architecture"
                    className="inline-flex h-11 items-center gap-2 rounded-[12px] bg-lime px-5 text-xs font-semibold text-ink transition-colors hover:bg-lime-hover"
                  >
                    <span>View Architecture &amp; ADRs</span>
                    <ArrowUpRight className="size-3.5" />
                  </AppLink>
                  <AppLink
                    href="/releases"
                    className="inline-flex h-11 items-center gap-2 rounded-[12px] bg-stone px-5 text-xs font-semibold text-ink transition-colors hover:bg-stone-hover"
                  >
                    <span>Release Notes (v1 to v4)</span>
                  </AppLink>
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
