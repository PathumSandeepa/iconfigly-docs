import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Fraunces, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { VersionProvider } from "@/components/providers/version-provider";
import { assertContentIntegrity } from "@/content/validate";
import { site } from "@/content/site";
import { resolvePlatformVersion } from "@/lib/version";
import "./globals.css";

assertContentIntegrity();

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    siteName: site.name,
    type: "website",
  },
};

export default async function RootLayout({ children }: { readonly children: ReactNode }) {
  const { version } = await resolvePlatformVersion();

  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} scroll-smooth antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-void font-sans text-white antialiased selection:bg-lime selection:text-ink">
        <VersionProvider initialVersion={version}>{children}</VersionProvider>
        <Analytics />
      </body>
    </html>
  );
}
