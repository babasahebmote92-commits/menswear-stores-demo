export type AppMode = "demo" | "production";

export const APP_MODE: AppMode =
  process.env.NEXT_PUBLIC_APP_MODE === "production" ? "production" : "demo";

export const ACTIVE_STORE_SLUG = process.env.NEXT_PUBLIC_STORE_SLUG || "";

export const IS_DEMO_MODE = APP_MODE === "demo";

/** Exact locked M0 DemoBanner copy. Do not alter without owner sign-off. */
export const DEMO_BANNER_TEXT =
  "Concept demo. Prices, offers and stock to be confirmed by store.";

/** Exact locked M0 nullable price fallback. Do not alter without owner sign-off. */
export const DEFAULT_PRICE_FALLBACK = "Price on WhatsApp";
