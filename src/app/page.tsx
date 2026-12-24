import type { Metadata } from "next";
import { IS_DEMO_MODE } from "@/config/env";
import { ORDERED_STORES } from "@/config/stores";
import { buildStoreMetadata } from "@/lib/metadata";
import { resolveProductionStore } from "@/lib/resolveStore";
import { StoreShowcaseGrid } from "@/components/demo/StoreShowcaseGrid";
import { StoreShell } from "@/components/layout/StoreShell";
import { HomeView } from "@/views/HomeView";

export function generateMetadata(): Metadata {
  if (IS_DEMO_MODE) {
    return {
      title: "Menswear Storefront Showcase",
      description:
        "Concept demo showcase for PK Mens Wear, Royal Ethnics, and Elegance Men's Wear by Yash Kapoor.",
      robots: { index: false, follow: false },
    };
  }
  return buildStoreMetadata(resolveProductionStore());
}

export default function RootPage() {
  if (IS_DEMO_MODE) {
    return <StoreShowcaseGrid stores={ORDERED_STORES} />;
  }

  const store = resolveProductionStore();
  return (
    <StoreShell store={store}>
      <HomeView store={store} />
    </StoreShell>
  );
}
