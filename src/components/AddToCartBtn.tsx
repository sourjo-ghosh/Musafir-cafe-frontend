"use client";

import { useOrder } from "@/context/OrderProvider";

interface AddToOrderButtonProps {
  name: string;
  price: number;
}

export function AddToOrderButton({ name, price }: AddToOrderButtonProps) {
  const { addItem } = useOrder();

  return (
    <button
      type="button"
      onClick={() => addItem({ name, price })}
      className="rounded-full bg-primary text-on-primary px-4 py-2"
    >
      Add to Order
    </button>
  );
}