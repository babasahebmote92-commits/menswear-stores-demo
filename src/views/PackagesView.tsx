import type { StoreConfig } from "@/config/stores/schema";
import { buildStoreHref } from "@/lib/routes";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { PriceDisplay } from "@/components/catalog/PriceDisplay";

interface PackagesViewProps {
  store: StoreConfig;
}

export function PackagesView({ store }: PackagesViewProps) {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <Container>
        <SectionHeading
          eyebrow="Styling Bundles"
          title="Packages"
          description="Concept wedding and occasion styling structures. Package inclusions and final pricing remain unverified until confirmed directly by the store."
        />

        <div className="mt-10">
          {store.packages.length > 0 ? (
            <div className="grid gap-6 lg:grid-cols-2">
              {store.packages.map((pkg) => (
                <article
                  key={pkg.id}
                  className="flex flex-col border border-border-strong bg-surface/70 p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone={pkg.status === "verified" ? "accent" : "maroon"}>
                      {pkg.status === "unverified"
                        ? "Unverified · Non-Live"
                        : pkg.status === "concept"
                        ? "Concept Outline"
                        : "Verified"}
                    </Badge>
                  </div>

                  <h2 className="mt-4 font-display text-3xl font-medium text-ink">
                    {pkg.title}
                  </h2>
                  <p className="mt-1.5 text-xs uppercase tracking-[0.18em] text-accent">
                    {pkg.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {pkg.description}
                  </p>

                  <div className="mt-6 border-y border-border py-4">
                    <PriceDisplay
                      price={pkg.price}
                      priceVerified={pkg.priceVerified}
                      store={store}
                      size="lg"
                    />
                  </div>

                  <ul className="mt-6 flex-1 space-y-2.5 text-sm text-ink/90">
                    {pkg.includedItems.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {pkg.notes ? (
                    <p className="mt-6 border-t border-border pt-4 text-xs leading-relaxed text-muted">
                      {pkg.notes}
                    </p>
                  ) : null}
                </article>
              ))}
            </div>
          ) : (
            <EmptyState
              eyebrow="Pending Confirmation"
              title="No published packages yet"
              description={`Packages for ${store.name} are not live until inclusions and pricing are verified by the store.`}
              actionHref={buildStoreHref(store.slug, "/collections")}
              actionLabel="Browse Collections"
            />
          )}
        </div>
      </Container>
    </section>
  );
}
