export type CartItem = {
    name: string;
    price: number;
    qty: number;
}

export interface OrderContextValue {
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