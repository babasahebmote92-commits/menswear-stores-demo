import type { StoreConfig } from "@/config/stores/schema";
import { DemoBanner } from "./DemoBanner";
import { StorePreviewCard } from "./StorePreviewCard";
import { Container } from "@/components/ui/Container";

interface StoreShowcaseGridProps {
  stores: StoreConfig[];
}

export function StoreShowcaseGrid({ stores }: StoreShowcaseGridProps) {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <DemoBanner />
      <main>
        <Container className="py-14 sm:py-20 lg:py-24">
          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-accent/70" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-accent">
                Multi-Store Menswear Showcase · v1
              </span>
            </div>
            <h1 className="font-display text-4xl font-medium leading-[1.08] tracking-[-0.01em] text-ink sm:text-5xl lg:text-6xl">
              Three Distinct Houses. One Static Codebase.
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              Built strictly in approved sequence on one shared static codebase.
              All three houses — PK Mens Wear (Milestone 2), Royal Ethnics
              (Milestone 3), and Elegance Men&apos;s Wear by Yash Kapoor
              (Milestone 4) — are now live in this concept showcase for 390px and
              1440px review.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {stores.map((store) => (
              <StorePreviewCard key={store.slug} store={store} />
            ))}
          </div>

          <div className="mt-14 border border-border bg-surface/60 p-6 sm:p-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-accent">
              Active v1 Scope Locks
            </p>
            <div className="mt-4 grid gap-4 text-xs leading-relaxed text-muted sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="font-medium text-ink">Zero Backend</p>
                <p className="mt-1">No database, no auth, no payment, no WhatsApp Business API.</p>
              </div>
              <div>
                <p className="font-medium text-ink">Nullable Pricing</p>
                <p className="mt-1">Unconfirmed prices display &ldquo;Price on WhatsApp&rdquo;.</p>
              </div>
              <div>
                <p className="font-medium text-ink">Anti-Fabrication Guards</p>
                <p className="mt-1">No invented stock counts, ratings, branches, or discounts.</p>
              </div>
              <div>
                <p className="font-medium text-ink">Shared Routes</p>
                <p className="mt-1">Collections, Occasions, Packages, Trial, FAQ, About, Visit.</p>
              </div>
            </div>
          </div>
        </Container>
      </main>
    </div>
  );
}
