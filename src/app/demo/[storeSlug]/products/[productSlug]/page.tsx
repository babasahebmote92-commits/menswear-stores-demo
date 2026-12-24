import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IS_DEMO_MODE } from "@/config/env";
import { ALL_STORE_SLUGS } from "@/config/stores";
import {
  getCategoryBySlug,
  getProductBySlug,
  getStoreCatalog,
} from "@/data/catalogs";
import { resolveDemoStore } from "@/lib/resolveStore";
import { buildStoreMetadata } from "@/lib/metadata";
import { ProductDetailViewPage } from "@/views/ProductDetailViewPage";

export const dynamicParams = false;

export function generateStaticParams() {
  if (!IS_DEMO_MODE) return [];
  return ALL_STORE_SLUGS.flatMap((storeSlug) =>
    getStoreCatalog(storeSlug).products.map((product) => ({
      storeSlug,
      productSlug: product.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ storeSlug: string; productSlug: string }>;
}): Promise<Metadata> {
  const { storeSlug, productSlug } = await params;
  const store = resolveDemoStore(storeSlug);
  const product = getProductBySlug(store.slug, productSlug);
  return buildStoreMetadata(store, product?.name ?? "Design", product?.subtitle);
}

export default async function DemoProductPage({
  params,
}: {
  params: Promise<{ storeSlug: string; productSlug: string }>;
}) {
  const { storeSlug, productSlug } = await params;
  const store = resolveDemoStore(storeSlug);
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
