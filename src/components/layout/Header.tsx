"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu } from "lucide-react";
import { IS_DEMO_MODE } from "@/config/env";
import type { StoreConfig } from "@/config/stores/schema";
import { buildStoreHref } from "@/lib/routes";
import { Container } from "@/components/ui/Container";
import { MobileNavDrawer } from "./MobileNavDrawer";

interface HeaderProps {
  store: StoreConfig;
}

export function Header({ store }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname() || "/";

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-canvas/92 backdrop-blur-md">
        <Container className="flex h-[72px] items-center justify-between gap-4">
          <Link
            href={buildStoreHref(store.slug, "")}
            className="group flex min-h-[44px] items-center gap-3"
          >
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center border font-display text-sm font-semibold tracking-[0.08em] transition-colors ${
                store.theme.mode === "light"
                  ? "border-accent bg-maroon text-[#FBF7F0] group-hover:bg-maroon/90"
                  : "border-accent/70 bg-maroon/40 text-accent group-hover:border-accent group-hover:bg-maroon/70"
              }`}
            >
              {store.shortName.slice(0, 2).toUpperCase()}
            </span>
            <span className="flex min-w-0 flex-col leading-none">
              <span className="truncate font-display text-lg font-medium tracking-[0.04em] text-ink sm:text-[21px]">
                {store.wordmark?.primary ?? store.name}
              </span>
              <span
                className={`mt-1 text-[9px] font-medium uppercase tracking-[0.24em] text-muted ${
                  store.wordmark ? "block" : "hidden sm:block"
                }`}
              >
                {store.wordmark?.sublabel ?? "Menswear Atelier"}
              </span>
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-4 lg:flex xl:gap-6"
          >
            {store.navigation.map((item) => {
              const href = buildStoreHref(store.slug, item.path);
              const isActive =
                pathname === href ||
                (item.path !== "" && pathname.startsWith(href));
              return (
                <Link
                  key={item.path}
                  href={href}
                  className={`relative py-2 text-[11px] font-medium uppercase tracking-[0.14em] xl:tracking-[0.17em] whitespace-nowrap transition-colors ${
                    isActive
                      ? "text-accent"
                      : "text-ink/85 hover:text-accent"
                  }`}
                >
                  {item.label}
                  {isActive ? (
                    <span
                      className="absolute right-0 bottom-0 left-0 h-px bg-accent"
                      aria-hidden="true"
                    />
                  ) : null}
                </Link>
              );
            })}
            {IS_DEMO_MODE ? (
              <Link
                href="/"
                className="ml-1 inline-flex min-h-[38px] items-center border border-border-strong px-3.5 text-[10px] font-medium uppercase tracking-[0.18em] text-accent whitespace-nowrap transition-colors hover:bg-accent hover:text-accent-ink"
              >
                All Stores
              </Link>
            ) : null}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-border text-ink transition-colors hover:border-accent hover:text-accent lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </Container>
      </header>

      <MobileNavDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        storeName={store.name}
        storeSlug={store.slug}
        navigation={store.navigation}
        showDemoHubLink={IS_DEMO_MODE}
      />
    </>
  );
}
