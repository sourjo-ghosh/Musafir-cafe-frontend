"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { OrderBagDrawer } from "@/components/cart/OrderBagDrawer";

export interface CartItem {
  name: string;
  price: number;
  qty: number;
}

interface OrderContextValue {
  cart: CartItem[];
  totalItems: number;
  subtotal: number;
  discount: number;
  total: number;
  promoApplied: boolean;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: { name: string; price: number }) => void;
  updateQty: (name: string, delta: number) => void;
  applyPromo: () => void;
}

const OrderContext = createContext<OrderContextValue | null>(null);

// Pre-seeded items match the reference preview so first-time visitors see a populated bag.
const INITIAL_CART: CartItem[] = [
  { name: "Ethiopian Sunrise", price: 6.5, qty: 1 },
  { name: "Kyoto Slow Pour", price: 7.0, qty: 1 },
];

/**
 * Provides shared order-bag state across Server-rendered page sections
 * via small interactive Client leaf components (Navbar badge, product buttons, promo strip).
 */
export function OrderProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(INITIAL_CART);
  const [promoApplied, setPromoApplied] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addItem = useCallback((item: { name: string; price: number }) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.name === item.name);
      if (existing) {
        return prev.map((entry) =>
          entry.name === item.name
            ? { ...entry, qty: entry.qty + 1 }
            : entry
        );
      }
      return [...prev, { name: item.name, price: item.price, qty: 1 }];
    });
    setIsDrawerOpen(true);
  }, []);

  const updateQty = useCallback((name: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.name === name ? { ...entry, qty: entry.qty + delta } : entry
        )
        .filter((entry) => entry.qty > 0)
    );
  }, []);

  const applyPromo = useCallback(() => {
    setPromoApplied(true);
  }, []);

  const totals = useMemo(() => {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const discount = promoApplied ? subtotal * 0.25 : 0;
    const total = subtotal - discount;
    return { totalItems, subtotal, discount, total };
  }, [cart, promoApplied]);

  const value = useMemo<OrderContextValue>(
    () => ({
      cart,
      ...totals,
      promoApplied,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      addItem,
      updateQty,
      applyPromo,
    }),
    [
      cart,
      totals,
      promoApplied,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      addItem,
      updateQty,
      applyPromo,
    ]
  );

  return (
    <OrderContext.Provider value={value}>
      {children}
      <OrderBagDrawer />
    </OrderContext.Provider>
  );
}

/**
 * Hook for accessing the Musafir Cafe order bag state inside Client Components.
 */
export function useOrder(): OrderContextValue {
  const ctx = useContext(OrderContext);
  if (!ctx) {
    throw new Error("useOrder must be used within an OrderProvider");
  }
  return ctx;
}
