import type { CSSProperties, ReactNode } from "react";
import type { StoreConfig } from "@/config/stores/schema";

interface StoreThemeProviderProps {
  store: StoreConfig;
  children: ReactNode;
}

export function StoreThemeProvider({
  store,
  children,
}: StoreThemeProviderProps) {
  const { palette } = store.theme;
  const themeVars = {
    "--store-canvas": palette.canvas,
    "--store-canvas-alt": palette.canvasAlt,
    "--store-surface": palette.surface,
    "--store-surface-elevated": palette.surfaceElevated,
    "--store-ink": palette.ink,
    "--store-muted": palette.muted,
    "--store-accent": palette.accent,
    "--store-accent-hover": palette.accentHover,
    "--store-accent-ink": palette.accentInk,
    "--store-maroon": palette.maroon,
    "--store-cream": palette.cream,
    "--store-border": palette.border,
    "--store-border-strong": palette.borderStrong,
  } as CSSProperties;

  return (
    <div
      style={themeVars}
      data-store-slug={store.slug}
      data-theme-mode={store.theme.mode}
      className="min-h-screen bg-canvas text-ink"
    >
      {children}
    </div>
  );
}
