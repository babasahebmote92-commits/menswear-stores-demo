import type { StoreConfig } from "@/config/stores/schema";

/**
 * Builds a static click-to-chat wa.me URL pre-filled with Store Name + Design Code.
 * Returns null unless the store has a verified phone number (NO WhatsApp API / NO backend POST).
 */
export function buildStaticWhatsappUrl(
  store: StoreConfig,
  options: { designCode?: string; productName?: string } = {}
): string | null {
  const phone = store.contact.verifiedWhatsappPhone;
  if (!phone || !store.verificationFlags.phoneVerified) {
    return null;
  }

  const digitsOnly = phone.replace(/\D/g, "");
  if (!/^\d{10,15}$/.test(digitsOnly)) {
    return null;
  }

  const parts = [`Hello ${store.name},`];
  if (options.designCode && options.productName) {
    parts.push(
      `I would like to confirm pricing and availability for ${options.productName} (Design Code: ${options.designCode}).`
    );
  } else if (options.designCode) {
    parts.push(
      `I would like to confirm pricing and availability for Design Code: ${options.designCode}.`
    );
  } else {
    parts.push("I would like to enquire about your menswear collection.");
  }

  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(parts.join(" "))}`;
}
