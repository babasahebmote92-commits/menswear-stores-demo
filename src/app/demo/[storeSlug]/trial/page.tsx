import type { Metadata } from "next";
import { resolveDemoStore } from "@/lib/resolveStore";
import { buildStoreMetadata } from "@/lib/metadata";
import { TrialView } from "@/views/TrialView";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ storeSlug: string }>;
}): Promise<Metadata> {
  const { storeSlug } = await params;
  return buildStoreMetadata(resolveDemoStore(storeSlug), "Trial");
}

export default async function DemoTrialPage({
  params,
}: {
  params: Promise<{ storeSlug: string }>;
}) {
  const { storeSlug } = await params;
  return <TrialView store={resolveDemoStore(storeSlug)} />;
}
