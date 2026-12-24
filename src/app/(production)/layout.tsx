import type { ReactNode } from "react";
import { IS_DEMO_MODE } from "@/config/env";
import { getStoreConfig } from "@/config/stores";
import { resolveProductionStore } from "@/lib/resolveStore";
import { StoreShell } from "@/components/layout/StoreShell";

export default function ProductionLayout({
  children,
}: {
  children: ReactNode;
}) {
  if (IS_DEMO_MODE) {
    // Keep static demo builds safe when production group routes are bundled.
    const fallbackStore = getStoreConfig("pk-mens-wear");
    return <StoreShell store={fallbackStore}>{children}</StoreShell>;
  }
  const store = resolveProductionStore();
  return <StoreShell store={store}>{children}</StoreShell>;
}
