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
      className="relative w-full overflow-hidden border-t border-zinc-200/80 bg-canvas py-16 md:py-24"
    >
      <div className="flex w-full flex-col items-center px-6 sm:px-10 lg:px-14 xl:px-20">
        {/* Reference-inspired Editorial Highlight Block ("Delay creates [pressure.] Not extra time.") */}
        <div className="relative flex flex-col items-center text-center">
          {/* Underlined top line */}
          <p className="border-b-4 border-ink pb-1 text-2xl font-extrabold tracking-tight text-ink sm:text-4xl md:text-5xl">
            Config drift creates
          </p>

          {/* Selection-Box Highlighted Display Word with Handles + Chat Bubble + Golden Sparkles */}
          <div className="relative mt-4 inline-flex items-center justify-center">
            {/* Floating Grey Speech Bubble above top-left handle */}
            <span
              aria-hidden
              className="absolute -left-8 -top-11 inline-flex size-10 items-center justify-center rounded-full rounded-br-sm bg-zinc-200/90 text-ink shadow-xs sm:-left-11 sm:-top-12 sm:size-12"
            >
              <MessageCircle className="size-5 fill-ink/80 text-ink/80" />
            </span>

            {/* Top-left selection handle (vertical line + circle dot) */}
            <span aria-hidden className="absolute -left-1 -top-3 bottom-0 flex flex-col items-center">
              <span className="size-4 rounded-full bg-signal shadow-xs sm:size-5" />
              <span className="w-[3px] flex-1 bg-signal" />
            </span>

            {/* Highlighted word inside selection tint */}
            <span className="bg-signal/12 px-5 py-1 text-5xl font-extrabold leading-[1.02] tracking-[-0.04em] text-ink sm:px-8 sm:text-7xl md:text-8xl">
              outages.
            </span>

            {/* Bottom-right selection handle (vertical line + circle dot) */}
            <span aria-hidden className="absolute -bottom-3 -right-1 top-0 flex flex-col items-center">
              <span className="w-[3px] flex-1 bg-signal" />
              <span className="size-4 rounded-full bg-signal shadow-xs sm:size-5" />
            </span>

            {/* Golden amber sparkles on right handle */}
            <svg
              aria-hidden
              viewBox="0 0 64 56"
              fill="none"
              className="pointer-events-none -right-14 -top-2 hidden h-14 w-16 sm:absolute sm:block"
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

          <p className="mt-5 text-lg font-medium tracking-tight text-zinc-600 sm:text-2xl">
            Not velocity.
          </p>
        </div>

        {/* Full-Width Problem -> Solution Strip */}
        <div className="mt-14 grid w-full gap-4 md:grid-cols-3">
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
      </div>
    </section>
  );
}
