import { IS_DEMO_MODE } from "@/config/env";
import { getStoreConfig } from "@/config/stores";
import { resolveProductionStore } from "@/lib/resolveStore";
import { AboutView } from "@/views/AboutView";

export default function ProductionAboutPage() {
  const store = IS_DEMO_MODE
    ? getStoreConfig("pk-mens-wear")
    : resolveProductionStore();
  return <AboutView store={store} />;
}
