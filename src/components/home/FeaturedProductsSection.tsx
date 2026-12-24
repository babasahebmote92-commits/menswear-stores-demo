import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { StoreConfig } from "@/config/stores/schema";
import type { Product, ProductCategory } from "@/data/catalogs/schema";
import { buildStoreHref } from "@/lib/routes";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductGrid } from "@/components/catalog/ProductGrid";

interface FeaturedProductsSectionProps {
  store: StoreConfig;
  products: Product[];
  categories: ProductCategory[];
}

export function FeaturedProductsSection({
  store,
  products,
  categories,
}: FeaturedProductsSectionProps) {
  const featured = products.filter((p) => p.featured);
  if (featured.length === 0) return null;

  return (
    <section className="border-b border-border bg-canvas py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Concept Lookbook"
          title="Signature Designs"
          description="Select any piece to inspect styling details, save its design code, or confirm pricing directly with the store."
          action={
            <Link
              href={buildStoreHref(store.slug, "/collections")}
              className="inline-flex min-h-[44px] items-center gap-2 border border-border-strong px-5 text-[11px] font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <span>Full Catalog</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-10">
          <ProductGrid
            products={featured}
            categories={categories}
            store={store}
          />
        </div>
      </Container>
    </section>
  );
}
