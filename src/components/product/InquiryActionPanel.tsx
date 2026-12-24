"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, MessageCircle } from "lucide-react";
import type { StoreConfig } from "@/config/stores/schema";
import { buildStaticWhatsappUrl } from "@/lib/whatsapp";

interface InquiryActionPanelProps {
  store: StoreConfig;
  designCode: string;
  productName: string;
  copyLabel?: string;
  copiedLabel?: string;
}

export function InquiryActionPanel({
  store,
  designCode,
  productName,
  copyLabel = "Copy product reference",
  copiedLabel = "Copied product reference",
}: InquiryActionPanelProps) {
  const [copied, setCopied] = useState(false);

  const referenceText = `${store.name} — ${productName} (Design Code: ${designCode})`;
  const staticWhatsappUrl = buildStaticWhatsappUrl(store, {
    designCode,
    productName,
  });

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(referenceText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = referenceText;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  }

  return (
    <div className="border border-border-strong bg-surface/80 p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4">
        <div className="min-w-0">
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted whitespace-nowrap">
            Reference Code
          </p>
          <p className="mt-1 font-display text-xl font-medium tracking-[0.06em] text-ink">
            {designCode}
          </p>
        </div>
        <span className="shrink-0 whitespace-nowrap border border-border px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-muted">
          No Online Checkout
        </span>
      </div>

      <div className="mt-5 flex flex-col gap-3">
        {staticWhatsappUrl ? (
          <a
            href={staticWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 border border-accent bg-accent px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-ink transition-colors hover:bg-accent-hover"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Enquire on WhatsApp</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ) : (
          <div className="border border-dashed border-border-strong bg-canvas/50 px-4 py-3 text-xs leading-relaxed text-muted">
            <span className="font-medium text-accent">WhatsApp link pending verification:</span>{" "}
            {store.copy.contactUnavailableLabel}
          </div>
        )}

        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 border px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors ${
            copied
              ? "border-accent bg-accent/15 text-accent"
              : "border-border-strong bg-transparent text-ink hover:border-accent hover:text-accent"
          }`}
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{copiedLabel}</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{copyLabel}</span>
            </>
          )}
        </button>
      </div>

      <p className="mt-4 text-[11px] leading-relaxed text-muted">
        Static v1 inquiry flow (no WhatsApp Business API or backend form). Confirm
        pricing, size availability, and trial timing directly with the store.
      </p>
    </div>
  );
}
