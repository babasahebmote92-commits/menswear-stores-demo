import { Info } from "lucide-react";
import { DEMO_BANNER_TEXT } from "@/config/env";

interface DemoBannerProps {
  text?: string;
}

export function DemoBanner({ text = DEMO_BANNER_TEXT }: DemoBannerProps) {
  return (
    <div
      role="status"
      aria-label="Demo site notice"
      className="relative z-50 w-full border-b border-accent/35 bg-[#3B0D14] text-[#F6EFE4]"
    >
      <div className="mx-auto flex max-w-[1320px] items-center justify-center gap-2 px-4 py-2 text-center sm:px-8">
        <Info
          className="h-3.5 w-3.5 shrink-0 text-[#D8B672]"
          aria-hidden="true"
        />
        <p className="text-[11px] font-medium leading-snug tracking-[0.04em] sm:text-xs">
          {text}
        </p>
      </div>
    </div>
  );
}
