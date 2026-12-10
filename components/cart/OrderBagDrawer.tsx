"use client";

import { useEffect, useState } from "react";
import { LuMinus, LuPlus, LuX } from "react-icons/lu";
import { useOrder } from "@/components/providers/OrderProvider";

/**
 * Slide-over pickup order bag drawer.
 * Displays selected coffees/goods, optional 25% welcome discount, and pickup confirmation.
 */
export function OrderBagDrawer() {
  const {
    cart,
    subtotal,
    discount,
    total,
    promoApplied,
    isDrawerOpen,
    closeDrawer,
    updateQty,
  } = useOrder();

  const [confirmed, setConfirmed] = useState(false);

  // Close drawer on Escape key for keyboard accessibility
  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  const handleCheckout = () => {
    if (cart.length === 0 || confirmed) return;
    setConfirmed(true);
    setTimeout(() => {
      setConfirmed(false);
      closeDrawer();
    }, 1600);
  };

  return (
    <div
      className="fixed inset-0 z-50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
    >
      {/* Dim backdrop */}
      <div
        onClick={closeDrawer}
        className="absolute inset-0 bg-light-scrim/40 backdrop-blur-[1px]"
      />

      {/* Drawer panel */}
      <aside className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-light-surface border-l border-light-outline-variant p-8 flex flex-col justify-between gap-6 shadow-xl">
        <div className="flex flex-col gap-6 overflow-y-auto">
          <div className="flex items-center justify-between border-b border-light-outline-variant pb-4">
            <h2
              id="drawer-title"
              className="font-headline text-[28px] font-medium leading-9 text-light-on-surface"
            >
              Your Order Bag
            </h2>
            <button
              type="button"
              onClick={closeDrawer}
              aria-label="Close order bag"
              className="w-9 h-9 rounded-full border border-light-outline-variant inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container transition-colors duration-[180ms]"
            >
              <LuX className="h-4 w-4" />
            </button>
          </div>

          {cart.length === 0 ? (
            <p className="font-body text-sm text-light-on-surface-variant py-8 text-center">
              Your bag is empty. Add a pour-over or keepsake to begin.
            </p>
          ) : (
            <ul className="flex flex-col gap-3">
              {cart.map((item) => (
                <li
                  key={item.name}
                  className="flex items-center justify-between gap-3 rounded-md bg-light-surface-container-low border border-light-outline-variant px-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="font-headline text-base font-medium text-light-on-surface truncate">
                      {item.name}
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => updateQty(item.name, -1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary transition-colors"
                      >
                        <LuMinus className="h-3 w-3" />
                      </button>
                      <span className="font-body text-xs text-light-on-surface-variant tabular-nums">
                        Qty {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.name, 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary transition-colors"
                      >
                        <LuPlus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                  <span className="font-body text-base font-semibold text-light-on-surface tabular-nums shrink-0">
                    ${(item.price * item.qty).toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Order Totals & Pickup CTA */}
        <div className="border-t border-light-outline-variant pt-4 flex flex-col gap-4">
          {promoApplied && subtotal > 0 && (
            <div className="flex items-center justify-between text-light-tertiary font-body text-sm">
              <span>First-time traveler (25% off)</span>
              <span className="tabular-nums">-${discount.toFixed(2)}</span>
            </div>
          )}

          <div className="flex items-baseline justify-between">
            <span className="font-body text-base font-semibold text-light-on-surface">
              Total
            </span>
            <span className="font-headline text-[22px] font-medium text-light-primary tabular-nums">
              ${total.toFixed(2)}
            </span>
          </div>

          <button
            type="button"
            onClick={handleCheckout}
            disabled={cart.length === 0}
            className="w-full rounded-full bg-light-primary text-light-on-primary py-3 font-label text-sm font-semibold hover:bg-light-primary-container disabled:opacity-50 transition-colors duration-[180ms]"
          >
            {confirmed
              ? "Order Confirmed — See You Soon"
              : "Place Pickup Order"}
          </button>
        </div>
      </aside>
    </div>
  );
}
