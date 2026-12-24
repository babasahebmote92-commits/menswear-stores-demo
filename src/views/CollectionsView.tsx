import type { StoreConfig } from "@/config/stores/schema";
import { getStoreCatalog } from "@/data/catalogs";
import { buildStoreHref } from "@/lib/routes";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EmptyState } from "@/components/ui/EmptyState";
import { CategoryFilterBar } from "@/components/catalog/CategoryFilterBar";
import { ProductGrid } from "@/components/catalog/ProductGrid";

interface CollectionsViewProps {
  store: StoreConfig;
  activeCategorySlug?: string;
}

export function CollectionsView({
  store,
  activeCategorySlug,
}: CollectionsViewProps) {
  const catalog = getStoreCatalog(store.slug);
  const activeCategory = activeCategorySlug
    ? catalog.categories.find((c) => c.slug === activeCategorySlug)
    : undefined;

  const filteredProducts = activeCategorySlug
    ? catalog.products.filter((p) => p.categorySlug === activeCategorySlug)
    : catalog.products;

  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <Container>
        <SectionHeading
          eyebrow={activeCategory ? "Category Edit" : "Lookbook Catalog"}
          title={activeCategory ? activeCategory.label : "Collections"}
          description={
            activeCategory
              ? activeCategory.description
              : "Every design shows its unique reference code and nullable price status. No invented ratings, discounts, or stock counts."
          }
        />

        {catalog.categories.length > 0 ? (
          <div className="mt-8">
            <CategoryFilterBar
              storeSlug={store.slug}
              categories={catalog.categories}
              activeCategorySlug={activeCategorySlug}
            />
          </div>
        ) : null}

        <div className="mt-10">
          {filteredProducts.length > 0 ? (
            <ProductGrid
              products={filteredProducts}
              categories={catalog.categories}
              store={store}
            />
          ) : (
            <EmptyState
              eyebrow={`Milestone ${store.buildOrder + 1}`}
              title="Catalog coming after current milestone review"
              description={`${store.name} is currently configured as a locked theme shell. Products will be added once the preceding store template receives sign-off.`}
              actionHref={buildStoreHref(store.slug, "")}
              actionLabel="Back to Store Home"
            />
          )}
        </div>
      </Container>
    </section>
  );
}
