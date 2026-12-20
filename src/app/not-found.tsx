import { ArrowLeft } from "lucide-react";
import { PageLayout } from "@/components/layout/page-layout";
import { AppLink } from "@/components/ui/app-link";

export default function NotFoundPage() {
  return (
    <PageLayout>
      <main className="flex flex-1 flex-col items-center justify-center gap-6 bg-void px-6 py-32 text-center text-white">
        <span className="rounded-[6px] border border-hairline bg-elevated px-3 py-1 font-mono text-xs font-semibold text-lime">
          404 &middot; NOT FOUND
        </span>
        <h1 className="font-display text-5xl font-bold tracking-tight md:text-7xl">
          Page not <span className="italic font-semibold text-lime">found.</span>
        </h1>
        <p className="max-w-md text-base text-[#C4C4C4]">
          The page you are looking for does not exist or has moved.
        </p>
        <AppLink
          href="/"
          className="inline-flex h-12 items-center gap-2 rounded-[12px] bg-lime px-6 text-sm font-medium text-ink transition-colors hover:bg-lime-hover"
        >
          <ArrowLeft className="size-4" />
          <span>Back Home</span>
        </AppLink>
      </main>
    </PageLayout>
  );
}
