import { MessageCircle } from "lucide-react";

const CONTRAST_CARDS = [
  {
    problem: "Unannounced DB Changes",
    solution: "Recursive CTE Blast-Radius Preview",
    tone: "bg-signal text-white",
  },
  {
    problem: "Shared Static Passwords",
    solution: "OpenBao Ephemeral SQL Leases",
    tone: "bg-amber text-ink",
  },
  {
    problem: "Unreviewed Emergency Access",
    solution: "60m Break-Glass + Audit Review",
    tone: "bg-ink text-white",
  },
] as const;

export function EditorialStatementBand() {
  return (
    <section
      aria-label="Why iconfigly exists"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden border-t border-zinc-200/80 bg-canvas px-6 py-16 sm:px-12 md:py-20 lg:px-24 xl:px-32"
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between text-xs font-bold uppercase tracking-widest text-zinc-400">
        <span>01 / Why Control Planes Matter</span>
        <span className="hidden sm:inline">Preventing Operational Drift</span>
      </div>

      <div className="my-auto flex w-full flex-col items-center justify-center py-12 text-center">
        <div className="relative flex flex-col items-center">
          <p className="border-b-[5px] border-ink pb-2 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl md:text-6xl lg:text-7xl">
            Config drift creates
          </p>

          <div className="relative mt-6 inline-flex items-center justify-center sm:mt-8">
            <span
              aria-hidden
              className="absolute -left-10 -top-12 inline-flex size-11 items-center justify-center rounded-full rounded-br-sm bg-zinc-200/95 text-ink shadow-xs sm:-left-14 sm:-top-16 sm:size-14"
            >
              <MessageCircle className="size-5 fill-ink/80 text-ink/80 sm:size-6" />
            </span>

            <span aria-hidden className="absolute -left-1.5 -top-4 bottom-0 flex flex-col items-center">
              <span className="size-4 rounded-full bg-signal shadow-xs sm:size-6" />
              <span className="w-[3.5px] flex-1 bg-signal" />
            </span>

            <span className="bg-signal/12 px-6 py-2 text-6xl font-extrabold leading-none tracking-[-0.04em] text-ink sm:px-10 sm:text-8xl md:text-[7rem] lg:text-[8.5rem]">
              outages.
            </span>

            <span aria-hidden className="absolute -bottom-4 -right-1.5 top-0 flex flex-col items-center">
              <span className="w-[3.5px] flex-1 bg-signal" />
              <span className="size-4 rounded-full bg-signal shadow-xs sm:size-6" />
            </span>
          </div>

          <p className="mt-7 text-xl font-medium tracking-tight text-zinc-600 sm:mt-9 sm:text-3xl md:text-4xl">
            Not velocity.
          </p>
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-7xl gap-4 md:grid-cols-3">
        {CONTRAST_CARDS.map((card) => (
          <div
            key={card.problem}
            className="flex items-center justify-between gap-4 rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-2xs"
          >
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Without Control Plane
              </span>
              <span className="mt-1 block text-sm font-bold text-ink">{card.problem}</span>
            </div>
            <span className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold ${card.tone}`}>
              {card.solution}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
