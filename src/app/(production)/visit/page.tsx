import { IS_DEMO_MODE } from "@/config/env";
import { getStoreConfig } from "@/config/stores";
import { resolveProductionStore } from "@/lib/resolveStore";
import { VisitView } from "@/views/VisitView";

export default function ProductionVisitPage() {
  const store = IS_DEMO_MODE
    ? getStoreConfig("pk-mens-wear")
    : resolveProductionStore();
  return <VisitView store={store} />;
}
