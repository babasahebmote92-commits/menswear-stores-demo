import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { StoreConfig } from "@/config/stores/schema";
import { withBasePath } from "@/lib/assetPath";
import { buildStoreHref } from "@/lib/routes";
import { Container } from "@/components/ui/Container";

interface CraftsmanshipSectionProps {
  store: StoreConfig;
}

export function CraftsmanshipSection({ store }: CraftsmanshipSectionProps) {
  return (
    <section
      className={`border-b border-border py-16 sm:py-20 lg:py-24 ${
        store.theme.mode === "light"
          ? "bg-[linear-gradient(180deg,rgba(158,120,47,0.08)_0%,rgba(250,245,235,0)_100%)]"
          : "bg-[linear-gradient(180deg,rgba(94,23,33,0.16)_0%,rgba(12,10,9,0)_100%)]"
      }`}
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-border-strong bg-surface">
              {store.media.craftImageSrc ? (
                <img
                  src={withBasePath(store.media.craftImageSrc)}
                  alt={store.media.craftImageAlt}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center p-8 text-center text-xs uppercase tracking-[0.22em] text-muted">
                  Atelier detail image pending
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-accent/70" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-accent">
                {store.copy.craftEyebrow}
              </span>
            </div>
            <h2 className="font-display text-3xl font-medium leading-[1.12] text-ink sm:text-4xl lg:text-[2.75rem]">
              {store.copy.craftHeadline}
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-[15px]">
              {store.copy.craftBody}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 border-y border-border py-5">
              <div>
                <p className="font-display text-xl text-accent">Null-Safe Pricing</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Unconfirmed items always display &ldquo;{store.copy.priceUnavailableLabel}&rdquo;.
                </p>
              </div>
              <div>
                <p className="font-display text-xl text-accent">Verified Only</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  No fabricated ratings, stock counts, branches, or offers.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={buildStoreHref(store.slug, "/about")}
                className="inline-flex min-h-[46px] items-center gap-2 border border-border-strong px-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <span>Our Approach</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href={buildStoreHref(store.slug, "/packages")}
                className="inline-flex min-h-[46px] items-center border-b border-accent px-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent transition-colors hover:text-accent-hover"
              >
                View Concept Packages
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
