import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { StoreConfig } from "@/config/stores/schema";
import type { ProductCategory } from "@/data/catalogs/schema";
import { withBasePath } from "@/lib/assetPath";
import { buildStoreHref } from "@/lib/routes";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface CategoryGridProps {
  store: StoreConfig;
  categories: ProductCategory[];
}

export function CategoryGrid({ store, categories }: CategoryGridProps) {
  if (categories.length === 0) return null;

  return (
    <section className="border-b border-border bg-canvas-alt py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Curated Silhouettes"
          title="Explore by Category"
          description="Browse tailored occasionwear edits organized from ceremonial sherwanis to contemporary evening jackets."
          action={
            <Link
              href={buildStoreHref(store.slug, "/collections")}
              className="inline-flex min-h-[44px] items-center gap-2 border-b border-accent pb-1 text-[11px] font-medium uppercase tracking-[0.22em] text-accent transition-colors hover:text-accent-hover"
            >
              <span>View All Designs</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          }
        />

        <div
          className={`mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 ${
            categories.length % 4 === 0 ? "lg:grid-cols-4" : "lg:grid-cols-5"
          }`}
        >
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={buildStoreHref(store.slug, `/collections/${category.slug}`)}
              className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden border border-border bg-surface transition-colors hover:border-accent"
            >
              {category.imageSrc ? (
                <img
                  src={withBasePath(category.imageSrc)}
                  alt={category.imageAlt}
                  className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                />
              ) : null}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/88 via-black/30 to-transparent"
                aria-hidden="true"
              />
              <div className="relative z-10 p-5">
                <h3 className="font-display text-2xl font-medium text-cream transition-colors group-hover:text-accent">
                  {category.label}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-cream/75">
                  {category.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
