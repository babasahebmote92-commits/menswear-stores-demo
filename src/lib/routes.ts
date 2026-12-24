import { IS_DEMO_MODE } from "@/config/env";
import type { NavPath, StoreSlug } from "@/config/stores/schema";

export function buildStoreHref(
  storeSlug: StoreSlug,
  path: NavPath | `/collections/${string}` | `/products/${string}` = ""
): string {
  const normalized = path === "" ? "/" : path;
  if (IS_DEMO_MODE) {
    return normalized === "/"
      ? `/demo/${storeSlug}/`
      : `/demo/${storeSlug}${normalized}/`;
  }
  return normalized === "/" ? "/" : `${normalized}/`;
}
