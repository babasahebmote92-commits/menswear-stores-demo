import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string | null;
  title: string;
  description?: string | null;
  align?: "left" | "center";
  action?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  action,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  return (
    <div
      className={`flex flex-col gap-5 ${
        isCenter
          ? "items-center text-center"
          : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={isCenter ? "max-w-2xl" : "max-w-2xl"}>
        {eyebrow ? (
          <div
            className={`mb-3 flex items-center gap-3 ${
              isCenter ? "justify-center" : ""
            }`}
          >
            <span className="h-px w-8 bg-accent/70" aria-hidden="true" />
            <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-accent">
              {eyebrow}
            </span>
            {isCenter ? (
              <span className="h-px w-8 bg-accent/70" aria-hidden="true" />
            ) : null}
          </div>
        ) : null}
        <h2 className="font-display text-3xl font-medium leading-[1.12] tracking-[-0.01em] text-ink sm:text-4xl lg:text-[2.75rem]">
          {title}
        </h2>
        {description ? (
          <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-muted sm:text-[15px]">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
