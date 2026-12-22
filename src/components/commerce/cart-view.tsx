"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Trash2 } from "lucide-react";
import { useCart } from "@/components/cart/cart-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { calculateSafeLineTotal } from "@/domain/cart";
import {
  availabilityLabels,
  availabilityTones,
  getProductBySlug,
  pricingUnitLabels,
} from "@/domain/catalog";
import { formatMoney, moneyFromMinor } from "@/domain/money";

const MAX_LINE_QUANTITY = 99;

function LineQuantityInput({
  value,
  label,
  onChange,
}: {
  value: number;
  label: string;
  onChange: (next: number) => void;
}) {
  const [text, setText] = useState(String(value));

  return (
    <input
      type="number"
      inputMode="numeric"
      min={1}
      max={MAX_LINE_QUANTITY}
      value={text}
      onChange={(event) => {
        const raw = event.target.value;
        setText(raw);
        if (/^\d{1,3}$/.test(raw)) {
          const parsed = Number(raw);
          if (parsed >= 1 && parsed <= MAX_LINE_QUANTITY) onChange(parsed);
        }
      }}
      onBlur={() => {
        const parsed = Number(text);
        const next = Number.isFinite(parsed) && parsed >= 1 ? parsed : 1;
        onChange(Math.min(MAX_LINE_QUANTITY, Math.floor(next)));
        setText(String(Math.min(MAX_LINE_QUANTITY, Math.floor(next))));
      }}
      className="border-border text-ink mt-2 min-h-10 w-24 border bg-white px-3 py-2 font-mono text-sm tabular-nums"
      aria-label={label}
    />
  );
}

export function CartView() {
  const { items, updateQuantity, removeItem, clear } = useCart();
  const resolved = items.flatMap((line) => {
    const product = getProductBySlug(line.slug);
    if (!product) return [];
    const unitMinor = line.unitEstimateMinor ?? product.price.minor;
    return [
      {
        id: line.id,
        product,
        quantity: line.quantity,
        dimensionLabel: line.dimensionLabel,
        finish: line.finish,
        unitEstimate: moneyFromMinor(unitMinor),
        selectedEstimate: unitMinor !== product.price.minor,
        lineTotal: calculateSafeLineTotal(unitMinor, line.quantity),
      },
    ];
  });

  const itemCount = resolved.reduce((sum, line) => sum + line.quantity, 0);
  const subtotalMinor = resolved.reduce(
    (sum, line) => Math.min(Number.MAX_SAFE_INTEGER, sum + line.lineTotal.minor),
    0,
  );

  return (
    <section className="container-editorial py-12 sm:py-16">
      <p className="editorial-label text-walnut flex items-center gap-3">
        <span className="bg-copper inline-block h-px w-8" />
        Demo bag
      </p>
      <h1 className="font-display text-forest mt-5 text-4xl leading-[0.95] tracking-[-0.03em] sm:text-5xl">
        Your selected materials.
      </h1>
      <p className="text-muted mt-4 max-w-2xl text-[15px] leading-7">
        A temporary, in-browser demo bag for the public showcase. No order is placed, no payment is
        taken, and no personal information is collected. Your selection is remembered on this device
        only.
      </p>

      <div className="mt-10">
        {resolved.length === 0 ? (
          <div className="border-border border bg-[#fbf9f4] p-8 sm:p-12">
            <h2 className="font-display text-forest text-3xl leading-tight tracking-[-0.02em]">
              Your demo bag is empty.
            </h2>
            <p className="text-muted mt-3 max-w-xl text-sm leading-6">
              Explore the curated material collection and add items to see the demo bag interaction.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button href="/shop">Explore the collection</Button>
              <Button href="/saved" variant="secondary">
                View saved materials
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-start">
            <div className="space-y-4">
              {resolved.map(
                ({
                  id,
                  product,
                  quantity,
                  lineTotal,
                  unitEstimate,
                  selectedEstimate,
                  dimensionLabel,
                  finish,
                }) => (
                  <article
                    key={id}
                    className="border-border grid gap-4 border bg-white p-4 sm:grid-cols-[120px_1fr]"
                  >
                    <Link
                      href={`/products/${product.slug}`}
                      className="relative block aspect-square overflow-hidden bg-[#e8e2d7]"
                    >
                      <Image
                        src={product.image}
                        alt={`${product.name} material photograph`}
                        fill
                        className="object-cover"
                        sizes="120px"
                      />
                    </Link>
                    <div className="flex flex-col">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="text-muted font-mono text-[10px] tracking-[0.12em] uppercase">
                            {product.categoryName}
                          </p>
                          <h2 className="text-forest mt-1 text-lg font-semibold tracking-[-0.01em]">
                            <Link
                              href={`/products/${product.slug}`}
                              className="decoration-copper/40 hover:decoration-copper underline underline-offset-4"
                            >
                              {product.name}
                            </Link>
                          </h2>
                          <p className="text-muted mt-1 font-mono text-[10px] tabular-nums">
                            {product.sku}
                          </p>
                          {(dimensionLabel || finish) && (
                            <p className="text-muted mt-2 text-[11px]">
                              Selection: {[dimensionLabel, finish].filter(Boolean).join(" · ")}
                            </p>
                          )}
                        </div>
                        <Badge tone={availabilityTones[product.availability]}>
                          {availabilityLabels[product.availability]}
                        </Badge>
                      </div>
                      <p className="text-muted mt-3 text-sm">
                        <span className="text-forest font-semibold tabular-nums">
                          {formatMoney(unitEstimate)}
                        </span>{" "}
                        <span className="text-muted">
                          {selectedEstimate
                            ? "estimated per selected unit"
                            : pricingUnitLabels[product.pricingUnit]}{" "}
                          · illustrative
                        </span>
                      </p>

                      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
                        <label className="block">
                          <span className="text-muted font-mono text-[10px] tracking-[0.12em] uppercase">
                            Quantity
                          </span>
                          <LineQuantityInput
                            key={`${id}-${quantity}`}
                            value={quantity}
                            label={`Quantity for ${product.name}`}
                            onChange={(next) => updateQuantity(id, next)}
                          />
                        </label>
                        <div className="flex items-center gap-4">
                          <p className="text-ink text-sm font-semibold tabular-nums">
                            {formatMoney(lineTotal)}
                          </p>
                          <button
                            type="button"
                            onClick={() => removeItem(id)}
                            className="text-forest/80 hover:text-danger inline-flex min-h-10 items-center gap-2 px-1 text-sm font-semibold transition-colors"
                            aria-label={`Remove ${product.name}`}
                          >
                            <Trash2 className="h-4 w-4" aria-hidden />
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ),
              )}
              <button
                type="button"
                onClick={clear}
                className="text-muted decoration-border hover:text-forest text-sm font-semibold underline underline-offset-4"
              >
                Clear demo bag
              </button>
            </div>

            <aside className="border-border border bg-[#fbf9f4] p-6">
              <p className="text-muted font-mono text-[10px] tracking-[0.14em] uppercase">
                Demo summary
              </p>
              <h2 className="font-display text-forest mt-3 text-2xl leading-tight tracking-[-0.01em]">
                Illustrative selection
              </h2>
              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Items</dt>
                  <dd className="text-ink font-semibold tabular-nums">{itemCount}</dd>
                </div>
                <div className="border-border flex justify-between gap-4 border-t pt-3">
                  <dt className="text-muted">Illustrative subtotal</dt>
                  <dd className="text-ink font-semibold tabular-nums">
                    {formatMoney(moneyFromMinor(subtotalMinor))}
                  </dd>
                </div>
              </dl>
              <div className="border-border bg-ivory mt-5 border p-4">
                <p className="text-forest text-[13px] font-semibold">Public showcase notice</p>
                <p className="text-muted mt-2 text-xs leading-5">
                  This is a portfolio demonstration. Checkout and order submission are disabled. No
                  personal information is collected and no transaction is created.
                </p>
              </div>
              <div className="mt-6 space-y-3">
                <Button href="/shop" className="w-full">
                  Continue exploring
                </Button>
                <Button href="/about" variant="secondary" className="w-full">
                  About this showcase
                </Button>
              </div>
              <p className="text-muted mt-4 text-[11px] leading-5">
                Prices and availability shown are illustrative demo data only.
              </p>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
