import { notFound } from "next/navigation";
import { IS_DEMO_MODE } from "@/config/env";
import { getStoreConfig } from "@/config/stores";
import { getCategoryBySlug, getStoreCatalog } from "@/data/catalogs";
import { resolveProductionStore } from "@/lib/resolveStore";
import { CollectionsView } from "@/views/CollectionsView";

export const dynamicParams = false;

export function generateStaticParams() {
  const store = IS_DEMO_MODE
    ? getStoreConfig("pk-mens-wear")
    : resolveProductionStore();
  return getStoreCatalog(store.slug).categories.map((c) => ({
    category: c.slug,
  }));
}

export default async function ProductionCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const store = IS_DEMO_MODE
    ? getStoreConfig("pk-mens-wear")
    : resolveProductionStore();
  if (!getCategoryBySlug(store.slug, category)) {
    notFound();
  }
  return <CollectionsView store={store} activeCategorySlug={category} />;
}
