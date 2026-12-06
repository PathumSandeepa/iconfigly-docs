"use client";

import { useRef } from "react";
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
    badgeClass: "bg-signal text-white border-transparent",
    dotClass: "bg-white",
    cardClass: "border-zinc-200/90 bg-white hover:border-signal/60 text-ink",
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
    badgeClass: "bg-amber-pill text-white border-transparent",
    dotClass: "bg-white",
    cardClass: "border-ink bg-ink bg-dot-matrix-dark text-white shadow-md",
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
    badgeClass: "border-mint/30 bg-mint/12 text-mint-hover",
    dotClass: "bg-mint",
    cardClass: "border-zinc-200/90 bg-sand/65 hover:border-ink/40 text-ink",
    dark: false,
    items: [
      { label: "secret.rotated", meta: "8f3c…a19e" },
      { label: "binding.updated", meta: "4d21…c0b4" },
      { label: "Chain Integrity", meta: "Verified" },
    ],
  },
] as const;

const METRICS = [
  { value: "4 Tiers", label: "DEV · QA · UAT · PROD", colorClass: "text-signal" },
  { value: "3 Scopes", label: "Org → Project → Env", colorClass: "text-ink" },
  { value: "SHA-256", label: "Cryptographic Audit Chain", colorClass: "text-mint-hover" },
] as const;

export function ShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);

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
      className="relative w-full overflow-hidden border-y border-zinc-200/80 bg-canvas py-16 md:py-24"
    >
      <div className="relative z-10 mx-auto w-full max-w-[96rem] px-6 sm:px-10 lg:px-16">
        {/* Balanced Left/Right Editorial Header Row */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-signal/25 bg-signal/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-signal">
              Control Plane Blueprint
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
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
              className={`relative flex flex-col justify-between rounded-[2rem] border p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 md:p-8 ${node.cardClass}`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-bold ${node.badgeClass}`}
                  >
                    <span className={`size-1.5 rounded-full ${node.dotClass}`} />
                    {node.step} · {node.eyebrow}
                  </span>

                  <AppLink
                    href={node.href}
                    aria-label={`Read ${node.title}`}
                    className={`inline-flex size-9 items-center justify-center rounded-full border transition-colors ${
                      node.dark
                        ? "border-white/20 bg-white/10 text-white hover:bg-signal"
                        : "border-zinc-200 bg-white text-ink hover:border-signal hover:bg-signal hover:text-white"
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
                    : "border border-zinc-200/80 bg-white/90"
                }`}
              >
                {node.items.map((item, itemIdx) => (
                  <div
                    key={item.label}
                    className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs ${
                      node.dark
                        ? "bg-white/10 text-white"
                        : "bg-canvas text-ink ring-1 ring-zinc-200/70"
                    }`}
                  >
                    <span className="flex items-center gap-2 font-medium">
                      {index === 0 && <Layers className="size-3.5 text-signal" />}
                      {index === 1 && <Lock className="size-3.5 text-amber" />}
                      {index === 2 &&
                        (itemIdx === 2 ? (
                          <CheckCircle2 className="size-3.5 text-mint" />
                        ) : (
                          <ShieldCheck className="size-3.5 text-ice" />
                        ))}
                      <span className="font-mono">{item.label}</span>
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-mono text-[11px] font-semibold ${
                        node.dark
                          ? "text-amber"
                          : index === 0
                            ? "text-signal"
                            : "text-mint-hover"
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
