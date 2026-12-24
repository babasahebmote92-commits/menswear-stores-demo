import type { Metadata } from "next";
import { resolveDemoStore } from "@/lib/resolveStore";
import { buildStoreMetadata } from "@/lib/metadata";
import { AboutView } from "@/views/AboutView";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ storeSlug: string }>;
}): Promise<Metadata> {
  const { storeSlug } = await params;
  return buildStoreMetadata(resolveDemoStore(storeSlug), "About");
}

export default async function DemoAboutPage({
  params,
}: {
  params: Promise<{ storeSlug: string }>;
}) {
  const { storeSlug } = await params;
  return <AboutView store={resolveDemoStore(storeSlug)} />;
}
