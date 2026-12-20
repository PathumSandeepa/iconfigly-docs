import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { site } from "@/content/site";
import { AppLink } from "@/components/ui/app-link";

interface SecurityNote {
  readonly title: string;
  readonly tag: string;
  readonly readTime: string;
  readonly href: string;
  readonly thumb: ReactNode;
}

const SCATTER = [
  { top: "12%", left: "10%", color: "bg-lime", rotate: "-rotate-6", size: "size-14" },
  { top: "18%", left: "46%", color: "bg-card-aqua", rotate: "rotate-3", size: "size-12" },
  { top: "10%", left: "78%", color: "bg-studio-orchid", rotate: "rotate-6", size: "size-14" },
  { top: "46%", left: "24%", color: "bg-studio-coral", rotate: "rotate-[10deg]", size: "size-16" },
  { top: "44%", left: "62%", color: "bg-card-pink", rotate: "-rotate-3", size: "size-14" },
  { top: "72%", left: "8%", color: "bg-cream", rotate: "rotate-3", size: "size-12" },
  { top: "74%", left: "44%", color: "bg-lime", rotate: "-rotate-[8deg]", size: "size-14" },
  { top: "70%", left: "80%", color: "bg-card-aqua", rotate: "rotate-6", size: "size-12" },
] as const;

const NOTES: readonly SecurityNote[] = [
  {
    title: "Sessions you can revoke in one click",
    tag: "Sessions",
    readTime: "3 min read",
    href: "/docs#getting-started",
    thumb: (
      <div className="flex h-full items-center justify-center bg-charcoal p-8 text-center">
        <p className="font-display text-5xl font-bold leading-[1.02] text-white sm:text-6xl">
          Signed out, <span className="italic text-lime">instantly.</span>
        </p>
      </div>
    ),
  },
  {
    title: "Emergency access needs a second person",
    tag: "Break-glass",
    readTime: "4 min read",
    href: "/docs#openbao-secrets",
    thumb: (
      <div className="flex h-full items-center justify-center bg-studio-coral p-8 text-center">
        <p className="font-display text-5xl font-bold leading-[1.02] text-ink sm:text-6xl">
          Two people, <span className="italic">one key.</span>
        </p>
      </div>
    ),
  },
  {
    title: "Secrets that never touch the disk",
    tag: "Secrets",
    readTime: "5 min read",
    href: "/docs#cli-sdks-fleet",
    thumb: (
      <div className="relative h-full bg-void">
        {SCATTER.map((tile, i) => (
          <span
            key={i}
            style={{ top: tile.top, left: tile.left }}
            className={`absolute rounded-[10px] ${tile.size} ${tile.color} ${tile.rotate}`}
          />
        ))}
      </div>
    ),
  },
];

const THREATS = [
  ["Plaintext .env files in Git", "Secrets are injected into memory"],
  ["Leaked static database passwords", "Logins expire on their own"],
  ["Accidental secret logging", "Passwords are scrubbed at the type level"],
  ["Silent audit tampering", "Rows are chained with SHA-256 and locked"],
] as const;

export function SecuritySection() {
  return (
    <section
      id="security"
      aria-labelledby="security-heading"
      className="relative w-full scroll-mt-20 bg-white py-28 text-void md:py-40"
    >
      <div className="mx-auto w-full max-w-[96rem] px-6 sm:px-10 lg:px-16">
        <span className="font-mono text-sm font-semibold uppercase tracking-[0.18em] text-[#505050]">Security</span>
        <h2
          id="security-heading"
          className="mt-6 max-w-5xl font-display text-5xl font-bold leading-[1.04] tracking-[-0.03em] text-void sm:text-7xl"
        >
          Built so mistakes can&apos;t leak secrets.
        </h2>
        <p className="mt-8 max-w-2xl text-xl leading-[1.7] text-[#373434]">
          iconfigly runs inside your own network, hands out short-lived credentials, and keeps its audit log safe from
          edits. Here is how.
        </p>

        <div className="mt-20 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {NOTES.map((note) => (
            <AppLink key={note.title} href={note.href} className="group flex flex-col">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[22px]">
                <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]">{note.thumb}</div>
              </div>
              <p className="mt-5 text-sm text-[#505050]">
                By {site.author.name}, {note.readTime}
              </p>
              <h3 className="mt-3 text-2xl leading-snug text-void">
                {note.title}
                <ArrowRight className="ml-2 inline size-5 align-[-2px] transition-transform duration-200 group-hover:translate-x-1" />
              </h3>
              <span className="mt-5 inline-flex w-fit rounded-[8px] border border-[#505050] px-3 py-1 text-sm text-[#373434]">
                {note.tag}
              </span>
            </AppLink>
          ))}
        </div>

        <div className="mt-28 border-t border-[#D8D8D8]">
          <div className="grid py-5 font-mono text-sm font-semibold uppercase tracking-[0.14em] text-[#505050] sm:grid-cols-2">
            <span>What could go wrong</span>
            <span className="hidden sm:block sm:text-right">How iconfigly handles it</span>
          </div>
          <ul className="divide-y divide-[#D8D8D8] border-t border-[#D8D8D8]">
            {THREATS.map(([threat, defense]) => (
              <li key={threat} className="grid gap-2 py-8 sm:grid-cols-2 sm:gap-10">
                <span className="text-xl text-[#505050]">{threat}</span>
                <span className="text-xl font-semibold text-void sm:text-right">{defense}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
