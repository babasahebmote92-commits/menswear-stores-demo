import type { StoreSlug } from "@/config/stores/schema";
import { pkCategories, pkProducts } from "./pk-mens-wear";
import { royalCategories, royalProducts } from "./royal-ethnics";
import { eleganceCategories, eleganceProducts } from "./elegance-mens-wear";
import type { Product, ProductCategory } from "./schema";

export interface StoreCatalog {
  categories: ProductCategory[];
  products: Product[];
}

export const STORE_CATALOGS: Record<StoreSlug, StoreCatalog> = {
  "pk-mens-wear": {
    categories: pkCategories,
    products: pkProducts,
  },
  "royal-ethnics": {
    categories: royalCategories,
    products: royalProducts,
  },
  "elegance-mens-wear": {
    categories: eleganceCategories,
    products: eleganceProducts,
  },
};

export function getStoreCatalog(slug: StoreSlug): StoreCatalog {
  return STORE_CATALOGS[slug];
}

export function getProductBySlug(
  storeSlug: StoreSlug,
  productSlug: string
): Product | undefined {
  return STORE_CATALOGS[storeSlug].products.find((p) => p.slug === productSlug);
}

export function getCategoryBySlug(
  storeSlug: StoreSlug,
  categorySlug: string
): ProductCategory | undefined {
  return STORE_CATALOGS[storeSlug].categories.find((c) => c.slug === categorySlug);
}

export function getProductsByCategory(
  storeSlug: StoreSlug,
  categorySlug: string
): Product[] {
  return STORE_CATALOGS[storeSlug].products.filter(
    (p) => p.categorySlug === categorySlug
  );
}
