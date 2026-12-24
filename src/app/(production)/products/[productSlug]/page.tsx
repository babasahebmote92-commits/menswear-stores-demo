import { notFound } from "next/navigation";
import { IS_DEMO_MODE } from "@/config/env";
import { getStoreConfig } from "@/config/stores";
import {
  getCategoryBySlug,
  getProductBySlug,
  getStoreCatalog,
} from "@/data/catalogs";
import { resolveProductionStore } from "@/lib/resolveStore";
import { ProductDetailViewPage } from "@/views/ProductDetailViewPage";

export const dynamicParams = false;

export function generateStaticParams() {
  const store = IS_DEMO_MODE
    ? getStoreConfig("pk-mens-wear")
    : resolveProductionStore();
  return getStoreCatalog(store.slug).products.map((p) => ({
    productSlug: p.slug,
  }));
}

export default async function ProductionProductPage({
  params,
}: {
  params: Promise<{ productSlug: string }>;
}) {
  const { productSlug } = await params;
  const store = IS_DEMO_MODE
    ? getStoreConfig("pk-mens-wear")
    : resolveProductionStore();
  const product = getProductBySlug(store.slug, productSlug);
  if (!product) notFound();
  const category = getCategoryBySlug(store.slug, product.categorySlug);
  return (
    <ProductDetailViewPage
      store={store}
      product={product}
      category={category}
    />
  );
}
