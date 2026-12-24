import {
  DEFAULT_PRICE_FALLBACK,
  DEMO_BANNER_TEXT,
} from "../src/config/env";
import { ORDERED_STORES } from "../src/config/stores";
import type { StoreSlug } from "../src/config/stores/schema";
import { STORE_CATALOGS } from "../src/data/catalogs";

const FORBIDDEN_PRODUCT_KEYS = new Set([
  "rating",
  "ratings",
  "review",
  "reviews",
  "reviewCount",
  "starScore",
  "stock",
  "stockCount",
  "inStock",
  "discount",
  "discountPercent",
  "compareAtPrice",
  "offer",
  "offers",
  "offerText",
]);

const GLOBAL_BANNED_PHRASES = [
  "price on request",
  "only 1 left",
  "only 2 left",
  "only 3 left",
  "limited stock",
  "50% off",
];

/**
 * Per-store blocked claims kept strictly inside the build-time validator
 * so forbidden phrases are never serialized into client bundles or HTML.
 */
const STORE_BLOCKED_CLAIMS: Record<StoreSlug, string[]> = {
  "pk-mens-wear": [],
  "royal-ethnics": [
    "open 365 days",
    "365 days",
    "secondary phone",
    "8411888440",
    "+918411888440",
    "918411888440",
    "84118 88440",
  ],
  "elegance-mens-wear": [
    "rs 5,000",
    "rs. 5,000",
    "rs 5000",
    "₹5,000",
    "₹5000",
    "inr 5000",
    "5,000 package",
    "5000 package",
    "5,000",
    "5000",
    "14,999",
    "14999",
  ],
};

const errors: string[] = [];

function checkTextAgainstPhrases(
  label: string,
  text: string,
  phrases: string[]
) {
  const lower = text.toLowerCase();
  for (const phrase of phrases) {
    if (lower.includes(phrase.toLowerCase())) {
      errors.push(`[BLOCKED CLAIM] ${label} contains banned phrase "${phrase}".`);
    }
  }
}

for (const store of ORDERED_STORES) {
  const storeBlocked = STORE_BLOCKED_CLAIMS[store.slug] ?? [];

  if (store.demo.bannerText !== DEMO_BANNER_TEXT) {
    errors.push(
      `[COPY LOCK] ${store.slug} demo.bannerText must equal "${DEMO_BANNER_TEXT}".`
    );
  }
  if (store.copy.priceUnavailableLabel !== DEFAULT_PRICE_FALLBACK) {
    errors.push(
      `[COPY LOCK] ${store.slug} copy.priceUnavailableLabel must equal "${DEFAULT_PRICE_FALLBACK}".`
    );
  }

  if (store.contact.verifiedWhatsappPhone !== null) {
    if (!store.verificationFlags.phoneVerified) {
      errors.push(
        `[PHONE GUARD] ${store.slug} sets verifiedWhatsappPhone without verificationFlags.phoneVerified=true.`
      );
    }
    if (!/^\d{10,15}$/.test(store.contact.verifiedWhatsappPhone)) {
      errors.push(
        `[PHONE GUARD] ${store.slug} verifiedWhatsappPhone must contain digits only (10-15 digits).`
      );
    }
  }

  if (process.env.NEXT_PUBLIC_APP_MODE === "production") {
    for (const branch of store.branches) {
      if (!branch.verified) {
        errors.push(
          `[BRANCH GUARD] ${store.slug} branch "${branch.id}" is unverified in production mode.`
        );
      }
    }
  }

  for (const pkg of store.packages) {
    if (pkg.price !== null) {
      if (!pkg.priceVerified || !Number.isFinite(pkg.price) || pkg.price <= 0) {
        errors.push(
          `[PACKAGE GUARD] ${store.slug} package "${pkg.id}" has unverified/invalid price: ${String(pkg.price)}.`
        );
      }
      if (pkg.status === "unverified") {
        errors.push(
          `[PACKAGE GUARD] ${store.slug} package "${pkg.id}" cannot carry a numeric price while status="unverified".`
        );
      }
    }
  }

  // Validate ENTIRE serialized store object including verificationFlags.notes!
  checkTextAgainstPhrases(
    `store:${store.slug}`,
    JSON.stringify(store),
    [...GLOBAL_BANNED_PHRASES, ...storeBlocked]
  );

  const catalog = STORE_CATALOGS[store.slug];
  const categorySlugs = new Set<string>();
  for (const cat of catalog.categories) {
    if (categorySlugs.has(cat.slug)) {
      errors.push(
        `[CATALOG] Duplicate category slug "${cat.slug}" in ${store.slug}.`
      );
    }
    categorySlugs.add(cat.slug);
  }

  const productSlugs = new Set<string>();
  const designCodes = new Set<string>();
  for (const product of catalog.products) {
    if (productSlugs.has(product.slug)) {
      errors.push(
        `[CATALOG] Duplicate product slug "${product.slug}" in ${store.slug}.`
      );
    }
    productSlugs.add(product.slug);

    if (designCodes.has(product.designCode)) {
      errors.push(
        `[CATALOG] Duplicate designCode "${product.designCode}" in ${store.slug}.`
      );
    }
    designCodes.add(product.designCode);

    if (!categorySlugs.has(product.categorySlug)) {
      errors.push(
        `[CATALOG] Product "${product.slug}" references unknown category "${product.categorySlug}" in ${store.slug}.`
      );
    }

    if (product.price !== null) {
      if (
        !product.priceVerified ||
        !Number.isFinite(product.price) ||
        product.price <= 0
      ) {
        errors.push(
          `[PRICE GUARD] Product "${product.slug}" in ${store.slug} has unverified or invalid price.`
        );
      }
    }

    for (const key of Object.keys(product)) {
      if (FORBIDDEN_PRODUCT_KEYS.has(key)) {
        errors.push(
          `[SCHEMA GUARD] Forbidden key "${key}" found on product "${product.slug}" in ${store.slug}.`
        );
      }
    }

    checkTextAgainstPhrases(
      `product:${store.slug}/${product.slug}`,
      JSON.stringify(product),
      [...GLOBAL_BANNED_PHRASES, ...storeBlocked]
    );
  }
}

if (errors.length > 0) {
  console.error("Content validation FAILED:\n");
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(
  `Content validation PASSED for ${ORDERED_STORES.length} stores (${ORDERED_STORES.reduce(
    (sum, s) => sum + STORE_CATALOGS[s.slug].products.length,
    0
  )} catalog entries).`
);
