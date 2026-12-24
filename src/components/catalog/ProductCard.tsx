import Link from "next/link";
import type { StoreConfig } from "@/config/stores/schema";
import type { Product, ProductCategory } from "@/data/catalogs/schema";
import { withBasePath } from "@/lib/assetPath";
import { buildStoreHref } from "@/lib/routes";
import { PriceDisplay } from "./PriceDisplay";

interface ProductCardProps {
  product: Product;
  category?: ProductCategory;
  store: StoreConfig;
}

export function ProductCard({ product, category, store }: ProductCardProps) {
  const primaryImage = product.images[0];

  return (
    <Link
      href={buildStoreHref(store.slug, `/products/${product.slug}`)}
      className="group flex h-full flex-col border border-border bg-surface/50 transition-colors hover:border-border-strong"
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-canvas-alt">
        {primaryImage ? (
          <img
            src={withBasePath(primaryImage.src)}
            alt={primaryImage.alt}
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : null}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
          aria-hidden="true"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="border border-accent/45 bg-black/70 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.18em] text-cream backdrop-blur-xs">
            {product.designCode}
          </span>
        </div>
        {product.isDemoPlaceholder ? (
          <span className="absolute right-3 bottom-3 border border-white/20 bg-black/65 px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.2em] text-cream/85 backdrop-blur-xs">
            Sample Look
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          {category ? (
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
              {category.label}
            </p>
          ) : null}
          <h3 className="mt-1.5 font-display text-xl font-medium leading-snug text-ink transition-colors group-hover:text-accent sm:text-[22px]">
            {product.name}
          </h3>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-border/80 pt-3">
          <PriceDisplay
            price={product.price}
            priceVerified={product.priceVerified}
            store={store}
          />
          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted transition-colors group-hover:text-ink">
            View
          </span>
        </div>
      </div>
    </Link>
  );
}
