import type { Metadata } from "next";
import { resolveDemoStore } from "@/lib/resolveStore";
import { buildStoreMetadata } from "@/lib/metadata";
import { PackagesView } from "@/views/PackagesView";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ storeSlug: string }>;
}): Promise<Metadata> {
  const { storeSlug } = await params;
  return buildStoreMetadata(resolveDemoStore(storeSlug), "Packages");
}

export default async function DemoPackagesPage({
  params,
}: {
  params: Promise<{ storeSlug: string }>;
}) {
  const { storeSlug } = await params;
  return <PackagesView store={resolveDemoStore(storeSlug)} />;
}
