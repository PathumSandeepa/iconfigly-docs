import type { SiteProfile } from "@/domain/site";

const env = typeof process !== "undefined" ? process.env : undefined;
const consoleUrl = env?.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
const appVersion = (env?.NEXT_PUBLIC_APP_VERSION ?? "4.0.0").replace(/^v/, "");

export const site: SiteProfile = {
  name: "iconfigly",
  title: "iconfigly | Open-Source Developer Control Plane",
  description:
    "Self-hosted internal developer platform built in Go and Next.js. Map microservices and shared resources across environments, manage OpenBao secret rotations and dynamic SQL leases, deliver runtime bundles with ETag caching via CLI and polyglot SDKs (JS, Go, Java), track live rollout convergence, and verify mutations with a SHA-256 audit ledger.",
  version: appVersion,
  author: {
    name: "Pathum Sandeepa",
    role: "Core Platform Architect",
  },
  links: {
    console: consoleUrl,
    docs: "https://github.com/PathumSandeepa/iconfigly-docs",
    api: "https://github.com/PathumSandeepa/iconfigly-api",
    web: "https://github.com/PathumSandeepa/iconfigly-web",
    infra: "https://github.com/PathumSandeepa/iconfigly-infra",
    cli: "https://github.com/PathumSandeepa/iconfigly-cli",
    sdkJs: "https://github.com/PathumSandeepa/iconfigly-sdk-js",
    sdkGo: "https://github.com/PathumSandeepa/iconfigly-sdk-go",
    sdkJava: "https://github.com/PathumSandeepa/iconfigly-sdk-ja",
  },
};
