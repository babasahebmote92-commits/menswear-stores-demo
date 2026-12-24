import type { StoreConfig } from "@/config/stores/schema";
import type { Product, ProductCategory } from "@/data/catalogs/schema";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  categories: ProductCategory[];
  store: StoreConfig;
}

export function ProductGrid({ products, categories, store }: ProductGridProps) {
  const categoryMap = new Map(categories.map((c) => [c.slug, c]));

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          category={categoryMap.get(product.categorySlug)}
          store={store}
        />
      ))}
    </div>
  );
}
