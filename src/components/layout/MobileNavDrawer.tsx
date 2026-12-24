"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import type { NavPath, StoreSlug } from "@/config/stores/schema";
import { buildStoreHref } from "@/lib/routes";

interface MobileNavDrawerProps {
  open: boolean;
  onClose: () => void;
  storeName: string;
  storeSlug: StoreSlug;
  navigation: Array<{ label: string; path: NavPath }>;
  showDemoHubLink: boolean;
}

export function MobileNavDrawer({
  open,
  onClose,
  storeName,
  storeSlug,
  navigation,
  showDemoHubLink,
}: MobileNavDrawerProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!mounted || !open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex justify-end lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label={`${storeName} navigation menu`}
    >
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />
      <nav className="relative flex h-full w-full max-w-[320px] flex-col justify-between border-l border-border-strong bg-canvas px-6 py-6 shadow-2xl">
        <div>
          <div className="flex items-center justify-between border-b border-border pb-5">
            <span className="font-display text-xl font-medium tracking-wide text-ink">
              {storeName}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="inline-flex h-11 w-11 items-center justify-center border border-border text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <ul className="mt-6 space-y-1">
            <li>
              <Link
                href={buildStoreHref(storeSlug, "")}
                onClick={onClose}
                className="flex min-h-[48px] items-center border-b border-border/50 text-xs font-medium uppercase tracking-[0.22em] text-ink transition-colors hover:text-accent"
              >
                Home
              </Link>
            </li>
            {navigation.map((item) => (
              <li key={item.path}>
                <Link
                  href={buildStoreHref(storeSlug, item.path)}
                  onClick={onClose}
                  className="flex min-h-[48px] items-center border-b border-border/50 text-xs font-medium uppercase tracking-[0.22em] text-ink transition-colors hover:text-accent"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-border pt-5">
          {showDemoHubLink ? (
            <Link
              href="/"
              onClick={onClose}
              className="flex min-h-[44px] w-full items-center justify-center border border-border-strong px-4 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-accent transition-colors hover:bg-accent hover:text-accent-ink"
            >
              All Demo Stores
            </Link>
          ) : null}
          <p className="mt-4 text-[11px] leading-relaxed text-muted">
            Prices, offers, and stock are confirmed directly with the store.
          </p>
        </div>
      </nav>
    </div>
  );
}
