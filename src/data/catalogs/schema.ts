import type { StoreSlug } from "@/config/stores/schema";

export interface ProductCategory {
  slug: string;
  label: string;
  description: string;
  imageSrc: string | null;
  imageAlt: string;
}

export interface ProductImage {
  src: string;
  alt: string;
  aspectRatio: "3:4" | "4:5" | "1:1";
}

export interface Product {
  id: string;
  designCode: string;
  storeSlug: StoreSlug;
  slug: string;
  name: string;
  categorySlug: string;
  occasionSlugs: string[];
  subtitle: string;
  description: string;

  /** Strictly nullable: NEVER invent a price. */
  price: number | null;
  currency: "INR";
  /** Must be true whenever price !== null. */
  priceVerified: boolean;

  fabric: string | null;
  fit: string | null;
  care: string | null;
  colorway: string | null;
  /** Keep empty [] when store has not confirmed available size runs. */
  availableSizes: string[];

  images: ProductImage[];
  featured: boolean;
  isDemoPlaceholder: boolean;

  /*
   * Intentionally excluded from v1 schema (anti-fabrication lock):
   * - rating / reviewCount
   * - stockCount / inStock / urgency badges
   * - compareAtPrice / discountPercent / offerText
   */
}
