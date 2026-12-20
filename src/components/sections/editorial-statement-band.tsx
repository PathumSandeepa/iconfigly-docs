const CONTRAST_CARDS = [
  {
    problem: "Unannounced DB Changes",
    solution: "Recursive CTE Blast-Radius Preview",
    accent: "bg-studio-cyan text-ink",
  },
  {
    problem: "Plaintext .env Files on Disk",
    solution: "Zero-Disk iconfigly run Injection",
    accent: "bg-lime text-ink",
  },
  {
    problem: "Shared Static Passwords",
    solution: "OpenBao Ephemeral SQL Leases",
    accent: "bg-studio-orchid text-ink",
  },
  {
    problem: "Silent Fleet Config Drift",
    solution: "Live Rollout & ETag Drift Telemetry",
    accent: "bg-studio-coral text-ink",
  },
] as const;

export function EditorialStatementBand() {
  return (
    <section
      aria-label="Why iconfigly exists"
      className="relative w-full border-t border-hairline/70 bg-charcoal py-20 text-white md:py-28"
    >
      <div className="mx-auto w-full max-w-[90rem] px-6 sm:px-10 lg:px-14">
        {/* Signature Affinity editorial pull-quote block */}
        <div className="mx-auto max-w-4xl">
          <span
            aria-hidden
            className="block font-display text-7xl font-bold leading-none text-lime sm:text-8xl"
          >
            &ldquo;
          </span>
          <p className="-mt-3 font-display text-3xl font-normal leading-[1.15] tracking-[-0.02em] text-white sm:text-5xl lg:text-[3.5rem]">
            Config drift creates <span className="italic font-semibold text-lime">outages</span>, not velocity. Every
            service, secret lease, and running pod should converge on one verified source of truth.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-5 text-sm text-[#C4C4C4]">
            <span>01 / Why Control Planes Matter</span>
            <span className="font-mono text-xs text-lime">Preventing Operational Drift</span>
          </div>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {CONTRAST_CARDS.map((card) => (
            <div
              key={card.problem}
              className="flex flex-wrap items-center justify-between gap-4 rounded-[20px] border border-hairline bg-elevated p-6"
            >
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-wider text-muted">
                  Without Control Plane
                </span>
                <span className="mt-1 block text-base font-semibold text-white">{card.problem}</span>
              </div>
              <span className={`shrink-0 rounded-[8px] px-3.5 py-1.5 text-xs font-semibold ${card.accent}`}>
                {card.solution}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
