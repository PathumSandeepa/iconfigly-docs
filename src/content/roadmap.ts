import type { RoadmapPhase } from "@/domain/roadmap";

/**
 * ROADMAP: the single list of phases. One entry per phase, numbered 1..N with no gaps.
 *
 * To add a phase: append an entry here with status "planned".
 * To ship a phase: change its status to "live" AND add a matching release in ./release-notes.ts.
 * The roadmap page, release notes page and home page all read from this list.
 * See CONTENT.md at the repository root for the full checklist.
 */
export const roadmapPhases: readonly RoadmapPhase[] = [
  {
    phase: 1,
    title: "The foundation",
    summary:
      "A Go backend, a catalog of your services and resources across every environment, role-based access, and a tamper-proof audit log.",
    status: "live",
  },
  {
    phase: 2,
    title: "Safer changes",
    summary:
      "See what a change will touch before it ships. Versioned configs, approvals from more than one person, and temporary access that expires.",
    status: "live",
  },
  {
    phase: 3,
    title: "Secrets and short-lived access",
    summary:
      "Rotate secrets through OpenBao, hand out database logins that expire on their own, and keep passwords out of every log.",
    status: "live",
  },
  {
    phase: 4,
    title: "CLI and SDKs",
    summary:
      "Run services with the CLI or the Node.js, Go and Java SDKs, and watch every instance catch up to the latest config.",
    status: "live",
  },
  {
    phase: 5,
    title: "Kubernetes and Helm",
    summary: "Install with Helm, see what your cluster is running, and let the iconfigly operator keep it in line.",
    status: "planned",
  },
  {
    phase: 6,
    title: "Single sign-on and GitOps",
    summary: "Sign in with SAML or OIDC, sync with GitHub and Argo CD, and get notified in Slack or Teams.",
    status: "planned",
  },
  {
    phase: 7,
    title: "Production readiness",
    summary: "Metrics, tracing and Grafana dashboards, plus disaster recovery runbooks and load tests you can trust.",
    status: "planned",
  },
  {
    phase: 8,
    title: "Open-source launch",
    summary: "Multi-architecture container images, signed releases, a Helm registry and a demo you can try in the browser.",
    status: "planned",
  },
  {
    phase: 9,
    title: "Policies and incident mode",
    summary: "Write rules as code, schedule change freezes, and lock everything down with one click when things go wrong.",
    status: "planned",
  },
];
