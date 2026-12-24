import type { StoreConfig } from "@/config/stores/schema";
import { getStoreCatalog } from "@/data/catalogs";
import { HeroSection } from "@/components/home/HeroSection";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { FeaturedProductsSection } from "@/components/home/FeaturedProductsSection";
import { CraftsmanshipSection } from "@/components/home/CraftsmanshipSection";
import { OccasionsPreviewSection } from "@/components/home/OccasionsPreviewSection";
import { VisitStoreCallout } from "@/components/home/VisitStoreCallout";

interface HomeViewProps {
  store: StoreConfig;
}

export function HomeView({ store }: HomeViewProps) {
  const catalog = getStoreCatalog(store.slug);

  return (
    <>
      <HeroSection store={store} />
      <CategoryGrid store={store} categories={catalog.categories} />
      <FeaturedProductsSection
        store={store}
        products={catalog.products}
        categories={catalog.categories}
      />
      <CraftsmanshipSection store={store} />
      <OccasionsPreviewSection store={store} />
      <VisitStoreCallout store={store} />
    </>
  );
}
