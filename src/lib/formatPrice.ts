import { DEFAULT_PRICE_FALLBACK } from "@/config/env";
import type { StoreConfig } from "@/config/stores/schema";
import type { Product } from "@/data/catalogs/schema";

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatPrice(
  price: number | null,
  priceVerified: boolean,
  store?: Pick<StoreConfig, "copy">
): string {
  if (price !== null && priceVerified && Number.isFinite(price) && price > 0) {
    return inrFormatter.format(price);
  }
  return store?.copy.priceUnavailableLabel ?? DEFAULT_PRICE_FALLBACK;
}

export function formatProductPrice(
  product: Pick<Product, "price" | "priceVerified">,
  store: Pick<StoreConfig, "copy">
): string {
  return formatPrice(product.price, product.priceVerified, store);
}
