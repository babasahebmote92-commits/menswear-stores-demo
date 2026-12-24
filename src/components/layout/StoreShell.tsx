import type { ReactNode } from "react";
import { IS_DEMO_MODE } from "@/config/env";
import type { StoreConfig } from "@/config/stores/schema";
import { DemoBanner } from "@/components/demo/DemoBanner";
import { StoreThemeProvider } from "./StoreThemeProvider";
import { Header } from "./Header";
import { Footer } from "./Footer";

interface StoreShellProps {
  store: StoreConfig;
  children: ReactNode;
}

export function StoreShell({ store, children }: StoreShellProps) {
  const showBanner = IS_DEMO_MODE || store.status !== "live";

  return (
    <StoreThemeProvider store={store}>
      <div className="flex min-h-screen flex-col">
        {showBanner ? <DemoBanner text={store.demo.bannerText} /> : null}
        <Header store={store} />
        <main className="flex-1">{children}</main>
        <Footer store={store} />
      </div>
    </StoreThemeProvider>
  );
}
