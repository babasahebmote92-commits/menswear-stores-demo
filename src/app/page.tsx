import { IS_DEMO_MODE } from "@/config/env";
import { ORDERED_STORES } from "@/config/stores";
import { resolveProductionStore } from "@/lib/resolveStore";
import { StoreShowcaseGrid } from "@/components/demo/StoreShowcaseGrid";
import { StoreShell } from "@/components/layout/StoreShell";
import { HomeView } from "@/views/HomeView";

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
