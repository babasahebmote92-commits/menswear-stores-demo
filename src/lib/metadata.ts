import type { Metadata } from "next";
import type { StoreConfig } from "@/config/stores/schema";

export function buildStoreMetadata(
  store: StoreConfig,
  pageTitle?: string,
  pageDescription?: string
): Metadata {
  const title = pageTitle ? `${pageTitle} | ${store.name}` : store.seo.title;
  return {
    title,
    description: pageDescription ?? store.seo.description,
    robots: store.status !== "live" ? { index: false, follow: false } : undefined,
  };
}
