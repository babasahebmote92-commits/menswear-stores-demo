import Link from "next/link";
import type { StoreSlug } from "@/config/stores/schema";
import type { ProductCategory } from "@/data/catalogs/schema";
import { buildStoreHref } from "@/lib/routes";

interface CategoryFilterBarProps {
  storeSlug: StoreSlug;
  categories: ProductCategory[];
  activeCategorySlug?: string;
}

export function CategoryFilterBar({
  storeSlug,
  categories,
  activeCategorySlug,
}: CategoryFilterBarProps) {
  const isAll = !activeCategorySlug;

  return (
    <div
      className="flex flex-wrap items-center gap-2.5 border-y border-border py-4"
      role="navigation"
      aria-label="Filter collection by category"
    >
      <Link
        href={buildStoreHref(storeSlug, "/collections")}
        className={`inline-flex min-h-[44px] items-center border px-4 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
          isAll
            ? "border-accent bg-accent text-accent-ink"
            : "border-border text-ink/85 hover:border-accent hover:text-accent"
        }`}
      >
        All Designs
      </Link>
      {categories.map((category) => {
        const isActive = activeCategorySlug === category.slug;
        return (
          <Link
            key={category.slug}
            href={buildStoreHref(storeSlug, `/collections/${category.slug}`)}
            className={`inline-flex min-h-[44px] items-center border px-4 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
              isActive
                ? "border-accent bg-accent text-accent-ink"
                : "border-border text-ink/85 hover:border-accent hover:text-accent"
            }`}
          >
            {category.label}
          </Link>
        );
      })}
    </div>
  );
}
