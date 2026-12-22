"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { createCartLineId, MAX_CART_LINES, MAX_LINE_QUANTITY } from "@/domain/cart";
import { getProductBySlug } from "@/domain/catalog";

export type CartItem = {
  id: string;
  slug: string;
  quantity: number;
  dimensionLabel?: string;
  finish?: string;
  unitEstimateMinor?: number;
};

type CartContextValue = {
  items: CartItem[];
  totalQuantity: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (
    slug: string,
    quantity?: number,
    meta?: { dimensionLabel?: string; finish?: string; unitEstimateMinor?: number },
  ) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  removeItem: (lineId: string) => void;
  clear: () => void;
  savedSlugs: readonly string[];
  isSaved: (slug: string) => boolean;
  toggleSaved: (slug: string) => void;
  clearSaved: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const MAX_QTY = MAX_LINE_QUANTITY;
const CART_STORAGE_KEY = "githara.demoBag.v1";
const SAVED_STORAGE_KEY = "githara.saved.v1";
const MAX_UNIT_ESTIMATE_MINOR = Math.floor(Number.MAX_SAFE_INTEGER / (MAX_QTY * MAX_CART_LINES));

function cleanOptionalText(value: unknown, maxLength = 120): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, maxLength) : undefined;
}

function sanitizeItems(value: unknown): CartItem[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const result: CartItem[] = [];
  for (const entry of value) {
    if (result.length >= MAX_CART_LINES) break;
    if (!entry || typeof entry !== "object") continue;
    const record = entry as Record<string, unknown>;
    const slug = cleanOptionalText(record.slug, 120);
    if (!slug || !getProductBySlug(slug)) continue;
    const dimensionLabel = cleanOptionalText(record.dimensionLabel);
    const finish = cleanOptionalText(record.finish);
    const id = createCartLineId({ slug, dimensionLabel, finish });
    if (seen.has(id)) continue;
    const rawQty = typeof record.quantity === "number" ? record.quantity : 1;
    if (!Number.isFinite(rawQty)) continue;
    const quantity = Math.max(1, Math.min(MAX_QTY, Math.floor(rawQty)));
    const rawEstimate = record.unitEstimateMinor;
    const unitEstimateMinor =
      typeof rawEstimate === "number" &&
      Number.isSafeInteger(rawEstimate) &&
      rawEstimate >= 0 &&
      rawEstimate <= MAX_UNIT_ESTIMATE_MINOR
        ? rawEstimate
        : undefined;
    seen.add(id);
    result.push({ id, slug, quantity, dimensionLabel, finish, unitEstimateMinor });
  }
  return result;
}

function sanitizeSlugs(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return Array.from(
    new Set(
      value
        .filter((entry): entry is string => typeof entry === "string")
        .map((entry) => entry.trim())
        .filter((entry) => entry.length > 0 && Boolean(getProductBySlug(entry))),
    ),
  );
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const pathname = usePathname();
  const isOpen = openPathname === pathname;

  useEffect(() => {
    try {
      const storedBag = window.localStorage.getItem(CART_STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from local storage
      if (storedBag) setItems(sanitizeItems(JSON.parse(storedBag)));
      const storedSaved = window.localStorage.getItem(SAVED_STORAGE_KEY);
      if (storedSaved) setSavedSlugs(sanitizeSlugs(JSON.parse(storedSaved)));
    } catch {
      // Ignore malformed or unavailable storage; the showcase still works.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage may be unavailable (private mode); keep in-memory only.
    }
  }, [items, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedSlugs));
    } catch {
      // Storage may be unavailable; keep in-memory only.
    }
  }, [savedSlugs, hydrated]);

  const closeCart = useCallback(() => setOpenPathname(null), []);
  const openCart = useCallback(() => setOpenPathname(pathname), [pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPathname(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalQuantity: items.reduce((sum, item) => sum + item.quantity, 0),
      isOpen,
      openCart,
      closeCart,
      addItem: (slug, quantity = 1, meta) => {
        const safeQty = Math.max(1, Math.min(MAX_QTY, Math.floor(quantity || 1)));
        const definedMeta: Partial<
          Pick<CartItem, "dimensionLabel" | "finish" | "unitEstimateMinor">
        > = {};
        if (meta?.dimensionLabel !== undefined) definedMeta.dimensionLabel = meta.dimensionLabel;
        if (meta?.finish !== undefined) definedMeta.finish = meta.finish;
        if (meta?.unitEstimateMinor !== undefined)
          definedMeta.unitEstimateMinor = meta.unitEstimateMinor;
        const id = createCartLineId({
          slug,
          dimensionLabel: definedMeta.dimensionLabel,
          finish: definedMeta.finish,
        });
        setItems((current) => {
          const existing = current.find((item) => item.id === id);
          if (existing) {
            return current.map((item) =>
              item.id === id
                ? { ...item, quantity: Math.min(MAX_QTY, item.quantity + safeQty), ...definedMeta }
                : item,
            );
          }
          return [...current, { id, slug, quantity: safeQty, ...definedMeta }];
        });
        setOpenPathname(pathname);
      },
      updateQuantity: (lineId, quantity) => {
        const safeQty = Math.floor(quantity || 0);
        setItems((current) => {
          if (safeQty <= 0) return current.filter((item) => item.id !== lineId);
          return current.map((item) =>
            item.id === lineId ? { ...item, quantity: Math.min(MAX_QTY, safeQty) } : item,
          );
        });
      },
      removeItem: (lineId) => setItems((current) => current.filter((item) => item.id !== lineId)),
      clear: () => setItems([]),
      savedSlugs,
      isSaved: (slug) => savedSlugs.includes(slug),
      toggleSaved: (slug) =>
        setSavedSlugs((current) =>
          current.includes(slug) ? current.filter((entry) => entry !== slug) : [...current, slug],
        ),
      clearSaved: () => setSavedSlugs([]),
    }),
    [items, isOpen, openCart, closeCart, pathname, savedSlugs],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");

  const items = Array.isArray(context.items) ? context.items : [];
  const savedSlugs = Array.isArray(context.savedSlugs) ? context.savedSlugs : [];

  return {
    ...context,
    items,
    totalQuantity: typeof context.totalQuantity === "number" ? context.totalQuantity : 0,
    savedSlugs,
    isSaved: (slug: string) => savedSlugs.includes(slug),
    toggleSaved: (slug: string) => {
      if (typeof context.toggleSaved === "function") context.toggleSaved(slug);
    },
    clearSaved: () => {
      if (typeof context.clearSaved === "function") context.clearSaved();
    },
  };
}
