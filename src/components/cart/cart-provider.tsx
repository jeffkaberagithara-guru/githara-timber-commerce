"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export type DemoCartLine = { slug: string; quantity: number };

type CartContextValue = {
  lines: DemoCartLine[];
  itemCount: number;
  addItem: (slug: string, quantity?: number) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  removeItem: (slug: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

const MAX_QTY = 99;

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<DemoCartLine[]>([]);

  const value = useMemo<CartContextValue>(() => {
    const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);
    return {
      lines,
      itemCount,
      addItem: (slug, quantity = 1) => {
        const qty = Math.max(1, Math.min(MAX_QTY, Math.floor(quantity)));
        setLines((current) => {
          const existing = current.find((l) => l.slug === slug);
          if (existing) {
            return current.map((l) =>
              l.slug === slug ? { ...l, quantity: Math.min(MAX_QTY, l.quantity + qty) } : l,
            );
          }
          return [...current, { slug, quantity: qty }];
        });
      },
      updateQuantity: (slug, quantity) => {
        const qty = Math.floor(quantity);
        setLines((current) => {
          if (!Number.isFinite(qty) || qty <= 0) return current.filter((l) => l.slug !== slug);
          return current.map((l) =>
            l.slug === slug ? { ...l, quantity: Math.min(MAX_QTY, qty) } : l,
          );
        });
      },
      removeItem: (slug) => setLines((current) => current.filter((l) => l.slug !== slug)),
      clear: () => setLines([]),
    };
  }, [lines]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
