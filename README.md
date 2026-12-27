<div align="center">

# iconfigly-docs

**Marketing site, engineering documentation, ADR catalog, and 9-phase blueprints for iconfigly.**

[![Live Site](https://img.shields.io/badge/docs-live_on_GitHub_Pages-A7F175?style=flat-square&labelColor=0e1318)](https://pathumsandeepa.github.io/iconfigly-docs/)
[![Release](https://img.shields.io/badge/release-v4.1.1-A7F175?style=flat-square&labelColor=0e1318)](https://github.com/PathumSandeepa/iconfigly-docs/releases)
[![Next.js](https://img.shields.io/badge/Next.js-16.4-000000?style=flat-square&logo=next.js&logoColor=white&labelColor=0e1318)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react&logoColor=black&labelColor=0e1318)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white&labelColor=0e1318)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/license-MIT-white?style=flat-square&labelColor=0e1318)](https://opensource.org/licenses/MIT)

[Live Website](https://pathumsandeepa.github.io/iconfigly-docs/) &middot; [Architecture & 39 ADRs](https://pathumsandeepa.github.io/iconfigly-docs/architecture) &middot; [Release Notes](https://pathumsandeepa.github.io/iconfigly-docs/releases) &middot; [9-Phase Roadmap](https://pathumsandeepa.github.io/iconfigly-docs/roadmap)

</div>

---

## Overview

`iconfigly-docs` hosts the public product website, technical documentation, interactive Architecture Decision Record (ADR) catalog, and formal Phase 1 through Phase 9 engineering blueprints for **iconfigly**. It is built with Next.js 16 (App Router), React 19, Tailwind CSS v4, and GSAP, and deploys automatically to **GitHub Pages** (static export) as well as **Vercel** and **Docker**.

---

## What's Inside

- **Product & Marketing Home (`/`)**: High-contrast editorial landing page covering Phases 1–4 GA (`Map`, `Rotate`, `Ship`, `Watch`), interactive 4-pillar workbench switcher, defense-in-depth security model, and 3-step quick start.
- **Architecture & ADRs (`/architecture`)**: 4-layer DDD anatomy, request lifecycle flow, 10 bounded contexts, security controls, and a searchable/filterable catalog of **ADR-001 through ADR-039**.
- **Engineering Docs (`/docs`)**: Cross-platform OS execution guides (`macOS`, `Linux`, `Windows`), automated test suites, function-level code references, OpenBao secret engine guide, `iconfigly-cli` command manual, and Node.js / Go / Java 21 SDK docs.
- **Release Notes (`/releases`)**: Verified sub-phase deliverables, metrics, ADRs, repositories, and API surfaces for `v1.0.0` through `v4.0.0`.
- **9-Phase Roadmap (`/roadmap`)**: Visual roadmap tracking Phases 1–4 (Live) through Phases 5–9 (Planned).
- **Engineering Blueprints (`phases/`)**: Complete markdown engineering plans from Phase 1 (Foundation Core) to Phase 9 (Policy Engine & Incident Lock-Down).

> **Adding a phase, release, or ADR?** Read [`CONTENT.md`](./CONTENT.md) — updates are content-only with built-in startup/build validation via `src/content/validate.ts`.

---

## Repository Structure

```text
.github/workflows/
├── pages.yml                 # Static export build & deploy to GitHub Pages
└── release.yml               # Tag-triggered GHCR image & GitHub Release workflow
phases/                       # Formal Phase 1–9 Engineering Blueprints (Markdown)
public/
└── logo.png                  # Shared brand mark (imported statically for basePath safety)
src/
├── app/                      # App Router pages (/, /architecture, /docs, /releases, /roadmap)
│   └── api/version/          # Runtime version endpoint (excluded in static GitHub Pages build)
├── components/
│   ├── brand/                # Logo & GSAP animation primitives
│   ├── docs/                 # OS tabs, TOC, test commands & code references
│   ├── icons/                # Domain icon registry
│   ├── layout/               # Header, footer & page shell
│   ├── providers/            # Runtime version context provider
│   ├── releases/             # Release notes view components
│   ├── roadmap/              # Interactive roadmap visualization
│   ├── sections/             # Home page sections & ADR catalog
│   └── ui/                   # Reusable UI primitives
├── content/                  # Single source of truth (facts.ts, home.ts, docs.ts, validate.ts)
├── domain/                   # Domain interfaces & content schemas
└── lib/                      # Utilities, GSAP registration & SemVer resolver
CONTENT.md                    # Guide for updating phases, releases, and ADRs
next.config.ts                # Conditional static export (GITHUB_PAGES=true)
```

---

## Quick Start

### Via Docker Compose (Recommended)

Run from `iconfigly-infra`:

```bash
docker compose up -d docs
docker logs -f iconfigly-docs
```

Site is available at **http://localhost:3001** with Turbopack fast refresh.

### Run Locally

```bash
npm ci
npm run dev
```

### Static Export Preview (GitHub Pages mode)

```bash
GITHUB_PAGES=true npm run build
```

When `GITHUB_PAGES=true`, `next.config.ts` enables `output: "export"`, `basePath: "/iconfigly-docs"`, and `images: { unoptimized: true }`. Static assets like `public/logo.png` use ES imports so paths remain valid under `basePath`.

---

## Scripts & Verification

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Next.js dev server on port `3001` |
| `npm run typecheck` | Run TypeScript type check (`tsc --noEmit`) |
| `npm run lint` | Run ESLint checks |
| `npm run build` | Validate content & build production output |

Inside Docker:

```bash
docker exec -it iconfigly-docs npm run typecheck
docker exec -it iconfigly-docs npm run lint
docker exec -it iconfigly-docs npm run build
```

---

## Environment Variables

| Variable | Default | Description |
| :--- | :--- | :--- |
| `PORT` | `3001` | Server listen port |
| `API_URL` | — | Optional `iconfigly-api` URL for live `/health` version resolution |
| `NEXT_PUBLIC_APP_URL` | `http://localhost:3000` | Target URL for **Launch Console** buttons |
| `NEXT_PUBLIC_APP_VERSION` | git tag / `4.0.0` | Explicit platform version override |
| `GITHUB_PAGES` | `false` | Set to `true` for GitHub Pages static export build |

---

## Deployment

- **GitHub Pages (Automatic)**: Pushing to `main` runs `.github/workflows/pages.yml`, removes `src/app/api` for the static export step, builds `./out`, and deploys to **https://pathumsandeepa.github.io/iconfigly-docs/**.
- **Vercel / Docker**: Uses standard Next.js server output with `/api/version` enabled (`vercel.json`, `Dockerfile`).
- **Releases**: Pushing a `v*` tag triggers `.github/workflows/release.yml` to build and publish `ghcr.io/pathumsandeepa/iconfigly-docs`.

---

## Ecosystem

| Repository | Role |
| :--- | :--- |
| [**iconfigly-docs**](https://github.com/PathumSandeepa/iconfigly-docs) | Marketing site, docs & 9-phase blueprints *(this repo)* |
| [iconfigly-api](https://github.com/PathumSandeepa/iconfigly-api) | Go 1.27 modular monolith control-plane API |
| [iconfigly-web](https://github.com/PathumSandeepa/iconfigly-web) | Next.js 16 web console |
| [iconfigly-infra](https://github.com/PathumSandeepa/iconfigly-infra) | Docker Compose stack, OpenBao bootstrap & release orchestration |
| [iconfigly-cli](https://github.com/PathumSandeepa/iconfigly-cli) | Cross-platform Go CLI (`iconfigly run` zero-disk injection) |
| [iconfigly-sdk-js](https://github.com/PathumSandeepa/iconfigly-sdk-js) | Zero-dependency Node.js / TypeScript SDK (`@iconfigly/sdk`) |
| [iconfigly-sdk-go](https://github.com/PathumSandeepa/iconfigly-sdk-go) | Zero-dependency Go SDK (`atomic.Pointer` snapshots) |
| [iconfigly-sdk-ja](https://github.com/PathumSandeepa/iconfigly-sdk-ja) | Java 21 client & Spring Boot 3.4 Starter SDK |
| [iconfigly-operator](https://github.com/PathumSandeepa/iconfigly-operator) | Kubernetes Operator (Phase 5) |

---

## License

MIT License.
