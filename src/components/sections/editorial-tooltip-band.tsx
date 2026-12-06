const WORKFLOW_ACTIONS = [
  {
    tag: "01 · Catalog",
    title: "Map services & bindings",
    desc: "Establish a single source of truth across DEV, QA, UAT, and PROD environments.",
  },
  {
    tag: "02 · Govern",
    title: "Enforce scoped RBAC",
    desc: "Require peer review and blast-radius visibility before production config changes ship.",
  },
  {
    tag: "03 · Verify",
    title: "Prove every change",
    desc: "Query an append-only SHA-256 audit ledger with instant cryptographic verification.",
  },
] as const;

export function EditorialTooltipBand() {
  return (
    <section
      aria-label="Platform workflow philosophy"
      className="relative w-full overflow-hidden border-y border-zinc-200/80 bg-canvas py-16 md:py-24"
    >
      <div className="flex w-full flex-col items-center px-6 sm:px-10 lg:px-14 xl:px-20">
        {/* Reference-inspired Segmented Dark Tooltip above Selection-Highlighted Word */}
        <div className="flex flex-col items-center text-center">
          {/* Obsidian Split Popover with downward pointer */}
          <div className="relative inline-flex items-center rounded-2xl bg-ink px-2 py-2 text-white shadow-lg">
            <span className="px-5 py-1.5 text-sm font-semibold sm:px-7 sm:text-base">Catalog</span>
            <span className="h-6 w-px bg-white/20" aria-hidden />
            <span className="px-5 py-1.5 text-sm font-semibold text-amber sm:px-7 sm:text-base">Govern</span>
            <span className="h-6 w-px bg-white/20" aria-hidden />
            <span className="px-5 py-1.5 text-sm font-semibold sm:px-7 sm:text-base">Verify</span>
            {/* Downward pointer triangle */}
            <span
              aria-hidden
              className="absolute -bottom-2.5 left-1/2 size-5 -translate-x-1/2 rotate-45 bg-ink"
            />
          </div>

          {/* Selection-Box Highlighted Word */}
          <div className="relative mt-7 inline-flex items-center justify-center">
            <span aria-hidden className="absolute -left-1 -top-3 bottom-0 flex flex-col items-center">
              <span className="size-4 rounded-full bg-signal shadow-xs sm:size-4.5" />
              <span className="w-[3px] flex-1 bg-signal" />
            </span>

            <span className="bg-signal/12 px-5 py-1 text-4xl font-extrabold leading-none tracking-[-0.035em] text-ink sm:px-7 sm:text-6xl md:text-7xl">
              Control.
            </span>

            <span aria-hidden className="absolute -bottom-3 -right-1 top-0 flex flex-col items-center">
              <span className="w-[3px] flex-1 bg-signal" />
              <span className="size-4 rounded-full bg-signal shadow-xs sm:size-4.5" />
            </span>
          </div>
        </div>

        {/* Supporting 3-Column Full-Width Cards */}
        <div className="mt-14 grid w-full gap-5 md:grid-cols-3">
          {WORKFLOW_ACTIONS.map((item) => (
            <div
              key={item.tag}
              className="flex flex-col gap-2 rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-2xs"
            >
              <span className="font-mono text-xs font-bold text-signal">{item.tag}</span>
              <h3 className="text-lg font-bold text-ink">{item.title}</h3>
              <p className="text-sm leading-relaxed text-zinc-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
