import { IS_DEMO_MODE } from "@/config/env";
import { getStoreConfig } from "@/config/stores";
import { resolveProductionStore } from "@/lib/resolveStore";
import { OccasionsView } from "@/views/OccasionsView";

export default function ProductionOccasionsPage() {
  const store = IS_DEMO_MODE
    ? getStoreConfig("pk-mens-wear")
    : resolveProductionStore();
  return <OccasionsView store={store} />;
}
