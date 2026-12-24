import type { StoreConfig } from "@/config/stores/schema";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface AboutViewProps {
  store: StoreConfig;
}

export function AboutView({ store }: AboutViewProps) {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <Container>
        <SectionHeading
          eyebrow="Store Story"
          title={store.copy.aboutHeadline}
          description={store.copy.aboutSummary}
        />

        {store.copy.aboutHighlights.length > 0 ? (
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {store.copy.aboutHighlights.map((item) => (
              <div
                key={item.title}
                className="border border-border bg-surface/60 p-6 sm:p-7"
              >
                <h2 className="font-display text-2xl font-medium text-accent">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        ) : null}

        <div className="mt-12 border border-border-strong bg-surface/50 p-6 sm:p-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-accent">
            Verification Status
          </p>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {store.verificationFlags.notes.map((note) => (
              <li key={note} className="flex items-start gap-2.5">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  aria-hidden="true"
                />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
