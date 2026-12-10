"use client";

import { useOrder } from "@/components/providers/OrderProvider";

interface OrderTriggerButtonProps {
  label?: string;
  className?: string;
}

/**
 * Small client button leaf used inside Server Components (like HeroSection)
 * to open the shared OrderBagDrawer without turning the entire section into a Client Component.
 */
export function OrderTriggerButton({
  label = "Order Now",
  className = "",
}: OrderTriggerButtonProps) {
  const { openDrawer } = useOrder();

  return (
    <button type="button" onClick={openDrawer} className={className}>
      {label}
    </button>
  );
}
