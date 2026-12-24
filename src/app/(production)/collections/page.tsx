import { IS_DEMO_MODE } from "@/config/env";
import { getStoreConfig } from "@/config/stores";
import { resolveProductionStore } from "@/lib/resolveStore";
import { CollectionsView } from "@/views/CollectionsView";

function getActiveStore() {
  return IS_DEMO_MODE
    ? getStoreConfig("pk-mens-wear")
    : resolveProductionStore();
}

export default function ProductionCollectionsPage() {
  return <CollectionsView store={getActiveStore()} />;
}
