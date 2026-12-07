"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { useCart } from "@/components/cart/cart-provider";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getProductBySlug, pricingUnitLabels, availabilityLabels, availabilityTones } from "@/domain/catalog";
import { formatMoney, moneyFromMinor } from "@/domain/money";

const MAX_LINE_QUANTITY = 99;

export default function CartPage() {
  const { items, updateQuantity, removeItem, clear } = useCart();
  const resolved = items.flatMap((line) => {
    const product = getProductBySlug(line.slug);
    if (!product) return [];
    return [{ product, quantity: line.quantity, option: line.option, finish: line.finish, lineTotal: moneyFromMinor(product.price.minor * line.quantity) }];
  });

  const itemCount = resolved.reduce((s, l) => s + l.quantity, 0);
  const subtotalMinor = resolved.reduce((s, l) => s + l.lineTotal.minor, 0);

  return (
    <StorefrontShell>
      <section className="container-editorial py-12 sm:py-16">
        <p className="editorial-label flex items-center gap-3 text-walnut">
          <span className="inline-block h-px w-8 bg-copper" />
          Demo bag
        </p>
        <h1 className="font-display mt-5 text-4xl leading-[0.95] tracking-[-0.03em] text-forest sm:text-5xl">
          Your selected materials.
        </h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-muted">
          This is a temporary, in-browser demo bag for the public showcase. No order is placed, no
          payment is taken, and no personal information is collected. Refreshing the page may reset it.
        </p>

        <div className="mt-10">
          {resolved.length === 0 ? (
            <div className="border border-border bg-[#fbf9f4] p-8 sm:p-12">
              <h2 className="font-display text-3xl leading-tight tracking-[-0.02em] text-forest">
                Your demo bag is empty.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
                Explore the curated material collection and add items to see the demo bag interaction.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button href="/shop">Explore the collection</Button>
                <Button href="/categories/boards-panels" variant="secondary">View boards &amp; panels</Button>
              </div>
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-start">
              <div className="space-y-4">
                {resolved.map(({ product, quantity, lineTotal, option, finish }) => (
                  <article key={product.slug} className="grid gap-4 border border-border bg-white p-4 sm:grid-cols-[120px_1fr]">
                    <Link href={`/products/${product.slug}`} className="relative block aspect-square overflow-hidden bg-[#e8e2d7]">
                      <Image src={product.image} alt={`${product.name} sample image`} fill className="object-cover" sizes="120px" />
                    </Link>
                    <div className="flex flex-col">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase">{product.categoryName}</p>
                          <h2 className="mt-1 text-lg font-semibold tracking-[-0.01em] text-forest">
                            <Link href={`/products/${product.slug}`} className="hover:underline decoration-copper/40 underline-offset-4">{product.name}</Link>
                          </h2>
                          <p className="mt-1 font-mono text-[10px] tabular-nums text-muted">{product.sku}</p>
                          {(option || finish) && <p className="mt-2 text-[11px] text-muted">Selection: {[option, finish].filter(Boolean).join(" · ")}</p>}
                        </div>
                        <Badge tone={availabilityTones[product.availability]}>{availabilityLabels[product.availability]}</Badge>
                      </div>
                      <p className="mt-3 text-sm text-muted">
                        <span className="font-semibold text-forest tabular-nums">{formatMoney(product.price)}</span>{" "}
                        <span className="text-muted">{pricingUnitLabels[product.pricingUnit]}</span>
                      </p>
                      <p className="mt-1 font-mono text-[11px] tabular-nums text-muted">{product.dimensions}</p>

                      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
                        <label className="block">
                          <span className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase">Quantity</span>
                          <input
                            type="number"
                            min={1}
                            max={MAX_LINE_QUANTITY}
                            value={quantity}
                            onChange={(e) => updateQuantity(product.slug, Number(e.target.value))}
                            className="mt-2 min-h-10 w-24 border border-border bg-white px-3 py-2 font-mono text-sm tabular-nums text-ink"
                            aria-label={`Quantity for ${product.name}`}
                          />
                        </label>
                        <div className="flex items-center gap-4">
                          <p className="text-sm font-semibold tabular-nums text-ink">{formatMoney(lineTotal)}</p>
                          <button
                            type="button"
                            onClick={() => removeItem(product.slug)}
                            className="inline-flex min-h-10 items-center gap-2 px-1 text-sm font-semibold text-forest/80 transition-colors hover:text-danger"
                            aria-label={`Remove ${product.name}`}
                          >
                            <Trash2 className="h-4 w-4" aria-hidden />
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
                <button type="button" onClick={clear} className="text-sm font-semibold text-muted underline decoration-border underline-offset-4 hover:text-forest">
                  Clear demo bag
                </button>
              </div>

              <aside className="border border-border bg-[#fbf9f4] p-6">
                <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">Demo summary</p>
                <h2 className="font-display mt-3 text-2xl leading-tight tracking-[-0.01em] text-forest">Illustrative selection</h2>
                <dl className="mt-6 space-y-3 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">Items</dt>
                    <dd className="font-semibold tabular-nums text-ink">{itemCount}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-border pt-3">
                    <dt className="text-muted">Illustrative subtotal</dt>
                    <dd className="font-semibold tabular-nums text-ink">{formatMoney(moneyFromMinor(subtotalMinor))}</dd>
                  </div>
                </dl>
                <div className="mt-5 border border-border bg-ivory p-4">
                  <p className="text-[13px] font-semibold text-forest">Public showcase notice</p>
                  <p className="mt-2 text-xs leading-5 text-muted">
                    This is a portfolio demonstration. Checkout and order submission are disabled. No
                    personal information is collected and no transaction is created.
                  </p>
                </div>
                <div className="mt-6 space-y-3">
                  <Button href="/shop" className="w-full">Continue exploring</Button>
                  <Button href="/about" variant="secondary" className="w-full">About this showcase</Button>
                </div>
                <p className="mt-4 text-[11px] leading-5 text-muted">
                  Prices and availability shown are illustrative demo data only.
                </p>
              </aside>
            </div>
          )}
        </div>
      </section>
    </StorefrontShell>
  );
}

