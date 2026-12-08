"use client";

import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { useCart } from "@/components/cart/cart-provider";
import { getProductBySlug } from "@/domain/catalog";
import { formatMoney, multiplyMoney } from "@/domain/money";
import { Button } from "@/components/ui/button";

export function DemoBagDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, clear, totalQuantity } = useCart();

  const lines = items
    .map((item) => {
      const product = getProductBySlug(item.slug);
      if (!product) return null;
      return { ...item, product, lineTotal: multiplyMoney(product.price, item.quantity) };
    })
    .filter(Boolean) as Array<{
      slug: string; quantity: number; option?: string; finish?: string;
      product: NonNullable<ReturnType<typeof getProductBySlug>>;
      lineTotal: ReturnType<typeof multiplyMoney>;
    }>;

  const subtotal = lines.reduce((sum, l) => ({ ...sum, minor: sum.minor + l.lineTotal.minor }), { minor: 0, currency: "KES" as const });

  return (
    <div aria-hidden={!isOpen} className={`fixed inset-0 z-[80] ${isOpen ? "" : "pointer-events-none"}`} role="dialog" aria-modal="true">
      <button
        type="button"
        aria-label="Close demo bag"
        onClick={closeCart}
        className={`absolute inset-0 bg-forest/30 transition-opacity duration-300 motion-reduce:transition-none ${isOpen ? "opacity-100" : "opacity-0"}`}
      />
      <aside
        aria-label="Demo bag"
        className={`absolute right-0 top-0 flex h-full w-full max-w-[480px] flex-col border-l border-border bg-ivory shadow-2xl transition-transform duration-300 ease-out motion-reduce:transition-none ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-5 sm:px-6">
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">Demo bag</p>
            <h2 className="font-display mt-2 text-2xl tracking-[-0.02em] text-forest">Your selection</h2>
            <p className="mt-1 text-xs text-muted">{totalQuantity} item{totalQuantity === 1 ? "" : "s"} · temporary, local only</p>
          </div>
          <button type="button" onClick={closeCart} className="rounded-full border border-border p-2 text-forest hover:bg-[#ebe6da]" aria-label="Close">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-auto px-5 py-5 sm:px-6">
          {lines.length === 0 ? (
            <div className="border border-border bg-[#fbf9f4] p-6">
              <p className="font-display text-xl text-forest">Your demo bag is empty.</p>
              <p className="mt-2 text-sm leading-6 text-muted">Browse the collection and add materials to explore the interface. Nothing is saved or submitted.</p>
              <Button href="/shop" variant="secondary" size="md" className="mt-5" onClick={closeCart}>Browse materials</Button>
            </div>
          ) : (
            <ul className="space-y-5">
              {lines.map((line) => (
                <li key={line.slug} className="flex gap-4 border-b border-border/70 pb-5 last:border-0 last:pb-0">
                  <div className="relative h-24 w-20 flex-none overflow-hidden bg-[#e8e2d7]">
                    <Image src={line.product.image} alt="" fill className="object-cover" sizes="80px" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <Link href={`/products/${line.product.slug}`} onClick={closeCart} className="text-sm font-semibold text-forest hover:underline decoration-copper/40 underline-offset-4">
                          {line.product.name}
                        </Link>
                        <p className="mt-1 font-mono text-[10px] tracking-[0.04em] text-muted">{line.product.dimensions}</p>
                        {(line.option || line.finish) && (
                          <p className="mt-1 text-[11px] text-muted">{[line.option, line.finish].filter(Boolean).join(" · ")}</p>
                        )}
                      </div>
                      <p className="font-mono text-xs tabular-nums text-forest">{formatMoney(line.lineTotal)}</p>
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="inline-flex items-center border border-border bg-white">
                        <button type="button" onClick={() => updateQuantity(line.slug, line.quantity - 1)} className="px-3 py-1.5 text-sm text-forest hover:bg-[#f5f1e8]" aria-label="Decrease quantity">−</button>
                        <span className="min-w-8 px-2 text-center font-mono text-xs tabular-nums text-forest">{line.quantity}</span>
                        <button type="button" onClick={() => updateQuantity(line.slug, line.quantity + 1)} className="px-3 py-1.5 text-sm text-forest hover:bg-[#f5f1e8]" aria-label="Increase quantity">+</button>
                      </div>
                      <button type="button" onClick={() => removeItem(line.slug)} className="text-[11px] text-muted underline decoration-border underline-offset-4 hover:text-forest">Remove</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-border bg-[#fbf9f4] px-5 py-5 sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-muted">Illustrative subtotal</span>
            <span className="font-display text-2xl tabular-nums tracking-[-0.02em] text-forest">{formatMoney(subtotal)}</span>
          </div>
          <p className="mt-2 text-[11px] leading-5 text-muted">Demo only. No checkout, no payment, no order is placed.</p>
          <div className="mt-4 flex gap-3">
            <Button href="/cart" variant="secondary" size="md" className="flex-1" onClick={closeCart}>View demo bag</Button>
            <Button href="/shop" size="md" className="flex-1" onClick={closeCart}>Continue browsing</Button>
          </div>
          {lines.length > 0 && (
            <button type="button" onClick={clear} className="mt-3 w-full text-center text-[11px] text-muted underline decoration-border underline-offset-4 hover:text-forest">Clear demo bag</button>
          )}
        </div>
      </aside>
    </div>
  );
}
