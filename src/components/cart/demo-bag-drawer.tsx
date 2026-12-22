"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { useCart } from "@/components/cart/cart-provider";
import { calculateSafeLineTotal } from "@/domain/cart";
import { getProductBySlug } from "@/domain/catalog";
import { formatMoney } from "@/domain/money";
import { Button } from "@/components/ui/button";
import { useDialogFocus } from "@/lib/use-dialog-focus";

export function DemoBagDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, clear, totalQuantity } = useCart();
  const panelRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [wasOpen, setWasOpen] = useState(false);

  useDialogFocus(isOpen, panelRef, closeCart, closeButtonRef);

  useEffect(() => {
    const timer = window.setTimeout(() => setWasOpen(isOpen), isOpen ? 0 : 320);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  const showContents = isOpen || wasOpen;

  const lines = items
    .map((item) => {
      const product = getProductBySlug(item.slug);
      if (!product) return null;
      const unitMinor = item.unitEstimateMinor ?? product.price.minor;
      return {
        ...item,
        product,
        lineTotal: calculateSafeLineTotal(unitMinor, item.quantity),
      };
    })
    .filter(Boolean) as Array<{
    id: string;
    slug: string;
    quantity: number;
    dimensionLabel?: string;
    finish?: string;
    unitEstimateMinor?: number;
    product: NonNullable<ReturnType<typeof getProductBySlug>>;
    lineTotal: ReturnType<typeof calculateSafeLineTotal>;
  }>;

  const subtotalMinor = lines.reduce(
    (sum, line) => Math.min(Number.MAX_SAFE_INTEGER, sum + line.lineTotal.minor),
    0,
  );
  const subtotal = { minor: subtotalMinor, currency: "KES" as const };

  return (
    <div
      aria-hidden={!isOpen}
      inert={!isOpen}
      className={`fixed inset-0 z-[80] ${isOpen ? "" : "pointer-events-none"}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-bag-title"
    >
      <button
        type="button"
        aria-label="Dismiss demo bag"
        onClick={closeCart}
        className={`bg-forest/30 absolute inset-0 transition-opacity duration-300 motion-reduce:transition-none ${isOpen ? "opacity-100" : "opacity-0"}`}
      />
      <aside
        ref={panelRef}
        tabIndex={-1}
        aria-label="Demo bag"
        className={`border-border bg-ivory absolute top-0 right-0 flex h-full w-full max-w-[480px] flex-col border-l shadow-2xl transition-transform duration-300 ease-out motion-reduce:transition-none ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="border-border flex items-start justify-between gap-4 border-b px-5 py-5 sm:px-6">
          <div>
            <p className="text-muted font-mono text-[10px] tracking-[0.16em] uppercase">Demo bag</p>
            <h2
              id="demo-bag-title"
              className="font-display text-forest mt-2 text-2xl tracking-[-0.02em]"
            >
              Your selection
            </h2>
            <p className="text-muted mt-1 text-xs">
              {totalQuantity} item{totalQuantity === 1 ? "" : "s"} · temporary, local only
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeCart}
            className="border-border text-forest min-h-11 min-w-11 rounded-full border p-2 hover:bg-[#ebe6da]"
            aria-label="Close demo bag"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-auto px-5 py-5 sm:px-6">
          {!showContents ? null : lines.length === 0 ? (
            <div className="border-border border bg-[#fbf9f4] p-6">
              <p className="font-display text-forest text-xl">Your demo bag is empty.</p>
              <p className="text-muted mt-2 text-sm leading-6">
                Browse the collection and add materials to explore the interface. Nothing is saved
                or submitted.
              </p>
              <Button
                href="/shop"
                variant="secondary"
                size="md"
                className="mt-5"
                onClick={closeCart}
              >
                Browse materials
              </Button>
            </div>
          ) : (
            <ul className="space-y-5">
              {lines.map((line) => (
                <li
                  key={line.id}
                  className="border-border/70 flex gap-4 border-b pb-5 last:border-0 last:pb-0"
                >
                  <div className="relative h-24 w-20 flex-none overflow-hidden bg-[#e8e2d7]">
                    <Image
                      src={line.product.image}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <Link
                          href={`/products/${line.product.slug}`}
                          onClick={closeCart}
                          className="text-forest decoration-copper/40 text-sm font-semibold underline-offset-4 hover:underline"
                        >
                          {line.product.name}
                        </Link>
                        <p className="text-muted mt-1 font-mono text-[10px] tracking-[0.04em]">
                          {line.dimensionLabel ?? line.product.dimensions}
                          {line.finish ? ` · ${line.finish}` : ""}
                        </p>
                      </div>
                      <p className="text-forest font-mono text-xs tabular-nums">
                        {formatMoney(line.lineTotal)}
                      </p>
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="border-border inline-flex items-center border bg-white">
                        <button
                          type="button"
                          onClick={() => updateQuantity(line.id, line.quantity - 1)}
                          className="text-forest px-3 py-1.5 text-sm hover:bg-[#f5f1e8]"
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="text-forest min-w-8 px-2 text-center font-mono text-xs tabular-nums">
                          {line.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(line.id, line.quantity + 1)}
                          className="text-forest px-3 py-1.5 text-sm hover:bg-[#f5f1e8]"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(line.id)}
                        className="text-muted decoration-border hover:text-forest text-[11px] underline underline-offset-4"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-border border-t bg-[#fbf9f4] px-5 py-5 sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <span className="text-muted text-sm">Illustrative subtotal</span>
            <span className="font-display text-forest text-2xl tracking-[-0.02em] tabular-nums">
              {formatMoney(subtotal)}
            </span>
          </div>
          <p className="text-muted mt-2 text-[11px] leading-5">
            Demo only. No checkout, no payment, no order is placed.
          </p>
          <div className="mt-4 flex gap-3">
            <Button
              href="/cart"
              variant="secondary"
              size="md"
              className="flex-1"
              onClick={closeCart}
            >
              View demo bag
            </Button>
            <Button href="/shop" size="md" className="flex-1" onClick={closeCart}>
              Continue browsing
            </Button>
          </div>
          {lines.length > 0 && (
            <button
              type="button"
              onClick={clear}
              className="text-muted decoration-border hover:text-forest mt-3 w-full text-center text-[11px] underline underline-offset-4"
            >
              Clear demo bag
            </button>
          )}
        </div>
      </aside>
    </div>
  );
}
