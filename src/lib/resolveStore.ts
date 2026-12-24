import { notFound } from "next/navigation";
import { ACTIVE_STORE_SLUG, IS_DEMO_MODE } from "@/config/env";
import {
  ALL_STORE_SLUGS,
  getStoreConfig,
  isValidStoreSlug,
} from "@/config/stores";
import type { StoreConfig, StoreSlug } from "@/config/stores/schema";

export function resolveDemoStore(slug: string): StoreConfig {
  if (!IS_DEMO_MODE || !isValidStoreSlug(slug)) {
    notFound();
  }
  return getStoreConfig(slug);
}

export function resolveProductionStore(): StoreConfig {
  if (!isValidStoreSlug(ACTIVE_STORE_SLUG)) {
    throw new Error(
      `Invalid or missing NEXT_PUBLIC_STORE_SLUG="${ACTIVE_STORE_SLUG}". Expected one of: ${ALL_STORE_SLUGS.join(", ")}.`
    );
  }
  return getStoreConfig(ACTIVE_STORE_SLUG);
}

export function getActiveProductionSlug(): StoreSlug | null {
  return isValidStoreSlug(ACTIVE_STORE_SLUG) ? ACTIVE_STORE_SLUG : null;
}
