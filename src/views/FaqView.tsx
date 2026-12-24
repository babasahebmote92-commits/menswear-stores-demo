import type { StoreConfig } from "@/config/stores/schema";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface FaqViewProps {
  store: StoreConfig;
}

export function FaqView({ store }: FaqViewProps) {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <Container>
        <SectionHeading
          eyebrow="Questions & Scope"
          title="Frequently Asked Questions"
          description="Clear answers on demo pricing, inquiries, trials, and verified store details."
        />

        <div className="mt-10 max-w-3xl divide-y divide-border border-y border-border">
          {store.faqs.map((item) => (
            <details
              key={item.id}
              className="group py-5"
            >
              <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 font-display text-xl font-medium text-ink transition-colors hover:text-accent sm:text-2xl">
                <span>{item.question}</span>
                <span
                  className="shrink-0 font-sans text-lg text-accent transition-transform group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 pr-8 text-sm leading-relaxed text-muted sm:text-[15px]">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
