import { pkMensWearConfig } from "./pk-mens-wear";
import { royalEthnicsConfig } from "./royal-ethnics";
import { eleganceMensWearConfig } from "./elegance-mens-wear";
import type { StoreConfig, StoreSlug } from "./schema";

export const STORE_CONFIGS: Record<StoreSlug, StoreConfig> = {
  "pk-mens-wear": pkMensWearConfig,
  "royal-ethnics": royalEthnicsConfig,
  "elegance-mens-wear": eleganceMensWearConfig,
};

/** Strictly ordered by approved build sequence (1 -> 2 -> 3). */
export const ORDERED_STORES: StoreConfig[] = [
  pkMensWearConfig,
  royalEthnicsConfig,
  eleganceMensWearConfig,
];

export const ALL_STORE_SLUGS: StoreSlug[] = ORDERED_STORES.map((s) => s.slug);

export function isValidStoreSlug(slug: string): slug is StoreSlug {
  return slug in STORE_CONFIGS;
}

export function getStoreConfig(slug: StoreSlug): StoreConfig {
  return STORE_CONFIGS[slug];
}
