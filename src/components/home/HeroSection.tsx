import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { StoreConfig } from "@/config/stores/schema";
import { withBasePath } from "@/lib/assetPath";
import { buildStoreHref } from "@/lib/routes";
import { Container } from "@/components/ui/Container";

interface HeroSectionProps {
  store: StoreConfig;
}

export function HeroSection({ store }: HeroSectionProps) {
  const hasHeroImage = Boolean(store.media.heroImageSrc);
  const isLight = store.theme.mode === "light";

  return (
    <section className="relative overflow-hidden border-b border-border bg-canvas">
      {hasHeroImage ? (
        <div className="relative min-h-[600px] sm:min-h-[660px] lg:min-h-[760px] lg:max-h-[840px] flex items-end lg:items-center">
          <img
            src={withBasePath(store.media.heroImageSrc!)}
            alt={store.media.heroImageAlt}
            className="absolute inset-0 h-full w-full object-cover object-[76%_top] sm:object-[72%_center] lg:object-right"
          />
          {/* Rich directional gradient tailored for dark vs. luminous ivory light mode */}
          <div
            className={
              isLight
                ? "pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas via-canvas/88 to-canvas/25 lg:bg-gradient-to-r lg:from-canvas lg:via-canvas/90 lg:to-transparent"
                : "pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas via-canvas/75 to-canvas/20 lg:bg-gradient-to-r lg:from-canvas lg:via-canvas/82 lg:to-transparent"
            }
            aria-hidden="true"
          />
          <div
            className={
              isLight
                ? "pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_85%,rgba(182,142,64,0.12),transparent_48%)]"
                : "pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_80%,rgba(94,23,33,0.28),transparent_48%)]"
            }
            aria-hidden="true"
          />

          <Container className="relative z-10 py-14 sm:py-20 lg:py-28">
            <div className="max-w-2xl">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-10 bg-accent" aria-hidden="true" />
                <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-accent">
                  {store.copy.heroEyebrow}
                </span>
              </div>

              <h1
                className={`font-display text-[2.65rem] font-medium leading-[1.04] tracking-[-0.01em] sm:text-6xl lg:text-[4.6rem] ${
                  isLight ? "text-ink" : "text-cream"
                }`}
              >
                {store.copy.heroHeadline}
              </h1>

              <p
                className={`mt-5 max-w-xl text-sm leading-relaxed sm:text-base ${
                  isLight ? "text-ink/80" : "text-cream/82"
                }`}
              >
                {store.copy.heroSubcopy}
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <Link
                  href={buildStoreHref(
                    store.slug,
                    store.copy.primaryCtaPath ?? "/collections"
                  )}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 border border-accent bg-accent px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-ink transition-colors hover:bg-accent-hover"
                >
                  <span>{store.copy.primaryCtaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href={buildStoreHref(
                    store.slug,
                    store.copy.secondaryCtaPath ?? "/trial"
                  )}
                  className={`inline-flex min-h-[48px] items-center justify-center border px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] backdrop-blur-xs transition-colors hover:border-accent hover:text-accent ${
                    isLight
                      ? "border-maroon/35 bg-surface/85 text-ink"
                      : "border-cream/40 bg-black/35 text-cream"
                  }`}
                >
                  {store.copy.secondaryCtaLabel}
                </Link>
              </div>
            </div>
          </Container>
        </div>
      ) : (
        <div className="relative flex min-h-[460px] items-center py-20 sm:min-h-[540px] sm:py-28">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(197,160,89,0.14),transparent_55%)]"
            aria-hidden="true"
          />
          <Container className="relative z-10">
            <div className="max-w-3xl">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-10 bg-accent" aria-hidden="true" />
                <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-accent">
                  {store.copy.heroEyebrow}
                </span>
              </div>
              <h1 className="font-display text-4xl font-medium leading-[1.06] text-ink sm:text-6xl">
                {store.copy.heroHeadline}
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                {store.copy.heroSubcopy}
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={buildStoreHref(store.slug, "/collections")}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-accent bg-accent px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-ink transition-colors hover:bg-accent-hover"
                >
                  <span>{store.copy.primaryCtaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href={buildStoreHref(store.slug, "/packages")}
                  className="inline-flex min-h-[48px] items-center justify-center border border-border-strong px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  {store.copy.secondaryCtaLabel}
                </Link>
              </div>
            </div>
          </Container>
        </div>
      )}
    </section>
  );
}
