import type { Metadata } from "next";
import { resolveDemoStore } from "@/lib/resolveStore";
import { buildStoreMetadata } from "@/lib/metadata";
import { VisitView } from "@/views/VisitView";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ storeSlug: string }>;
}): Promise<Metadata> {
  const { storeSlug } = await params;
  return buildStoreMetadata(resolveDemoStore(storeSlug), "Visit");
}

export default async function DemoVisitPage({
  params,
}: {
  params: Promise<{ storeSlug: string }>;
}) {
  const { storeSlug } = await params;
  return <VisitView store={resolveDemoStore(storeSlug)} />;
}
