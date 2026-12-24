import Link from "next/link";
import { DemoBanner } from "@/components/demo/DemoBanner";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <DemoBanner />
      <main className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.28em] text-accent">
          404 · Page Not Found
        </p>
        <h1 className="mt-4 font-display text-4xl font-medium tracking-tight sm:text-5xl">
          This page is not available
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
          The requested store route or design could not be found in this build.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-[44px] items-center justify-center border border-accent bg-accent px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent-ink transition-colors hover:bg-accent-hover"
        >
          Return Home
        </Link>
      </main>
    </div>
  );
}
