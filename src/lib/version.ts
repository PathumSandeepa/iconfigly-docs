import { site } from "@/content/site";

export interface PlatformVersionInfo {
  readonly version: string;
  readonly tag: string;
  readonly source: "api" | "github-release" | "github-tag" | "env";
}

const SEMVER_TAG_PATTERN = /^v?(\d+)\.(\d+)(?:\.(\d+))?(?:-([0-9A-Za-z.-]+))?$/;
const GITHUB_REPOS = [
  "PathumSandeepa/iconfigly-infra",
  "PathumSandeepa/iconfigly-docs",
] as const;

export function parseSemverTag(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  const match = SEMVER_TAG_PATTERN.exec(trimmed);
  if (!match) return null;
  const major = match[1];
  const minor = match[2];
  const patch = match[3] ?? "0";
  const prerelease = match[4] ? `-${match[4]}` : "";
  return `${major}.${minor}.${patch}${prerelease}`;
}

export function compareSemver(a: string, b: string): number {
  const ma = SEMVER_TAG_PATTERN.exec(a);
  const mb = SEMVER_TAG_PATTERN.exec(b);
  if (!ma || !mb) return 0;

  for (let i = 1; i <= 3; i++) {
    const diff = Number(ma[i] ?? 0) - Number(mb[i] ?? 0);
    if (diff !== 0) return diff;
  }

  const preA = ma[4] ?? "";
  const preB = mb[4] ?? "";
  if (preA === preB) return 0;
  if (!preA) return 1;
  if (!preB) return -1;
  return preA.localeCompare(preB);
}

function githubHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "iconfigly-docs",
  };
  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

async function resolveFromApi(): Promise<PlatformVersionInfo | null> {
  const apiUrl = process.env.API_URL?.trim();
  if (!apiUrl) return null;

  try {
    const res = await fetch(`${apiUrl.replace(/\/$/, "")}/health`, {
      cache: "no-store",
      signal: AbortSignal.timeout(1500),
    });
    if (!res.ok) return null;

    const payload = (await res.json()) as { version?: string };
    const normalized = parseSemverTag(payload.version);
    if (!normalized) return null;

    return {
      version: normalized,
      tag: `v${normalized}`,
      source: "api",
    };
  } catch {
    return null;
  }
}

async function resolveFromGitHubRepo(
  repo: string,
): Promise<PlatformVersionInfo | null> {
  const headers = githubHeaders();

  try {
    const releaseRes = await fetch(
      `https://api.github.com/repos/${repo}/releases/latest`,
      {
        headers,
        next: { revalidate: 60 },
        signal: AbortSignal.timeout(2500),
      },
    );
    if (releaseRes.ok) {
      const release = (await releaseRes.json()) as { tag_name?: string };
      const normalized = parseSemverTag(release.tag_name);
      if (normalized) {
        return {
          version: normalized,
          tag: release.tag_name?.trim() || `v${normalized}`,
          source: "github-release",
        };
      }
    }
  } catch {
    // Fall through to tags lookup.
  }

  try {
    const tagsRes = await fetch(
      `https://api.github.com/repos/${repo}/tags?per_page=30`,
      {
        headers,
        next: { revalidate: 60 },
        signal: AbortSignal.timeout(2500),
      },
    );
    if (!tagsRes.ok) return null;

    const tags = (await tagsRes.json()) as Array<{ name?: string }>;
    const candidates = tags
      .map((item) => ({
        tag: item.name?.trim() ?? "",
        version: parseSemverTag(item.name),
      }))
      .filter((item): item is { tag: string; version: string } => item.version !== null)
      .sort((a, b) => compareSemver(b.version, a.version));

    if (candidates.length > 0) {
      return {
        version: candidates[0].version,
        tag: candidates[0].tag,
        source: "github-tag",
      };
    }
  } catch {
    // Fall through to next repo or build env.
  }

  return null;
}

export async function resolvePlatformVersion(): Promise<PlatformVersionInfo> {
  const fromApi = await resolveFromApi();
  if (fromApi) return fromApi;

  for (const repo of GITHUB_REPOS) {
    const fromGitHub = await resolveFromGitHubRepo(repo);
    if (fromGitHub) return fromGitHub;
  }

  const fallback = site.version.replace(/^v/, "") || "1.0.0";
  return {
    version: fallback,
    tag: `v${fallback}`,
    source: "env",
  };
}
