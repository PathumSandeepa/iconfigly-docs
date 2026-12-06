import { MessageCircle } from "lucide-react";

const CONTRAST_CARDS = [
  {
    problem: "Unannounced DB Changes",
    solution: "Recursive CTE Blast-Radius Preview",
    tone: "bg-signal text-white",
  },
  {
    problem: "Untracked Prod Edits",
    solution: "Immutable Forward-Only Versions",
    tone: "bg-amber text-ink",
  },
  {
    problem: "Standing Admin Access",
    solution: "Time-Boxed Expiring Leases",
    tone: "bg-ink text-white",
  },
] as const;

export function EditorialStatementBand() {
  return (
    <section
      aria-label="Why iconfigly exists"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden border-t border-zinc-200/80 bg-canvas px-6 py-16 sm:px-12 md:py-20 lg:px-24 xl:px-32"
    >
      {/* Top subtle section tag */}
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between text-xs font-bold uppercase tracking-widest text-zinc-400">
        <span>01 · Why Control Planes Matter</span>
        <span className="hidden sm:inline">Preventing Operational Drift</span>
      </div>

      {/* Centered Full-Screen Editorial Highlight Block ("Config drift creates [outages.] Not velocity.") */}
      <div className="my-auto flex w-full flex-col items-center justify-center py-12 text-center">
        <div className="relative flex flex-col items-center">
          {/* Underlined top line */}
          <p className="border-b-[5px] border-ink pb-2 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl md:text-6xl lg:text-7xl">
            Config drift creates
          </p>

          {/* Selection-Box Highlighted Display Word with Handles + Chat Bubble + Golden Sparkles */}
          <div className="relative mt-6 inline-flex items-center justify-center sm:mt-8">
            {/* Floating Grey Speech Bubble above top-left handle */}
            <span
              aria-hidden
              className="absolute -left-10 -top-12 inline-flex size-11 items-center justify-center rounded-full rounded-br-sm bg-zinc-200/95 text-ink shadow-xs sm:-left-14 sm:-top-16 sm:size-14"
            >
              <MessageCircle className="size-5 fill-ink/80 text-ink/80 sm:size-6" />
            </span>

            {/* Top-left selection handle (vertical line + circle dot) */}
            <span aria-hidden className="absolute -left-1.5 -top-4 bottom-0 flex flex-col items-center">
              <span className="size-4 rounded-full bg-signal shadow-xs sm:size-6" />
              <span className="w-[3.5px] flex-1 bg-signal" />
            </span>

            {/* Highlighted word inside selection tint */}
            <span className="bg-signal/12 px-6 py-2 text-6xl font-extrabold leading-none tracking-[-0.04em] text-ink sm:px-10 sm:text-8xl md:text-[7rem] lg:text-[8.5rem]">
              outages.
            </span>

            {/* Bottom-right selection handle (vertical line + circle dot) */}
            <span aria-hidden className="absolute -bottom-4 -right-1.5 top-0 flex flex-col items-center">
              <span className="w-[3.5px] flex-1 bg-signal" />
              <span className="size-4 rounded-full bg-signal shadow-xs sm:size-6" />
            </span>

            {/* Golden amber sparkles on right handle */}
            <svg
              aria-hidden
              viewBox="0 0 64 56"
              fill="none"
              className="pointer-events-none -right-18 -top-3 hidden h-16 w-20 sm:absolute sm:block"
            >
              <path
                d="M24 8L28 24L44 28L28 32L24 48L20 32L4 28L20 24L24 8Z"
                fill="#ffb800"
                stroke="#d97706"
                strokeWidth="1.2"
              />
              <path
                d="M50 4L52 12L60 14L52 16L50 24L48 16L40 14L48 12L50 4Z"
                fill="#ff9e1b"
              />
            </svg>
          </div>

          <p className="mt-7 text-xl font-medium tracking-tight text-zinc-600 sm:mt-9 sm:text-3xl md:text-4xl">
            Not velocity.
          </p>
        </div>
      </div>

      {/* Bottom Problem -> Solution Strip */}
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
