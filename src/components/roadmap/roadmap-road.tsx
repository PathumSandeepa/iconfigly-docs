import { isLivePhase, phaseLabel, type RoadmapPhase } from "@/domain/roadmap";
import { cn } from "@/lib/utils";

/*
 * The road is one gentle wave drawn in a 400-unit-wide space. Each phase gets a stop (dot, line, numbered circle)
 * placed on the road at its own height. Nothing here is specific to nine phases: add a phase and the road grows.
 */
const WIDTH = 400;
const CENTER_X = 200;
const STEP = 440;
const WAVE_AMPLITUDE = 70;
const WAVE_LENGTH = STEP * 5.5;
const ROAD_WIDTH = 50;
const CIRCLE_RADIUS = 34;
const CIRCLE_GAP = 100;
const TEXT_GAP = 24;
const REM_PER_UNIT = 0.055;

const roadX = (y: number): number => CENTER_X + WAVE_AMPLITUDE * Math.sin((2 * Math.PI * y) / WAVE_LENGTH);
const rem = (units: number): string => `${(units * REM_PER_UNIT).toFixed(3)}rem`;

function buildRoadPath(totalHeight: number): string {
  const points: string[] = [];
  for (let y = 0; y <= totalHeight; y += 10) {
    points.push(`${points.length === 0 ? "M" : "L"}${roadX(y).toFixed(1)} ${y}`);
  }
  return points.join(" ");
}

function StatusPill({ phase }: { readonly phase: RoadmapPhase }) {
  const live = isLivePhase(phase);
  return (
    <span
      className={cn(
        "inline-flex h-8 items-center rounded-full px-4 text-sm font-semibold",
        live ? "bg-lime text-ink" : "border border-hairline text-[#C4C4C4]",
      )}
    >
      {live ? "Live now" : phase.status === "in_progress" ? "In progress" : "Coming up"}
    </span>
  );
}

function PhaseText({ phase, align }: { readonly phase: RoadmapPhase; readonly align: "left" | "right" }) {
  return (
    <div className={cn("flex flex-col gap-3", align === "right" ? "items-end text-right" : "items-start")}>
      <div className="flex items-center gap-3">
        <span className="font-mono text-sm font-semibold text-muted">{phaseLabel(phase)}</span>
        <StatusPill phase={phase} />
      </div>
      <h2 className="font-display text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-white">{phase.title}</h2>
      <p className="text-base leading-[1.7] text-[#C4C4C4]">{phase.summary}</p>
    </div>
  );
}

export function RoadmapRoad({ phases }: { readonly phases: readonly RoadmapPhase[] }) {
  const totalHeight = phases.length * STEP;
  const path = buildRoadPath(totalHeight);

  const stops = phases.map((phase, index) => {
    const y = (index + 0.5) * STEP;
    const onLeft = index % 2 === 0;
    const dotX = roadX(y);
    const rawCircleX = onLeft ? dotX - CIRCLE_GAP : dotX + CIRCLE_GAP;
    const circleX = Math.min(WIDTH - CIRCLE_RADIUS - 6, Math.max(CIRCLE_RADIUS + 6, rawCircleX));
    return { phase, index, y, onLeft, dotX, circleX };
  });

  return (
    <>
      <div className="relative mx-auto hidden w-full max-w-[72rem] px-6 sm:px-10 lg:block lg:px-16">
        <div className="relative" style={{ height: rem(totalHeight) }}>
          <svg
            viewBox={`0 0 ${WIDTH} ${totalHeight}`}
            aria-hidden
            className="absolute left-1/2 top-0 w-[22rem] -translate-x-1/2 overflow-visible"
            style={{ height: rem(totalHeight) }}
          >
            <path d={path} fill="none" stroke="#6f6a66" strokeWidth={ROAD_WIDTH + 6} />
            <path d={path} fill="none" stroke="#050505" strokeWidth={ROAD_WIDTH} />
            <path d={path} fill="none" stroke="#efe9de" strokeWidth={3} strokeDasharray="14 12" />

            {stops.map(({ phase, index, y, dotX, circleX }) => {
              const live = isLivePhase(phase);
              const lineEnd = circleX < dotX ? circleX + CIRCLE_RADIUS : circleX - CIRCLE_RADIUS;
              return (
                <g key={phase.phase}>
                  <line x1={dotX} y1={y} x2={lineEnd} y2={y} stroke="#a7f175" strokeWidth={3} />
                  <circle cx={dotX} cy={y} r={7} fill="#a7f175" />
                  <circle
                    cx={circleX}
                    cy={y}
                    r={CIRCLE_RADIUS}
                    fill={live ? "#a7f175" : "#151515"}
                    stroke={live ? "#a7f175" : "#373434"}
                    strokeWidth={3}
                  />
                  <text
                    x={circleX}
                    y={y}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize={36}
                    fontWeight={700}
                    className="font-display"
                    fill={live ? "#0e1318" : "#efe9de"}
                  >
                    {index + 1}
                  </text>
                </g>
              );
            })}
          </svg>

          <ol>
            {stops.map(({ phase, y, onLeft, circleX }) => {
              const edge = onLeft
                ? `calc(50% - 11rem + ${rem(circleX - CIRCLE_RADIUS - TEXT_GAP)})`
                : `calc(50% - 11rem + ${rem(circleX + CIRCLE_RADIUS + TEXT_GAP)})`;
              return (
                <li
                  key={phase.phase}
                  className="absolute -translate-y-1/2"
                  style={
                    onLeft
                      ? { top: rem(y), left: 0, width: edge }
                      : { top: rem(y), left: edge, right: 0 }
                  }
                >
                  <div className={cn(onLeft ? "ml-auto pl-2" : "mr-auto pr-2")} style={{ maxWidth: "21rem" }}>
                    <PhaseText phase={phase} align={onLeft ? "right" : "left"} />
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <ol className="relative mx-auto flex w-full max-w-2xl flex-col gap-14 px-6 sm:px-10 lg:hidden">
        <span
          aria-hidden
          className="absolute bottom-0 left-[calc(1.5rem+1.75rem)] top-0 w-0 border-l-2 border-dashed border-hairline sm:left-[calc(2.5rem+1.75rem)]"
        />
        {phases.map((phase, i) => {
          const live = isLivePhase(phase);
          return (
            <li key={phase.phase} className="relative flex gap-6">
              <span
                className={cn(
                  "relative z-10 flex size-14 shrink-0 items-center justify-center rounded-full font-display text-2xl font-bold",
                  live ? "bg-lime text-ink" : "border-2 border-hairline bg-elevated text-cream",
                )}
              >
                {i + 1}
              </span>
              <div className="flex flex-col items-start gap-3 pt-1">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-semibold text-muted">{phaseLabel(phase)}</span>
                  <StatusPill phase={phase} />
                </div>
                <h2 className="font-display text-3xl font-bold leading-tight text-white">{phase.title}</h2>
                <p className="text-base leading-[1.7] text-[#C4C4C4]">{phase.summary}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}
