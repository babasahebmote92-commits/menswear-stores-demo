import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { StoreConfig } from "@/config/stores/schema";
import { withBasePath } from "@/lib/assetPath";

interface StorePreviewCardProps {
  store: StoreConfig;
}

export function StorePreviewCard({ store }: StorePreviewCardProps) {
  const isReady = store.status === "demo_ready" || store.status === "live";

  return (
    <Link
      href={`/demo/${store.slug}/`}
      className="group flex h-full flex-col overflow-hidden border border-border bg-surface transition-colors hover:border-accent"
    >
      <div
        className="relative aspect-[16/10] w-full overflow-hidden"
        style={{ backgroundColor: store.theme.palette.canvas }}
      >
        {store.media.heroImageSrc ? (
          <img
            src={withBasePath(store.media.heroImageSrc)}
            alt={store.media.heroImageAlt}
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full flex-col justify-end p-6">
            <p
              className="text-[10px] font-medium uppercase tracking-[0.22em]"
              style={{ color: store.theme.palette.accent }}
            >
              Theme Locked
            </p>
            <p
              className="mt-2 font-display text-2xl leading-tight sm:text-3xl"
              style={{ color: store.theme.palette.ink }}
            >
              {store.copy.heroHeadline}
            </p>
          </div>
        )}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 to-transparent"
          aria-hidden="true"
        />
        <span className="absolute top-3 left-3 border border-accent/60 bg-black/70 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-accent">
          {isReady ? `0${store.buildOrder} · Ready for Review` : `0${store.buildOrder} · M${store.buildOrder + 1} Shell`}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h2 className="font-display text-2xl font-medium text-ink">
            {store.name}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {store.copy.heroHeadline}
          </p>
          <div className="mt-4 flex items-center gap-2">
            {[
              store.theme.palette.canvas,
              store.theme.palette.maroon,
              store.theme.palette.accent,
              store.theme.palette.cream,
            ].map((swatch, idx) => (
              <span
                key={`${store.slug}-swatch-${idx}`}
                className="h-4 w-4 rounded-full border border-white/20"
                style={{ backgroundColor: swatch }}
                title={swatch}
              />
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs font-medium uppercase tracking-[0.2em] text-accent">
          <span>{isReady ? "Open Master Template" : "View Locked Shell"}</span>
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </div>
      </div>
    </Link>
  );
}
