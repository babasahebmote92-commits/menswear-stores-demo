import Link from "next/link";
import { ArrowRight, MapPin, ShieldCheck } from "lucide-react";
import type { StoreConfig } from "@/config/stores/schema";
import { buildStoreHref } from "@/lib/routes";
import { Container } from "@/components/ui/Container";

interface VisitStoreCalloutProps {
  store: StoreConfig;
}

export function VisitStoreCallout({ store }: VisitStoreCalloutProps) {
  const verifiedBranches = store.branches.filter((b) => b.verified);

  return (
    <section className="bg-canvas py-16 sm:py-20 lg:py-24">
      <Container>
        <div
          className={`border border-border-strong p-7 sm:p-10 lg:p-14 ${
            store.theme.mode === "light"
              ? "bg-[linear-gradient(135deg,var(--store-surface)_0%,var(--store-canvas-alt)_100%)]"
              : "bg-[linear-gradient(135deg,var(--store-surface)_0%,rgba(94,23,33,0.3)_100%)]"
          }`}
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="mb-3 flex items-center gap-2.5 text-accent">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span className="text-[11px] font-medium uppercase tracking-[0.26em]">
                  Visit &amp; Trial Guidance
                </span>
              </div>
              <h2 className="font-display text-3xl font-medium leading-[1.12] text-ink sm:text-4xl">
                {store.copy.trialHeadline}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-[15px]">
                {verifiedBranches.length > 0
                  ? `${verifiedBranches[0]!.label} — ${verifiedBranches[0]!.addressLine}, ${verifiedBranches[0]!.city}.`
                  : store.copy.branchPendingLabel}
              </p>

              <div className="mt-5 flex items-start gap-2.5 text-xs leading-relaxed text-muted">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span>
                  Branch location, phone number, and primary social handle stay
                  marked unverified until formally confirmed by the store owner.
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
              <Link
                href={buildStoreHref(store.slug, "/trial")}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 border border-accent bg-accent px-7 text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-ink transition-colors hover:bg-accent-hover sm:w-auto lg:min-w-[230px]"
              >
                <span>How Trials Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={buildStoreHref(store.slug, "/visit")}
                className="inline-flex min-h-[48px] w-full items-center justify-center border border-border-strong px-7 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink transition-colors hover:border-accent hover:text-accent sm:w-auto lg:min-w-[230px]"
              >
                Store Info &amp; Status
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
