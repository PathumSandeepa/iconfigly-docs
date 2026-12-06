"use client";

import { useId, useRef } from "react";
import { ArrowUpRight, CheckCircle2, GitBranch, Layers, Lock, ShieldCheck } from "lucide-react";
import { ensureGsapRegistered, gsap, REDUCED_MOTION_QUERY, useGSAP } from "@/lib/gsap";
import { AppLink } from "@/components/ui/app-link";

const TOPOLOGY_NODES = [
  {
    step: "01",
    title: "Service Catalog & Graph",
    eyebrow: "Topology",
    description:
      "Register microservices, datastores, and queues across DEV, QA, UAT, and PROD with explicit dependency edges.",
    href: "/docs#catalog-management",
    accentBorder: "hover:border-coral/50",
    badgeClass: "bg-coral/12 text-coral-hover border-coral/25",
    dotClass: "bg-coral",
    dark: false,
    items: [
      { label: "payments-api", meta: "PROD · Go 1.27" },
      { label: "postgres-core", meta: "v18 · uuidv7" },
      { label: "redis-session", meta: "Binding" },
    ],
  },
  {
    step: "02",
    title: "Scoped RBAC & Inheritance",
    eyebrow: "Governance",
    description:
      "Evaluate permissions hierarchically across organization, project, and environment scopes with zero drift.",
    href: "/docs#rbac-governance",
    accentBorder: "border-ink",
    badgeClass: "bg-hero-gradient text-white border-transparent",
    dotClass: "bg-magenta",
    dark: true,
    items: [
      { label: "Org · Platform", meta: "Admin Inherited" },
      { label: "Project · Checkout", meta: "Maintainer" },
      { label: "Env · PROD", meta: "Explicit Guard" },
    ],
  },
  {
    step: "03",
    title: "Tamper-Evident Audit Chain",
    eyebrow: "Verification",
    description:
      "Every mutation appends to a trigger-enforced SHA-256 hash chain so compliance checks are instant and provable.",
    href: "/docs#audit-trail",
    accentBorder: "hover:border-aqua/60",
    badgeClass: "bg-aqua/12 text-aqua-hover border-aqua/30",
    dotClass: "bg-aqua",
    dark: false,
    items: [
      { label: "secret.rotated", meta: "8f3c…a19e" },
      { label: "binding.updated", meta: "4d21…c0b4" },
      { label: "Chain Integrity", meta: "Verified" },
    ],
  },
] as const;

const METRICS = [
  { value: "4 Tiers", label: "DEV · QA · UAT · PROD", colorClass: "text-coral-hover" },
  { value: "3 Scopes", label: "Org → Project → Env", colorClass: "text-magenta" },
  { value: "SHA-256", label: "Cryptographic Audit Chain", colorClass: "text-aqua-hover" },
] as const;

export function ShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gradId = useId().replace(/:/g, "");

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (!sectionRef.current) return;

      const cards = Array.from(sectionRef.current.querySelectorAll<HTMLElement>("[data-topology-node]"));
      if (cards.length === 0) return;

      const mm = gsap.matchMedia();
      mm.add(REDUCED_MOTION_QUERY, () => {
        gsap.set(cards, { clearProps: "all" });
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          cards,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.12,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              end: "top 52%",
              scrub: 0.75,
            },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Unified control plane flow"
      className="relative w-full overflow-hidden border-y border-zinc-200/80 bg-zinc-50/70 py-16 md:py-24"
    >
      {/* Full-width background ribbon flow */}
      <svg
        aria-hidden
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-1/2 h-40 w-full -translate-y-1/2 opacity-35"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#f47463" />
            <stop offset="38%" stopColor="#df488e" />
            <stop offset="72%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <path
          d="M -40 96 C 240 16, 480 148, 720 76 C 960 4, 1200 144, 1480 56"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative z-10 mx-auto w-full max-w-[96rem] px-6 sm:px-10 lg:px-16">
        {/* Editorial Header Row */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-hero-gradient">
              Control Plane Blueprint
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Every service, scope, and audit proof in one connected plane.
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-6 border-t border-zinc-200/80 pt-5 lg:border-t-0 lg:pt-0">
            {METRICS.map((metric) => (
              <div key={metric.value} className="flex flex-col">
                <span className={`text-xl font-extrabold tracking-tight sm:text-2xl ${metric.colorClass}`}>
                  {metric.value}
                </span>
                <span className="mt-0.5 text-xs text-zinc-500">{metric.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Connected 3-Stage Architecture Pipeline */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {TOPOLOGY_NODES.map((node, index) => (
            <div
              key={node.step}
              data-topology-node
              className={`relative flex flex-col justify-between rounded-3xl border p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 md:p-8 ${
                node.dark
                  ? "border-ink bg-ink bg-dot-matrix-dark text-white shadow-md"
                  : `border-zinc-200/90 bg-white bg-dot-matrix text-ink ${node.accentBorder}`
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${node.badgeClass}`}
                  >
                    <span className={`size-1.5 rounded-full ${node.dark ? "bg-aqua" : node.dotClass}`} />
                    {node.step} · {node.eyebrow}
                  </span>

                  <AppLink
                    href={node.href}
                    aria-label={`Read ${node.title}`}
                    className={`inline-flex size-9 items-center justify-center rounded-full border transition-colors ${
                      node.dark
                        ? "border-white/20 bg-white/10 text-white hover:bg-white/20"
                        : "border-zinc-200 bg-white text-ink hover:border-magenta/40 hover:text-magenta"
                    }`}
                  >
                    <ArrowUpRight className="size-4" />
                  </AppLink>
                </div>

                <h3 className={`mt-5 text-xl font-bold tracking-tight ${node.dark ? "text-white" : "text-ink"}`}>
                  {node.title}
                </h3>
                <p className={`mt-2 text-sm leading-relaxed ${node.dark ? "text-zinc-300" : "text-zinc-600"}`}>
                  {node.description}
                </p>
              </div>

              <div
                className={`mt-6 flex flex-col gap-2 rounded-2xl p-4 ${
                  node.dark
                    ? "border border-white/10 bg-white/5"
                    : "border border-zinc-200/80 bg-zinc-50/90"
                }`}
              >
                {node.items.map((item, itemIdx) => (
                  <div
                    key={item.label}
                    className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs ${
                      node.dark
                        ? "bg-white/10 text-white"
                        : "bg-white text-ink shadow-2xs ring-1 ring-zinc-200/70"
                    }`}
                  >
                    <span className="flex items-center gap-2 font-medium">
                      {index === 0 && <Layers className="size-3.5 text-coral" />}
                      {index === 1 && <Lock className="size-3.5 text-magenta" />}
                      {index === 2 &&
                        (itemIdx === 2 ? (
                          <CheckCircle2 className="size-3.5 text-aqua" />
                        ) : (
                          <ShieldCheck className="size-3.5 text-aqua-hover" />
                        ))}
                      <span className="font-mono">{item.label}</span>
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-mono text-[11px] font-semibold ${
                        node.dark
                          ? "text-aqua"
                          : index === 0
                            ? "text-coral-hover"
                            : "text-aqua-hover"
                      }`}
                    >
                      {index === 0 && itemIdx === 0 && <GitBranch className="size-3" />}
                      {item.meta}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
