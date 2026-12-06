import { KeyRound, Lock, ShieldAlert, ShieldCheck } from "lucide-react";

const SECURITY_PILLARS = [
  {
    step: "01",
    title: "Argon2id + Revocable Sessions",
    badge: "HttpOnly · SameSite=Lax · CSRF",
    summary:
      "Browser sessions store only SHA-256 digests in PostgreSQL—allowing instant server-side revocation the moment a team member changes roles.",
    icon: KeyRound,
    toneClass: "bg-signal text-white",
    badgeClass: "border-signal/30 bg-signal/15 text-signal",
  },
  {
    step: "02",
    title: "Scoped RBAC & Separation of Duties",
    badge: "approver != requester",
    summary:
      "authz.Can evaluates permissions down the Org → Project → Env tree while Domain invariants block self-approval in governed production environments.",
    icon: Lock,
    toneClass: "bg-amber text-ink",
    badgeClass: "border-amber/30 bg-amber/15 text-amber",
  },
  {
    step: "03",
    title: "AES-256-GCM + OpenBao Secret Pointers",
    badge: "Zero Plaintext Secrets",
    summary:
      "Config versions never hold raw passwords—sensitive credentials resolve via openbao:// URI pointers, and webhook keys use AES-256-GCM 12-byte nonces.",
    icon: ShieldAlert,
    toneClass: "bg-ice text-white",
    badgeClass: "border-ice/30 bg-ice/15 text-ice",
  },
  {
    step: "04",
    title: "PostgreSQL Trigger-Locked SHA-256 Ledger",
    badge: "BEFORE UPDATE / DELETE",
    summary:
      "Append-only database triggers reject any UPDATE or DELETE on audit_logs while every row hashes the previous record's SHA-256 digest.",
    icon: ShieldCheck,
    toneClass: "bg-mint text-ink",
    badgeClass: "border-mint/30 bg-mint/15 text-mint",
  },
] as const;

const HASH_CHAIN_NODES = [
  { block: "Genesis", hash: "0000…0000", state: "Root" },
  { block: "#0416 · Binding", hash: "e91a…c03a", state: "Chained" },
  { block: "#0417 · RBAC Grant", hash: "4d21…91f7", state: "Chained" },
  { block: "#0418 · Secret Ref", hash: "8f3c…d20e", state: "Verified" },
] as const;

export function SecuritySection() {
  return (
    <section
      id="security"
      aria-labelledby="security-heading"
      className="relative w-full scroll-mt-20 overflow-hidden bg-ink bg-dot-matrix-dark py-16 text-white md:py-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-0 size-80 rounded-full bg-signal/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 right-0 size-96 rounded-full bg-mint/10 blur-3xl"
      />

      <div className="relative z-10 w-full px-6 sm:px-10 lg:px-14 xl:px-20">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-mint">
              <span className="size-2 rounded-full bg-mint" />
              Zero-Trust Architecture
            </span>
            <h2 id="security-heading" className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Security engineered into every byte, trigger, and boundary.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-zinc-300">
            Built to run 100% inside your own network with zero external SaaS dependencies, constant-time token verification, and database-enforced immutability.
          </p>
        </div>

        {/* 4 Security Pillars */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SECURITY_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.step}
                className="flex flex-col justify-between rounded-[1.75rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xs transition-colors hover:border-white/25"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`inline-flex size-10 items-center justify-center rounded-2xl ${pillar.toneClass}`}>
                      <Icon className="size-5" />
                    </span>
                    <span className={`rounded-full border px-2.5 py-1 font-mono text-[10px] font-bold ${pillar.badgeClass}`}>
                      {pillar.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold tracking-tight text-white">{pillar.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-300 sm:text-sm">{pillar.summary}</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[11px] text-zinc-400">
                  <span>LAYER {pillar.step}</span>
                  <span className="text-mint">ENFORCED</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Cryptographic Hash Chain Strip */}
        <div className="mt-8 rounded-[1.75rem] border border-white/10 bg-black/35 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-amber">
              Cryptographic Audit Chain Proof
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-mint/15 px-3 py-1 font-mono text-[11px] font-bold text-mint">
              <ShieldCheck className="size-3.5" />
              SHA256(prev_hash || payload) = Tamper-Evident
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {HASH_CHAIN_NODES.map((node, index) => (
              <div
                key={node.block}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
              >
                <div>
                  <div className="text-xs font-bold text-white">{node.block}</div>
                  <div className="mt-0.5 font-mono text-[11px] text-amber">{node.hash}</div>
                </div>
                <span className="font-mono text-[10px] font-bold text-mint">
                  {index < HASH_CHAIN_NODES.length - 1 ? `${node.state} →` : `✓ ${node.state}`}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
