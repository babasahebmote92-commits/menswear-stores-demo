import { IS_DEMO_MODE } from "@/config/env";
import { getStoreConfig } from "@/config/stores";
import { resolveProductionStore } from "@/lib/resolveStore";
import { PackagesView } from "@/views/PackagesView";

export default function ProductionPackagesPage() {
  const store = IS_DEMO_MODE
    ? getStoreConfig("pk-mens-wear")
    : resolveProductionStore();
  return <PackagesView store={store} />;
}
