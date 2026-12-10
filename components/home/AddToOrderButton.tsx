"use client";

import { useOrder } from "@/components/providers/OrderProvider";

interface AddToOrderButtonProps {
  itemName: string;
  price: number;
  label: string;
  className?: string;
}

/**
 * Small client action button used inside Server-rendered product cards
 * to add an item to the shared cart and reveal the order drawer.
 */
export function AddToOrderButton({
  itemName,
  price,
  label,
  className = "",
}: AddToOrderButtonProps) {
  const { addItem } = useOrder();

  return (
    <button
      type="button"
      onClick={() => addItem({ name: itemName, price })}
      className={className}
    >
      {label}
    </button>
  );
}
