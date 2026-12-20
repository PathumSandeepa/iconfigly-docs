const CONTRAST_ROWS = [
  {
    problem: "Unannounced database changes",
    solution: "A preview of what each change will touch",
    accent: "bg-studio-cyan",
  },
  {
    problem: "Plaintext .env files on disk",
    solution: "Secrets injected straight into memory",
    accent: "bg-lime",
  },
  {
    problem: "Shared static passwords",
    solution: "Database logins that expire on their own",
    accent: "bg-studio-orchid",
  },
  {
    problem: "Silent fleet config drift",
    solution: "Live tracking of every rollout",
    accent: "bg-studio-coral",
  },
] as const;

export function EditorialStatementBand() {
  return (
    <section
      aria-label="Why iconfigly exists"
      className="relative w-full border-t border-hairline/70 bg-void py-28 text-white md:py-40"
    >
      <div className="mx-auto w-full max-w-[96rem] px-6 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-5xl text-center">
          <span className="font-mono text-sm font-semibold uppercase tracking-[0.18em] text-lime">Why this exists</span>
          <p className="mt-10 font-display text-4xl font-normal leading-[1.15] tracking-[-0.025em] text-white sm:text-6xl lg:text-[4.5rem]">
            Config drift creates <span className="italic font-semibold text-lime">outages</span>, not velocity.
          </p>
          <p className="mx-auto mt-10 max-w-2xl text-lg leading-[1.7] text-[#C4C4C4] sm:text-xl sm:leading-[1.7]">
            Every service, secret and running instance should agree on one source of truth.
          </p>
        </div>

        <ul className="mx-auto mt-24 flex max-w-5xl flex-col divide-y divide-hairline border-y border-hairline">
          {CONTRAST_ROWS.map((row) => (
            <li
              key={row.problem}
              className="grid items-center gap-4 py-8 md:grid-cols-[1fr_auto_1fr] md:gap-10 md:py-10"
            >
              <span className="text-xl text-[#8E8A85] line-through decoration-hairline sm:text-2xl">{row.problem}</span>
              <span aria-hidden className={`hidden size-3 rounded-full md:block ${row.accent}`} />
              <span className="text-xl font-semibold text-white sm:text-2xl md:text-right">{row.solution}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
