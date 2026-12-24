import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { StoreConfig } from "@/config/stores/schema";
import type { Product, ProductCategory } from "@/data/catalogs/schema";
import { buildStoreHref } from "@/lib/routes";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { PriceDisplay } from "@/components/catalog/PriceDisplay";
import { ProductGallery } from "@/components/product/ProductGallery";
import { InquiryActionPanel } from "@/components/product/InquiryActionPanel";

interface ProductDetailViewPageProps {
  store: StoreConfig;
  product: Product;
  category?: ProductCategory;
}

export function ProductDetailViewPage({
  store,
  product,
  category,
}: ProductDetailViewPageProps) {
  const specs = [
    { label: "Design Code", value: product.designCode },
    { label: "Fabric", value: product.fabric },
    { label: "Fit", value: product.fit },
    { label: "Colorway", value: product.colorway },
    { label: "Care", value: product.care },
  ].filter((spec): spec is { label: string; value: string } => Boolean(spec.value));

  return (
    <section className="py-10 sm:py-14 lg:py-18">
      <Container>
        <div className="mb-8 flex flex-wrap items-center gap-3 text-xs text-muted">
          <Link
            href={buildStoreHref(store.slug, "/collections")}
            className="inline-flex min-h-[40px] items-center gap-2 uppercase tracking-[0.18em] text-accent transition-colors hover:text-accent-hover"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Collections</span>
          </Link>
          {category ? (
            <>
              <span aria-hidden="true">/</span>
              <Link
                href={buildStoreHref(store.slug, `/collections/${category.slug}`)}
                className="uppercase tracking-[0.18em] transition-colors hover:text-ink"
              >
                {category.label}
              </Link>
            </>
          ) : null}
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <ProductGallery
              images={product.images}
              productName={product.name}
            />
          </div>

          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              {category ? <Badge tone="accent">{category.label}</Badge> : null}
              {product.isDemoPlaceholder ? (
                <Badge tone="maroon">Concept Sample Look</Badge>
              ) : null}
            </div>

            <h1 className="mt-4 font-display text-3xl font-medium leading-[1.1] text-ink sm:text-4xl lg:text-[2.85rem]">
              {product.name}
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {product.subtitle}
            </p>

            <div className="mt-6 border-y border-border py-5">
              <PriceDisplay
                price={product.price}
                priceVerified={product.priceVerified}
                store={store}
                size="lg"
              />
            </div>

            <p className="mt-6 text-sm leading-relaxed text-ink/85 sm:text-[15px]">
              {product.description}
            </p>

            <div className="mt-7">
              <InquiryActionPanel
                store={store}
                designCode={product.designCode}
                productName={product.name}
              />
            </div>

            {product.availableSizes.length > 0 ? (
              <div className="mt-7 border-t border-border pt-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
                  Confirmed Sizes
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.availableSizes.map((size) => (
                    <span
                      key={size}
                      className="inline-flex min-h-[40px] min-w-[44px] items-center justify-center border border-border px-3 text-xs text-ink"
                    >
                      {size}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mt-6 text-xs leading-relaxed text-muted">
                Size availability is confirmed directly with the store (no live
                inventory count displayed in v1).
              </div>
            )}

            <dl className="mt-8 divide-y divide-border border-y border-border">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="grid grid-cols-3 gap-4 py-3.5 text-sm"
                >
                  <dt className="text-xs uppercase tracking-[0.18em] text-muted">
                    {spec.label}
                  </dt>
                  <dd className="col-span-2 text-ink">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
