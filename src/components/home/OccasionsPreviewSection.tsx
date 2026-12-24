import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { StoreConfig } from "@/config/stores/schema";
import { buildStoreHref } from "@/lib/routes";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface OccasionsPreviewSectionProps {
  store: StoreConfig;
}

export function OccasionsPreviewSection({
  store,
}: OccasionsPreviewSectionProps) {
  if (store.occasions.length === 0) return null;

  return (
    <section className="border-b border-border bg-canvas-alt py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Dress the Moment"
          title="Styled by Occasion"
          description="Plan each celebration with balanced fabric weight, collar structure, and colour harmony."
          action={
            <Link
              href={buildStoreHref(store.slug, "/occasions")}
              className="inline-flex min-h-[44px] items-center gap-2 border-b border-accent pb-1 text-[11px] font-medium uppercase tracking-[0.22em] text-accent transition-colors hover:text-accent-hover"
            >
              <span>All Occasions</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {store.occasions.map((occ) => (
            <Link
              key={occ.slug}
              href={buildStoreHref(
                store.slug,
                `/collections/${occ.recommendedCategorySlug}`
              )}
              className="group flex flex-col border border-border bg-surface/60 p-6 transition-colors hover:border-accent"
            >
              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-accent">
                {occ.subtitle}
              </p>
              <h3 className="mt-2 font-display text-2xl font-medium text-ink transition-colors group-hover:text-accent">
                {occ.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                {occ.description}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-ink/85 group-hover:text-accent">
                <span>Browse Edit</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
