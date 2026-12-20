import { CheckCircle2, KeyRound, Lock, ShieldAlert, ShieldCheck } from "lucide-react";

const SECURITY_LAYERS = [
  {
    layer: "01",
    title: "Argon2id & Revocable Sessions",
    tag: "HttpOnly / SameSite=Lax / CSRF",
    summary:
      "Browser sessions store only SHA-256 digests in PostgreSQL, allowing instant server-side revocation on role changes or offboarding.",
    icon: KeyRound,
    iconBg: "bg-studio-cyan text-ink",
    tagClass: "border-studio-cyan/30 bg-studio-cyan/10 text-studio-cyan",
  },
  {
    layer: "02",
    title: "Scoped RBAC & Break-Glass Review",
    tag: "approver != requester",
    summary:
      "authz.Can checks permissions down Org -> Project -> Env. Emergency Break-Glass caps access at 60m, fires CRITICAL alerts, and requires peer sign-off.",
    icon: Lock,
    iconBg: "bg-studio-orchid text-ink",
    tagClass: "border-studio-orchid/30 bg-studio-orchid/10 text-studio-orchid",
  },
  {
    layer: "03",
    title: "OpenBao Leases & Zero-Disk CLI",
    tag: "0600 PAT / os/exec Memory",
    summary:
      "OpenBao rotates KV v2 secrets and issues ephemeral SQL roles, SecretString masks logs, and iconfigly run injects secrets into child memory with zero .env files on disk.",
    icon: ShieldAlert,
    iconBg: "bg-studio-coral text-ink",
    tagClass: "border-studio-coral/30 bg-studio-coral/10 text-studio-coral",
  },
  {
    layer: "04",
    title: "Trigger-Locked SHA-256 Ledger",
    tag: "BEFORE UPDATE / DELETE",
    summary:
      "Database triggers block any UPDATE or DELETE on audit_logs while every row hashes the previous record digest.",
    icon: ShieldCheck,
    iconBg: "bg-lime text-ink",
    tagClass: "border-lime/30 bg-lime/10 text-lime",
  },
] as const;

const THREAT_MITIGATIONS = [
  {
    threat: "Plaintext .env Files Committed to Git",
    defense: "Blocked by In-Memory iconfigly run Injection & 0600 PAT Store",
  },
  {
    threat: "Leaked Static DB Passwords",
    defense: "Replaced by Ephemeral OpenBao SQL Leases Dropped on Expiry",
  },
  {
    threat: "Accidental Secret Logging",
    defense: "Blocked at Type Level by redact.SecretString & SanitizeMap",
  },
  {
    threat: "Silent Audit Log Tampering",
    defense: "Blocked by PostgreSQL Append-Only Triggers & SHA-256 Chains",
  },
] as const;

const HASH_CHAIN_NODES = [
  { block: "Genesis", hash: "0000...0000" },
  { block: "#0417 Lease", hash: "e91a...c03a" },
  { block: "#0418 Rotate", hash: "4d21...91f7" },
  { block: "#0419 Bundle", hash: "8f3c...d20e" },
] as const;

export function SecuritySection() {
  return (
    <section
      id="security"
      aria-labelledby="security-heading"
      className="relative w-full scroll-mt-20 border-t border-hairline/70 bg-charcoal py-20 text-white md:py-28"
    >
      <div className="mx-auto w-full max-w-[90rem] px-6 sm:px-10 lg:px-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-2 rounded-[6px] border border-lime/30 bg-lime/10 px-3 py-1 font-mono text-xs font-semibold text-lime">
                <span className="size-1.5 rounded-full bg-lime" />
                Zero-Trust Architecture
              </span>
              <h2
                id="security-heading"
                className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-[-0.025em] text-white sm:text-5xl"
              >
                Security built into every{" "}
                <span className="italic font-semibold text-lime">type, lease, and trigger.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#C4C4C4] sm:text-base">
                Runs inside your own network with zero external SaaS dependencies, OpenBao dynamic credentials,
                constant-time token checks, and database-enforced audit immutability.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {THREAT_MITIGATIONS.map((item) => (
                <div
                  key={item.threat}
                  className="flex flex-col gap-1 rounded-[16px] border border-hairline bg-elevated p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
                      Threat: {item.threat}
                    </span>
                    <CheckCircle2 className="size-4 shrink-0 text-lime" />
                  </div>
                  <span className="text-sm font-semibold text-white">{item.defense}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-5 rounded-[20px] border border-white/15 bg-elevated p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#ECECEC]">
                Defense-in-Depth Control Stack
              </span>
              <span className="rounded-[6px] bg-lime/15 px-3 py-1 font-mono text-[11px] font-semibold text-lime">
                4 Active Layers
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {SECURITY_LAYERS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.layer}
                    className="flex flex-col justify-between gap-3 rounded-[16px] border border-hairline bg-void/65 p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className={`inline-flex size-9 items-center justify-center rounded-[10px] ${item.iconBg}`}>
                          <Icon className="size-4" />
                        </span>
                        <span className={`rounded-[6px] border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${item.tagClass}`}>
                          {item.tag}
                        </span>
                      </div>
                      <h3 className="mt-3.5 text-base font-semibold text-white">{item.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#C4C4C4]">{item.summary}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-[16px] border border-hairline bg-void p-4 text-white">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-studio-coral">
                  Cryptographic Audit Chain
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-lime">
                  <ShieldCheck className="size-3.5" />
                  SHA256(prev || payload) Verified
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {HASH_CHAIN_NODES.map((node) => (
                  <div key={node.block} className="rounded-[10px] border border-hairline bg-elevated px-3 py-2.5">
                    <div className="truncate text-[11px] font-semibold text-white">{node.block}</div>
                    <div className="mt-0.5 font-mono text-[10px] text-lime">{node.hash}</div>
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
