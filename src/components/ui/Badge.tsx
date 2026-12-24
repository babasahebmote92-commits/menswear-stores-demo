import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  tone?: "accent" | "subtle" | "maroon";
  className?: string;
}

export function Badge({ children, tone = "subtle", className = "" }: BadgeProps) {
  const styles =
    tone === "accent"
      ? "border-accent/50 bg-accent/10 text-accent"
      : tone === "maroon"
      ? "border-maroon bg-maroon/80 text-cream"
      : "border-border bg-surface/80 text-muted";

  return (
    <span
      className={`inline-flex items-center border px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] ${styles} ${className}`}
    >
      {children}
    </span>
  );
}
