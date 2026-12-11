"use client";

import { useOrder } from "@/context/OrderProvider";
import type { CartItem } from "@/types/types.cart";



export function OrderBagDrawer() {
  const {
    cart,
    totalItems,
    subtotal,
    discount,
    total,
    promoApplied,
    isDrawerOpen,
    closeDrawer,
    updateQty,
  } = useOrder();

  if (!isDrawerOpen) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-drawer-title"
    >
      {/* Warm editorial backdrop */}
     <div
        onClick={closeDrawer}
        className="fixed inset-0 bg-[#100200]/40 backdrop-blur-[2px] transition-opacity duration-300"
        aria-hidden="true"
      />
      {/* Right-side slide-over drawer */}
      <aside className="relative z-10 w-full sm:max-w-md h-dvh bg-surface sm:border-l border-outline-variant shadow-2xl flex flex-col justify-between translate-x-0 transition-transform duration-300 ease-out overflow-hidden">
        {/* Drawer Header */}
        <div className="px-4 sm:px-gutter-xl pt-5 sm:pt-gutter-xl pb-4 sm:pb-gutter-md border-b border-outline-variant flex items-start justify-between gap-3 sm:gap-gutter-md">
          <div className="flex flex-col gap-1 min-w-0">
            <span className="font-label text-label-sm text-primary uppercase tracking-wider">
              Counter Pickup
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <h2
                id="order-drawer-title"
                className="font-headline text-headline-sm sm:text-headline-md text-on-surface"
              >
                Your Order Bag
              </h2>
              <span className="inline-flex items-center rounded-full bg-secondary-container text-on-secondary-container px-2.5 py-0.5 font-label text-label-sm tabular-nums">
               {totalItems} {totalItems === 1 ? "item" : "items"}
              </span>
            </div>
          </div>

          <button
          onClick={closeDrawer}
            type="button"
            aria-label="Close order bag"
            className="w-9 h-9 rounded-full bg-surface-container-low border border-outline-variant inline-flex items-center justify-center text-on-surface hover:bg-surface-container hover:border-primary/40 transition-colors duration-180 ease-out shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Cart Items List (strictly name, price, qty + +/- buttons) */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-gutter-xl py-4 sm:py-gutter-lg">
          <ul className="flex flex-col gap-3">
            {cart.map((item) => (
              <li
                key={item.name}
                className="rounded-lg bg-surface-container-low border border-outline-variant p-3.5 sm:px-4 sm:py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                {/* Item Name & Unit Price */}
                <div className="min-w-0 flex flex-col gap-0.5">
                  <p className="font-headline text-title-md text-on-surface truncate">
                    {item.name}
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                    ${item.price.toFixed(2)} each
                  </p>
                </div>

                {/* Quantity Controls (- / qty / +) & Line Price */}
                <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-outline-variant/60">
                  <div className="inline-flex items-center gap-1 rounded-full bg-surface-container-lowest border border-outline-variant p-1">
                    <button
                      type="button"
                      onClick={() => updateQty(item.name, -1)}
                      aria-label={`Decrease ${item.name} quantity`}
                      className="w-7 h-7 rounded-full inline-flex items-center justify-center text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors duration-180 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      <svg
                        className="w-3.5 h-3.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        aria-hidden="true"
                      >
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    </button>

                    <span className="min-w-6 text-center font-label text-label-lg text-on-surface tabular-nums">
                      {item.qty}
                    </span>

                    <button
                      type="button"
                      onClick={() => updateQty(item.name, 1)}
                      aria-label={`Increase ${item.name} quantity`}
                      className="w-7 h-7 rounded-full inline-flex items-center justify-center text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors duration-180 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      <svg
                        className="w-3.5 h-3.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        aria-hidden="true"
                      >
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    </button>
                  </div>

                  <span className="min-w-14 text-right font-body text-title-md text-on-surface tabular-nums">
                    ${(item.price * item.qty).toFixed(2)}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Drawer Footer / Order Summary */}
        <div className="bg-surface-container-low/70 border-t border-dashed border-outline px-4 sm:px-gutter-xl py-4 sm:py-gutter-lg flex flex-col gap-3 sm:gap-gutter-md">
          <div className="flex flex-col gap-1.5 sm:gap-2">
            <div className="flex items-center justify-between font-body text-body-sm text-on-surface-variant">
              <span>Subtotal</span>
              <span className="tabular-nums"> ${subtotal.toFixed(2)}</span>
            </div>

            {promoApplied && (
              <div className="flex items-center justify-between font-body text-body-sm text-tertiary">
                <span>First-time traveler (25% off)</span>
                <span className="tabular-nums">-${discount.toFixed(2)}</span>
              </div>
            )}
            <div className="pt-2 border-t border-outline-variant flex items-baseline justify-between">
              <span className="font-body text-title-md text-on-surface">
                Total
              </span>
              <span className="font-headline text-headline-sm text-primary tabular-nums">
                ${total.toFixed(2)}
              </span>
            </div>
          </div>

          <p className="font-script text-script-md text-primary text-center">
            Brewed slow, packed warm for the road.
          </p>

          <button
            type="button"
            className="w-full rounded-full bg-primary text-on-primary py-3 sm:py-3.5 font-label text-label-lg hover:bg-primary-container transition-colors duration-180 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Place Pickup Order
          </button>
        </div>
      </aside>
    </div>
  );
}

export default OrderBagDrawer;
