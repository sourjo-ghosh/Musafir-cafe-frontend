"use client"

import OrderBagDrawer from "@/components/OrderBagDrawer";
import { OrderContextValue, CartItem } from "@/types/types.cart";
import { createContext, ReactNode, useCallback, useContext, useMemo, useState } from "react";



const orderContext = createContext<OrderContextValue | null>(null);

export function OrderProvider({ children }: { children: ReactNode }) {
    const [cart, setCart] = useState<CartItem[]>([])
    const [promoApplied, setPromoApplied] = useState(true);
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
        <orderContext.Provider value={value}>
            {children}
            <OrderBagDrawer />
        </orderContext.Provider>
    );
}


export function useOrder(): OrderContextValue {
    const ctx = useContext(orderContext);
    if (!ctx) {
        throw new Error("useOrder must be used within an OrderProvider");
    }
    return ctx;
}