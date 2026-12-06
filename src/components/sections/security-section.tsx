import { CheckCircle2, KeyRound, Lock, ShieldAlert, ShieldCheck } from "lucide-react";

const SECURITY_LAYERS = [
  {
    layer: "01",
    title: "Argon2id + Revocable Sessions",
    tag: "HttpOnly · SameSite=Lax · CSRF",
    summary:
      "Browser sessions store only SHA-256 digests in PostgreSQL—allowing instant server-side revocation on role changes or offboarding.",
    icon: KeyRound,
    iconBg: "bg-signal text-white",
    tagClass: "border-signal/25 bg-signal/10 text-signal",
  },
  {
    layer: "02",
    title: "Scoped RBAC & Separation of Duties",
    tag: "approver != requester",
    summary:
      "authz.Can evaluates permissions down Org → Project → Env while Domain invariants forbid self-approval in governed environments.",
    icon: Lock,
    iconBg: "bg-amber text-ink",
    tagClass: "border-amber/35 bg-amber/15 text-amber-800",
  },
  {
    layer: "03",
    title: "AES-256-GCM + OpenBao Secret Refs",
    tag: "Zero Plaintext Secrets",
    summary:
      "Config versions never store raw passwords—credentials resolve via openbao:// URIs, and webhook keys encrypt with 12-byte nonces.",
    icon: ShieldAlert,
    iconBg: "bg-ice text-white",
    tagClass: "border-ice/25 bg-ice/10 text-ice",
  },
  {
    layer: "04",
    title: "Trigger-Locked SHA-256 Ledger",
    tag: "BEFORE UPDATE / DELETE",
    summary:
      "Database triggers block any UPDATE or DELETE on audit_logs while every row hashes the previous record's SHA-256 digest.",
    icon: ShieldCheck,
    iconBg: "bg-mint text-white",
    tagClass: "border-mint/30 bg-mint/12 text-mint-hover",
  },
] as const;

const THREAT_MITIGATIONS = [
  {
    threat: "XSS Token Exfiltration",
    defense: "Blocked via HttpOnly Cookies + SHA-256 Sessions",
  },
  {
    threat: "Unauthorized Prod Self-Merge",
    defense: "Blocked by Domain Separation-of-Duties Guard",
  },
  {
    threat: "Silent Audit Log Tampering",
    defense: "Blocked by PostgreSQL Append-Only Triggers",
  },
] as const;

const HASH_CHAIN_NODES = [
  { block: "Genesis", hash: "0000…0000" },
  { block: "#0416 · Binding", hash: "e91a…c03a" },
  { block: "#0417 · RBAC", hash: "4d21…91f7" },
  { block: "#0418 · Secret", hash: "8f3c…d20e" },
] as const;

export function SecuritySection() {
  return (
    <section
      id="security"
      aria-labelledby="security-heading"
      className="relative w-full scroll-mt-20 border-y border-zinc-200/80 bg-canvas py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Narrative + Threat Defense Matrix */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-mint-hover shadow-2xs">
                <span className="size-2 rounded-full bg-mint" />
                Zero-Trust Architecture
              </span>
              <h2
                id="security-heading"
                className="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
              >
                Security engineered into every byte, trigger, and boundary.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
                Built to run 100% inside your own network with zero external SaaS dependencies, constant-time token
                verification, and database-enforced immutability.
              </p>
            </div>

            {/* Threat Mitigation Rows */}
            <div className="flex flex-col gap-3">
              {THREAT_MITIGATIONS.map((item) => (
                <div
                  key={item.threat}
                  className="flex flex-col gap-1 rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-2xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                      Threat: {item.threat}
                    </span>
                    <CheckCircle2 className="size-4 shrink-0 text-mint" />
                  </div>
                  <span className="text-sm font-bold text-ink">{item.defense}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: 4-Layer Security Shield Stack + Live Chain Bar */}
          <div className="flex flex-col gap-5 rounded-[2rem] border border-zinc-200/90 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-ink">
                Defense-in-Depth Control Stack
              </span>
              <span className="rounded-full bg-mint/12 px-3 py-1 font-mono text-[11px] font-bold text-mint-hover">
                4 Active Layers
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {SECURITY_LAYERS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.layer}
                    className="flex flex-col justify-between gap-3 rounded-2xl border border-zinc-200/80 bg-canvas/70 p-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className={`inline-flex size-9 items-center justify-center rounded-xl ${item.iconBg}`}>
                          <Icon className="size-4.5" />
                        </span>
                        <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold ${item.tagClass}`}>
                          {item.tag}
                        </span>
                      </div>
                      <h3 className="mt-3 text-sm font-bold text-ink">{item.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">{item.summary}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Compact Dark Ledger Verification Bar */}
            <div className="rounded-2xl bg-ink p-4 text-white">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-amber">
                  Cryptographic Audit Chain
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-mint">
                  <ShieldCheck className="size-3.5" />
                  SHA256(prev || payload) Verified
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {HASH_CHAIN_NODES.map((node) => (
                  <div key={node.block} className="rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                    <div className="truncate text-[11px] font-bold text-white">{node.block}</div>
                    <div className="mt-0.5 font-mono text-[10px] text-amber">{node.hash}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
