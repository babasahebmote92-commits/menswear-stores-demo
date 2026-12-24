import type { Metadata } from "next";
import { resolveDemoStore } from "@/lib/resolveStore";
import { buildStoreMetadata } from "@/lib/metadata";
import { HomeView } from "@/views/HomeView";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ storeSlug: string }>;
}): Promise<Metadata> {
  const { storeSlug } = await params;
  return buildStoreMetadata(resolveDemoStore(storeSlug));
}

export default async function DemoStoreHomePage({
  params,
}: {
  params: Promise<{ storeSlug: string }>;
}) {
  const { storeSlug } = await params;
  return <HomeView store={resolveDemoStore(storeSlug)} />;
}
