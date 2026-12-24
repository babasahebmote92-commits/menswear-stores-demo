import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { StoreConfig } from "@/config/stores/schema";
import { buildStoreHref } from "@/lib/routes";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EmptyState } from "@/components/ui/EmptyState";

interface TrialViewProps {
  store: StoreConfig;
}

export function TrialView({ store }: TrialViewProps) {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <Container>
        <SectionHeading
          eyebrow="In-Store Fitting"
          title={store.copy.trialHeadline}
          description={store.copy.trialSummary}
        />

        <div className="mt-10">
          {store.copy.trialSteps.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-3">
              {store.copy.trialSteps.map((step) => (
                <div
                  key={step.step}
                  className="border border-border bg-surface/65 p-6 sm:p-7"
                >
                  <p className="font-display text-3xl text-accent">{step.step}</p>
                  <h2 className="mt-3 font-display text-2xl font-medium text-ink">
                    {step.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              eyebrow="Trial Guidance"
              title="In-store trial flow pending store details"
              description={store.copy.branchPendingLabel}
              actionHref={buildStoreHref(store.slug, "/visit")}
              actionLabel="Check Store Status"
            />
          )}
        </div>

        <div className="mt-12 border border-border-strong bg-surface/50 p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-2xl text-ink">
                Ready to shortlist designs?
              </h3>
              <p className="mt-1.5 text-sm text-muted">
                No online booking form or backend POST in v1 — copy design codes
                directly from any product page.
              </p>
            </div>
            <Link
              href={buildStoreHref(store.slug, "/collections")}
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 border border-accent bg-accent px-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-ink transition-colors hover:bg-accent-hover"
            >
              <span>Browse Collections</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
