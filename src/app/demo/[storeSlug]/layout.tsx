import type { ReactNode } from "react";
import { IS_DEMO_MODE } from "@/config/env";
import { ALL_STORE_SLUGS } from "@/config/stores";
import { resolveDemoStore } from "@/lib/resolveStore";
import { StoreShell } from "@/components/layout/StoreShell";

export const dynamicParams = false;

export function generateStaticParams() {
  if (!IS_DEMO_MODE) return [];
  return ALL_STORE_SLUGS.map((storeSlug) => ({ storeSlug }));
}

export default async function DemoStoreLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ storeSlug: string }>;
}) {
  const { storeSlug } = await params;
  const store = resolveDemoStore(storeSlug);
  return <StoreShell store={store}>{children}</StoreShell>;
}
