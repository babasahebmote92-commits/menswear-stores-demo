import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IS_DEMO_MODE } from "@/config/env";
import { ALL_STORE_SLUGS } from "@/config/stores";
import { getCategoryBySlug, getStoreCatalog } from "@/data/catalogs";
import { resolveDemoStore } from "@/lib/resolveStore";
import { buildStoreMetadata } from "@/lib/metadata";
import { CollectionsView } from "@/views/CollectionsView";

export const dynamicParams = false;

export function generateStaticParams() {
  if (!IS_DEMO_MODE) return [];
  return ALL_STORE_SLUGS.flatMap((storeSlug) =>
    getStoreCatalog(storeSlug).categories.map((cat) => ({
      storeSlug,
      category: cat.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ storeSlug: string; category: string }>;
}): Promise<Metadata> {
  const { storeSlug, category } = await params;
  const store = resolveDemoStore(storeSlug);
  const cat = getCategoryBySlug(store.slug, category);
  return buildStoreMetadata(store, cat?.label ?? "Collections", cat?.description);
}

export default async function DemoCategoryPage({
  params,
}: {
  params: Promise<{ storeSlug: string; category: string }>;
}) {
  const { storeSlug, category } = await params;
  const store = resolveDemoStore(storeSlug);
  if (!getCategoryBySlug(store.slug, category)) {
    notFound();
  }
  return <CollectionsView store={store} activeCategorySlug={category} />;
}
