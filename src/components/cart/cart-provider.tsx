"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export type CartItem = { slug: string; quantity: number; option?: string; finish?: string };

type CartContextValue = {
  items: CartItem[];
  totalQuantity: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (slug: string, quantity?: number, meta?: { option?: string; finish?: string }) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  removeItem: (slug: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const MAX_QTY = 99;

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalQuantity: items.reduce((sum, item) => sum + item.quantity, 0),
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      addItem: (slug, quantity = 1, meta) => {
        const safeQty = Math.max(1, Math.min(MAX_QTY, Math.floor(quantity || 1)));
        setItems((current) => {
          const existing = current.find((item) => item.slug === slug);
          if (existing) {
            return current.map((item) =>
              item.slug === slug ? { ...item, quantity: Math.min(MAX_QTY, item.quantity + safeQty), ...meta } : item,
            );
          }
          return [...current, { slug, quantity: safeQty, ...meta }];
        });
        setIsOpen(true);
      },
      updateQuantity: (slug, quantity) => {
        const safeQty = Math.floor(quantity || 0);
        setItems((current) => {
          if (safeQty <= 0) return current.filter((item) => item.slug !== slug);
          return current.map((item) => (item.slug === slug ? { ...item, quantity: Math.min(MAX_QTY, safeQty) } : item));
        });
      },
      removeItem: (slug) => setItems((current) => current.filter((item) => item.slug !== slug)),
      clear: () => setItems([]),
    }),
    [items, isOpen],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
