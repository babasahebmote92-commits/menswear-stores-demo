import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { StoreConfig } from "@/config/stores/schema";
import { withBasePath } from "@/lib/assetPath";
import { buildStoreHref } from "@/lib/routes";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EmptyState } from "@/components/ui/EmptyState";

interface OccasionsViewProps {
  store: StoreConfig;
}

export function OccasionsView({ store }: OccasionsViewProps) {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <Container>
        <SectionHeading
          eyebrow="Celebration Edit"
          title="Occasions"
          description="Explore curated silhouette pairings organized around weddings, receptions, sangeet nights, and festive gatherings."
        />

        <div className="mt-10">
          {store.occasions.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {store.occasions.map((occ) => (
                <Link
                  key={occ.slug}
                  href={buildStoreHref(
                    store.slug,
                    `/collections/${occ.recommendedCategorySlug}`
                  )}
                  className="group grid overflow-hidden border border-border bg-surface/60 transition-colors hover:border-accent sm:grid-cols-12"
                >
                  <div className="relative aspect-[4/3] sm:col-span-5 sm:aspect-auto sm:min-h-[260px]">
                    {occ.imageSrc ? (
                      <img
                        src={withBasePath(occ.imageSrc)}
                        alt={occ.imageAlt}
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    ) : null}
                  </div>
                  <div className="flex flex-col justify-between p-6 sm:col-span-7">
                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-accent">
                        {occ.subtitle}
                      </p>
                      <h2 className="mt-2 font-display text-2xl font-medium text-ink sm:text-3xl">
                        {occ.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        {occ.description}
                      </p>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
                      <span>View Recommended Edit</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <EmptyState
              eyebrow="Pending Milestone"
              title="Occasion guides coming soon"
              description={`Occasion edits for ${store.name} will be added in its scheduled milestone.`}
              actionHref={buildStoreHref(store.slug, "")}
              actionLabel="Back to Home"
            />
          )}
        </div>
      </Container>
    </section>
  );
}
