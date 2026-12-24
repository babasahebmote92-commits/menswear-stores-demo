"use client";

import { useState } from "react";
import type { ProductImage } from "@/data/catalogs/schema";
import { withBasePath } from "@/lib/assetPath";

interface ProductGalleryProps {
  images: ProductImage[];
  productName: string;
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = images[selectedIndex] ?? images[0];

  if (!current) {
    return (
      <div className="flex aspect-[3/4] items-center justify-center border border-border bg-surface text-xs uppercase tracking-[0.2em] text-muted">
        Lookbook visual pending
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="relative aspect-[3/4] w-full overflow-hidden border border-border bg-canvas-alt">
        <img
          src={withBasePath(current.src)}
          alt={current.alt || productName}
          className="h-full w-full object-cover object-top"
        />
      </div>

      {images.length > 1 ? (
        <div className="grid grid-cols-4 gap-3">
          {images.map((img, idx) => {
            const active = idx === selectedIndex;
            return (
              <button
                key={`${img.src}-${idx}`}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`View image ${idx + 1} of ${productName}`}
                aria-pressed={active}
                className={`relative aspect-[3/4] overflow-hidden border transition-colors ${
                  active
                    ? "border-accent"
                    : "border-border opacity-70 hover:opacity-100"
                }`}
              >
                <img
                  src={withBasePath(img.src)}
                  alt={img.alt}
                  className="h-full w-full object-cover object-top"
                />
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
