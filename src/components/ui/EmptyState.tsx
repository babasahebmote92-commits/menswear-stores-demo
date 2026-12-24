import Link from "next/link";
import type { ReactNode } from "react";

interface EmptyStateProps {
  eyebrow?: string;
  title: string;
  description: string;
  actionHref?: string;
  actionLabel?: string;
  children?: ReactNode;
}

export function EmptyState({
  eyebrow,
  title,
  description,
  actionHref,
  actionLabel,
  children,
}: EmptyStateProps) {
  return (
    <div className="border border-border bg-surface/60 px-6 py-12 text-center sm:px-10 sm:py-16">
      {eyebrow ? (
        <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-accent">
          {eyebrow}
        </p>
      ) : null}
      <h3 className="mt-3 font-display text-2xl font-medium text-ink sm:text-3xl">
        {title}
      </h3>
      <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted">
        {description}
      </p>
      {actionHref && actionLabel ? (
        <Link
          href={actionHref}
          className="mt-7 inline-flex min-h-[44px] items-center justify-center border border-accent bg-accent px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-ink transition-colors hover:bg-accent-hover"
        >
          {actionLabel}
        </Link>
      ) : null}
      {children}
    </div>
  );
}
