import { MapPin, Phone, ShieldAlert } from "lucide-react";
import type { StoreConfig } from "@/config/stores/schema";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InquiryActionPanel } from "@/components/product/InquiryActionPanel";

interface VisitViewProps {
  store: StoreConfig;
}

export function VisitView({ store }: VisitViewProps) {
  const verifiedBranches = store.branches.filter((b) => b.verified);

  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <Container>
        <SectionHeading
          eyebrow="Location & Contact"
          title={`Visit ${store.name}`}
          description="Only owner-verified branch addresses, opening hours, phone numbers, and social handles are published here."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="border border-border bg-surface/65 p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-accent">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em]">
                  Branch Details
                </h2>
              </div>

              {verifiedBranches.length > 0 ? (
                <div className="mt-5 space-y-5">
                  {verifiedBranches.map((branch) => (
                    <div
                      key={branch.id}
                      className="border-t border-border pt-4 first:border-t-0 first:pt-0"
                    >
                      <p className="font-display text-2xl text-ink">{branch.label}</p>
                      <p className="mt-1 text-sm text-muted">{branch.addressLine}</p>
                      <p className="text-sm text-muted">{branch.city}</p>
                      {branch.hours ? (
                        <p className="mt-2 text-xs uppercase tracking-[0.16em] text-accent">
                          Hours: {branch.hours}
                        </p>
                      ) : null}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {store.copy.branchPendingLabel}
                </p>
              )}
            </div>

            <div className="border border-border bg-surface/65 p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-accent">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em]">
                  Contact &amp; Social Handle
                </h2>
              </div>
              <div className="mt-4 space-y-2.5 text-sm text-muted">
                {store.contact.verifiedPhoneDisplay ? (
                  <p className="text-ink">
                    Phone: {store.contact.verifiedPhoneDisplay}
                  </p>
                ) : (
                  <p>{store.copy.contactUnavailableLabel}</p>
                )}

                {store.contact.verifiedInstagramHandle &&
                store.contact.verifiedInstagramUrl ? (
                  <p>
                    Instagram:{" "}
                    <a
                      href={store.contact.verifiedInstagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent underline underline-offset-4"
                    >
                      {store.contact.verifiedInstagramHandle}
                    </a>
                  </p>
                ) : (
                  <p>
                    Primary social handle pending owner confirmation (unverified).
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3 border border-border-strong bg-canvas-alt p-5 text-xs leading-relaxed text-muted">
              <ShieldAlert
                className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold uppercase tracking-[0.18em] text-ink">
                  Pending Verification Flags
                </p>
                <ul className="mt-2 space-y-1">
                  {store.verificationFlags.notes.map((note) => (
                    <li key={note}>• {note}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <InquiryActionPanel
              store={store}
              designCode={`${store.shortName.toUpperCase()}-GENERAL`}
              productName="General Store Inquiry"
              copyLabel="Copy store reference"
              copiedLabel="Copied store reference"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
