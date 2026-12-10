"use client";

import { useOrder } from "@/components/providers/OrderProvider";

/**
 * Client button leaf for applying the 25% first-time traveler welcome promo.
 */
export function PromoClaimButton() {
  const { promoApplied, applyPromo } = useOrder();

  return (
    <button
      type="button"
      onClick={applyPromo}
      className="inline-flex items-center gap-2 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant px-5 py-2.5 font-label text-sm font-semibold tracking-[0.25px] hover:border-light-primary hover:text-light-primary transition-colors duration-[180ms]"
    >
      {promoApplied ? "25% Welcome Applied" : "Apply Welcome 25%"}
    </button>
  );
}
