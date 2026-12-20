import type { SiteProfile } from "@/domain/site";
import { latestRelease } from "./facts";

const env = typeof process !== "undefined" ? process.env : undefined;
const consoleUrl = env?.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
const appVersion = (env?.NEXT_PUBLIC_APP_VERSION ?? latestRelease.version).replace(/^v/, "");

export const site: SiteProfile = {
  name: "iconfigly",
  title: "iconfigly | Open-source config and secrets platform",
  description:
    "A self-hosted platform built in Go and Next.js. Keep track of your services and shared resources across every environment, rotate OpenBao secrets, hand out short-lived database logins, deliver config to running apps through a CLI and JS, Go and Java SDKs, watch rollouts catch up, and keep a tamper-proof audit log.",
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
