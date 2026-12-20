import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import {
  codeReferenceSpecs,
  documentationCategories,
  osPlatformGuides,
  testSuiteCommands,
} from "@/content/docs";
import { site } from "@/content/site";
import { adrCount, contextCount } from "@/content/facts";
import { CodeBlock } from "@/components/ui/code-block";
import { CodeReferencesView } from "@/components/docs/code-references-view";
import { DocsToc, type TocGroup } from "@/components/docs/docs-toc";
import { OSGuidesTabs } from "@/components/docs/os-guides-tabs";
import { TestCommandsView } from "@/components/docs/test-commands-view";
import { PageLayout } from "@/components/layout/page-layout";
import { AppLink } from "@/components/ui/app-link";

export const metadata: Metadata = {
  title: `Documentation | ${site.name}`,
  description:
    "Setup guides for macOS, Linux, and Windows, OpenBao secret docs, manuals for the iconfigly CLI and the Node.js, Go and Java 21 / Spring Boot 3.4 SDKs, rollout tracking, and test commands.",
};

const CONTAINER = "mx-auto w-full max-w-[96rem] px-6 sm:px-10 lg:px-16";

function splitTitle(title: string): { readonly number: string; readonly text: string } {
  const match = /^(\d+)\.\s*(.*)$/.exec(title);
  return match ? { number: match[1].padStart(2, "0"), text: match[2] } : { number: "", text: title };
}

const TOC_GROUPS: readonly TocGroup[] = [
  { label: "Get started", items: [{ id: "os-matrix", label: "Setup by operating system" }] },
  {
    label: "Platform guides",
    items: documentationCategories.map((cat) => ({ id: cat.id, label: splitTitle(cat.title).text })),
  },
  {
    label: "Reference",
    items: [
      { id: "test-suites", label: "Test suites" },
      { id: "code-references", label: "Code reference" },
    ],
  },
];

function SectionHeader({
  kicker,
  title,
  summary,
}: {
  readonly kicker: string;
  readonly title: string;
  readonly summary: string;
}) {
  return (
    <header className="flex flex-col gap-6">
      <span className="font-mono text-sm font-semibold uppercase tracking-[0.18em] text-lime">{kicker}</span>
      <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
        {title}
      </h2>
      <p className="max-w-3xl text-xl leading-[1.7] text-[#C4C4C4]">{summary}</p>
    </header>
  );
}

export default function DocsPage() {
  return (
    <PageLayout>
      <section className="relative w-full overflow-hidden border-b border-hairline/70 bg-void py-28 text-white md:py-40">
        
        <div className={`${CONTAINER} relative z-10`}>
          <span className="inline-flex items-center gap-3 rounded-full border border-hairline bg-elevated/80 px-5 py-2 text-sm text-[#D8D8D8]">
            <span className="size-2 rounded-full bg-lime" />
            Documentation
          </span>
          <h1 className="mt-10 max-w-5xl font-display text-5xl font-bold leading-[1.02] tracking-[-0.035em] text-white sm:text-7xl lg:text-[5.5rem]">
            Everything you need to <span className="italic font-semibold text-lime">run it.</span>
          </h1>
          <p className="mt-10 max-w-3xl text-xl leading-[1.75] text-[#C4C4C4] sm:text-2xl sm:leading-[1.7]">
            Setup on macOS, Linux and Windows, then the platform guides, test suites and a function-level reference for
            the API, CLI and SDKs.
          </p>
        </div>
      </section>

      <div className="w-full bg-charcoal text-white">
        <div className={`${CONTAINER} grid gap-20 py-24 lg:grid-cols-[17rem_minmax(0,1fr)] lg:py-32 xl:grid-cols-[19rem_minmax(0,1fr)] xl:gap-28`}>
          <aside className="hidden lg:block">
            <div className="sticky top-32 max-h-[calc(100vh-10rem)] overflow-y-auto pr-4">
              <DocsToc groups={TOC_GROUPS} />
            </div>
          </aside>

          <main className="flex min-w-0 max-w-4xl flex-col gap-32">
            <section id="os-matrix" className="scroll-mt-32">
              <div className="flex flex-col gap-14">
                <SectionHeader
                  kicker="Get started"
                  title="Set up on your operating system"
                  summary="Pick your host OS for the Docker Compose bootstrap, readiness checks and verification commands."
                />
                <OSGuidesTabs guides={osPlatformGuides} />
              </div>
            </section>

            {documentationCategories.map((cat) => {
              const { number, text } = splitTitle(cat.title);
              return (
                <section key={cat.id} id={cat.id} className="scroll-mt-32 border-t border-hairline pt-28">
                  <div className="flex flex-col gap-20">
                    <SectionHeader kicker={number ? `Guide ${number}` : "Guide"} title={text} summary={cat.summary} />

                    {cat.sections.map((sec) => (
                      <article key={sec.id} id={sec.id} className="flex scroll-mt-32 flex-col gap-7">
                        <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">{sec.title}</h3>
                        <p className="text-lg leading-[1.8] text-[#C4C4C4]">{sec.description}</p>

                        {sec.codeExample && <CodeBlock code={sec.codeExample} title="example" />}

                        <ul className="flex flex-col gap-4">
                          {sec.bulletPoints.map((bp) => (
                            <li key={bp} className="flex items-start gap-4 text-lg leading-[1.7] text-[#D8D8D8]">
                              <span className="mt-3 size-2 shrink-0 rounded-full bg-lime" />
                              <span>{bp}</span>
                            </li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>
                </section>
              );
            })}

            <section id="test-suites" className="scroll-mt-32 border-t border-hairline pt-28">
              <div className="flex flex-col gap-14">
                <SectionHeader
                  kicker="Reference"
                  title="Test suites and static analysis"
                  summary="Every layer ships automated checks. Run them against the live Docker containers."
                />
                <TestCommandsView commands={testSuiteCommands} />
              </div>
            </section>

            <section id="code-references" className="scroll-mt-32 border-t border-hairline pt-28">
              <div className="flex flex-col gap-14">
                <SectionHeader
                  kicker="Reference"
                  title="Function-level code reference"
                  summary="Handlers, adapters, redaction helpers, telemetry services, the CLI supervisor and the SDKs, explained one symbol at a time."
                />
                <CodeReferencesView specs={codeReferenceSpecs} />
              </div>
            </section>

            <section className="rounded-[32px] border border-lime/30 bg-void p-10 sm:p-14">
              <span className="font-mono text-sm font-semibold uppercase tracking-[0.16em] text-lime">
                Looking for the why?
              </span>
              <h3 className="mt-5 font-display text-3xl font-bold sm:text-4xl">
                The {adrCount} decisions and {contextCount} bounded contexts
              </h3>
              <p className="mt-5 max-w-2xl text-lg leading-[1.7] text-[#C4C4C4]">
                Domain-Driven Design contexts, every architecture decision record, OpenBao boundaries and the CLI and
                SDK contracts.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <AppLink
                  href="/architecture"
                  className="inline-flex h-14 items-center gap-2.5 rounded-[14px] bg-lime px-8 text-base font-semibold text-ink transition-colors hover:bg-lime-hover"
                >
                  <span>View architecture</span>
                  <ArrowUpRight className="size-5" />
                </AppLink>
                <AppLink
                  href="/releases"
                  className="inline-flex h-14 items-center rounded-[14px] bg-stone px-8 text-base font-medium text-ink transition-colors hover:bg-stone-hover"
                >
                  Release notes
                </AppLink>
              </div>
            </section>
          </main>
        </div>
      </div>
    </PageLayout>
  );
}
