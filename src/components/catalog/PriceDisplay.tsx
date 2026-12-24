import type { StoreConfig } from "@/config/stores/schema";
import { formatPrice } from "@/lib/formatPrice";

interface PriceDisplayProps {
  price: number | null;
  priceVerified: boolean;
  store: Pick<StoreConfig, "copy">;
  size?: "sm" | "lg";
}

export function PriceDisplay({
  price,
  priceVerified,
  store,
  size = "sm",
}: PriceDisplayProps) {
  const formatted = formatPrice(price, priceVerified, store);
  const isVerifiedNumeric =
    price !== null && priceVerified && Number.isFinite(price) && price > 0;

  if (size === "lg") {
    return (
      <div className="flex flex-col gap-1">
        <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-muted">
          {isVerifiedNumeric ? "Guide Price" : "Pricing"}
        </span>
        <p
          className={`font-display font-medium tracking-tight ${
            isVerifiedNumeric ? "text-3xl text-ink" : "text-2xl text-accent"
          }`}
        >
          {formatted}
        </p>
      </div>
    );
  }

  return (
    <span
      className={`text-xs font-medium tracking-[0.06em] ${
        isVerifiedNumeric ? "text-ink" : "text-accent"
      }`}
    >
      {formatted}
    </span>
  );
}
