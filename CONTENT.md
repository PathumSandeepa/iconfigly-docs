# Content guide: adding a phase, release or decision

This site is data-driven. **Pages never contain phase numbers, counts or release details.** They read them from
files in `src/content/`. To add the next phase you edit content only. You do not touch components, styles or pages.

This guide is written for people and for LLM coding agents. Follow the steps in order.

## Where things live

| What | File | Read by |
| :--- | :--- | :--- |
| Roadmap phases (title, summary, status) | `src/content/roadmap.ts` | Roadmap page, releases "Up next", metadata |
| Shipped releases, newest first | `src/content/release-notes.ts` | Releases page, home "latest release" band |
| Architecture decisions (ADRs) and bounded contexts | `src/content/architecture.ts` | Architecture page, release ADR ranges |
| Hand-written home page highlights | `src/content/home.ts` | Home page |
| Derived numbers and "next phase" | `src/content/facts.ts` | Do not edit. Computed from the files above |
| Content checks | `src/content/validate.ts` | Runs at startup and build |
| Types and field docs | `src/domain/roadmap.ts`, `release.ts`, `architecture.ts` | TypeScript |

## Checklist: ship the next phase (example: phase 5)

1. **Roadmap.** In `src/content/roadmap.ts`, change the phase 5 entry's `status` from `"planned"` to `"live"`.
   If you are starting work first, use `"in_progress"` instead. That makes it the "up next" phase.
2. **Release notes.** In `src/content/release-notes.ts`, add `v5ReleaseNotes: ReleaseVersion` above the registry.
   Copy the shape of `v4ReleaseNotes`. Required fields: `phase: 5`, `version: "5.0.0"`, `title`, `label`, `status: "shipped"`,
   `releaseDate`, `summary`, `highlights`, `subPhases`. Sub-phase codes must read `Sub-Phase 5.0`, `Sub-Phase 5.1` and so on.
3. **Registry.** At the bottom of `release-notes.ts`, add `v5ReleaseNotes` to the **front** of the `releases` array (newest first).
4. **Decisions (optional).** For each new ADR, append to `architectureDecisions` in `src/content/architecture.ts` with the next
   number (`ADR-040`), `phase: "Phase 5"`, a `category` and an `area`. List the same ids in the release's `adrs` array.
5. **Contexts (optional).** For new Go packages, append to `boundedContexts` with `phase: "Phase 5"`.
6. **Home spotlight (optional).** Add a `spotlight` object to the new release to change the "latest release" band on the home page.
   If you omit it, the band falls back to the release title and summary.
7. **Check.** Run `npm run typecheck` and `npm run lint`. Open `/roadmap`, `/releases` and `/architecture`.

Everything else updates by itself: phase counts ("5 shipped, 4 to go"), the "Up next" section, the version badge,
ADR ranges, the sticky release navigation, page descriptions and section colours.

## Adding a brand new phase to the roadmap

Append to `roadmapPhases` in `src/content/roadmap.ts`:

```ts
{
  phase: 10,                       // next number, no gaps
  title: "Plain, short title",
  summary: "One or two sentences a non-expert can read.",
  status: "planned",
}
```

The road on `/roadmap` is generated from this list. It grows with each phase.

## Rules the checks enforce

`validate.ts` throws a clear error with the fix if any of these break:

- Roadmap phases are numbered 1, 2, 3 with no gaps.
- Every `"live"` phase has exactly one release, and every release belongs to a `"live"` phase.
- Release `version` starts with its phase (`5.x.x` for phase 5) and sub-phase codes match (`Sub-Phase 5.n`).
- The `releases` array is ordered newest first.
- ADR ids run `ADR-001`, `ADR-002` in order with no gaps.
- Every ADR and bounded context points at a phase that exists, and every ADR a release lists exists.

## Writing style

- Plain words. Short sentences. No hype words such as "seamless", "robust", "cutting-edge" or "unified".
- No em dashes. No arrow characters in prose.
- Keep technical identifiers exact (`VersionVector`, `IN_SYNC`, file paths).

## Things to never do

- Do not hard-code "39 ADRs", "9 phases", "Phase 4" or a version in a component. Import from `@/content/facts` instead.
- Do not add colours, gradients or layout changes when adding a phase. The design tokens live in `src/app/globals.css`.
- Do not add a second list of phases or releases anywhere. These files are the single source of truth.
- Do not use gradients anywhere on the site. Use solid colours from the theme.

## Adding a new ADR category

1. Add the value to `AdrCategory` in `src/domain/architecture.ts`.
2. Add its label to `adrCategoryLabels` in `src/content/architecture.ts` (TypeScript will not compile until you do).
