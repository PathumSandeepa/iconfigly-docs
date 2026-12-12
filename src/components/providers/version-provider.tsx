"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { site } from "@/content/site";

const VersionContext = createContext<string>(site.version);

interface VersionProviderProps {
  readonly initialVersion?: string;
  readonly children: ReactNode;
}

export function VersionProvider({ initialVersion, children }: VersionProviderProps) {
  const fallback = (initialVersion || site.version || "1.0.0").replace(/^v/, "");
  const [version, setVersion] = useState<string>(fallback);

  useEffect(() => {
    let cancelled = false;

    async function syncVersion() {
      try {
        const res = await fetch("/api/version", { cache: "no-store" });
        if (!res.ok) return;
        const payload = (await res.json()) as { version?: string };
        const live = payload.version?.trim().replace(/^v/, "");
        if (!cancelled && live && live !== "dev") {
          setVersion(live);
        }
      } catch {
        // Keep initial resolved version.
      }
    }

    syncVersion();
    return () => {
      cancelled = true;
    };
  }, []);

  return <VersionContext.Provider value={version}>{children}</VersionContext.Provider>;
}

export function useAppVersion(): string {
  return useContext(VersionContext);
}
