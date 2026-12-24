import Link from "next/link";
import { IS_DEMO_MODE } from "@/config/env";
import type { StoreConfig } from "@/config/stores/schema";
import { buildStoreHref } from "@/lib/routes";
import { Container } from "@/components/ui/Container";

interface FooterProps {
  store: StoreConfig;
}

export function Footer({ store }: FooterProps) {
  const verifiedBranches = store.branches.filter((b) => b.verified);

  return (
    <footer className="border-t border-border bg-canvas-alt text-ink">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span
                className={`flex h-9 w-9 items-center justify-center border font-display text-sm font-semibold ${
                  store.theme.mode === "light"
                    ? "border-accent bg-maroon text-[#FBF7F0]"
                    : "border-accent/70 bg-maroon/40 text-accent"
                }`}
              >
                {store.shortName.slice(0, 2).toUpperCase()}
              </span>
              <span className="font-display text-2xl font-medium tracking-[0.03em]">
                {store.name}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {store.tagline}
            </p>
            {IS_DEMO_MODE ? (
              <p className="mt-4 max-w-sm border-l-2 border-accent/60 pl-3 text-xs leading-relaxed text-muted">
                {store.demo.bannerText}
              </p>
            ) : null}
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-accent">
              Explore
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 md:grid-cols-1">
              {store.navigation.map((item) => (
                <li key={item.path}>
                  <Link
                    href={buildStoreHref(store.slug, item.path)}
                    className="inline-flex min-h-[32px] items-center text-sm text-muted transition-colors hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-accent">
              Store Details
            </h3>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
              {verifiedBranches.length > 0 ? (
                verifiedBranches.map((branch) => (
                  <div key={branch.id}>
                    <p className="font-medium text-ink">{branch.label}</p>
                    <p>{branch.addressLine}</p>
                    <p>{branch.city}</p>
                    {branch.hours ? <p className="mt-1">{branch.hours}</p> : null}
                  </div>
                ))
              ) : (
                <p>{store.copy.branchPendingLabel}</p>
              )}

              {store.contact.verifiedPhoneDisplay ? (
                <p className="text-ink">
                  Phone: {store.contact.verifiedPhoneDisplay}
                </p>
              ) : (
                <p>{store.copy.contactUnavailableLabel}</p>
              )}

              {store.contact.verifiedInstagramHandle &&
              store.contact.verifiedInstagramUrl ? (
                <a
                  href={store.contact.verifiedInstagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-accent underline underline-offset-4 hover:text-accent-hover"
                >
                  {store.contact.verifiedInstagramHandle}
                </a>
              ) : null}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {store.name}. Concept storefront preview.</p>
          <p>Static v1 · No online payment, cart, login, or WhatsApp API.</p>
        </div>
      </Container>
    </footer>
  );
}
