"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart/cart-provider";
import { Button } from "@/components/ui/button";
import { calculateSafeLineTotal } from "@/domain/cart";
import { pricingUnitLabels, type Product } from "@/domain/catalog";
import { formatMoney } from "@/domain/money";
import { calculateVolumeM3, estimateLineTotal, formatVolumeM3 } from "@/domain/pricing";

const MAX_QUANTITY = 99;

export function ProductPurchasePanel({ product }: { product: Product }) {
  const [dimensionIndex, setDimensionIndex] = useState(0);
  const [finishIndex, setFinishIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [quantityText, setQuantityText] = useState("1");
  const [added, setAdded] = useState(false);
  const addedTimer = useRef<number | null>(null);
  const { addItem } = useCart();

  useEffect(() => {
    return () => {
      if (addedTimer.current !== null) window.clearTimeout(addedTimer.current);
    };
  }, []);

  const dimension = product.dimensionOptions[dimensionIndex] ?? product.dimensionOptions[0];
  const finish = product.finishes[finishIndex] ?? product.finishes[0];

  const unitEstimate = useMemo(
    () => estimateLineTotal(product, dimension, 1),
    [product, dimension],
  );
  const totalEstimate = useMemo(
    () => calculateSafeLineTotal(unitEstimate.minor, quantity),
    [unitEstimate, quantity],
  );
  const volume = useMemo(() => calculateVolumeM3(dimension, quantity), [dimension, quantity]);

  function clampQuantity(next: number) {
    if (!Number.isFinite(next)) return 1;
    return Math.max(1, Math.min(MAX_QUANTITY, Math.floor(next)));
  }

  function applyQuantity(next: number) {
    const clamped = clampQuantity(next);
    setQuantity(clamped);
    setQuantityText(String(clamped));
  }

  function handleAdd() {
    addItem(product.slug, quantity, {
      dimensionLabel: dimension?.label,
      finish: finish?.name,
      unitEstimateMinor: unitEstimate.minor,
    });
    setAdded(true);
    if (addedTimer.current !== null) window.clearTimeout(addedTimer.current);
    addedTimer.current = window.setTimeout(() => {
      setAdded(false);
      addedTimer.current = null;
    }, 1400);
  }

  return (
    <div className="mt-8 space-y-7">
      <div>
        <div className="mb-3 flex items-baseline justify-between gap-3">
          <span className="text-muted font-mono text-[10px] tracking-[0.14em] uppercase">
            Dimension (T × W × L)
          </span>
          <span className="text-forest font-mono text-[11px]">{dimension?.label}</span>
        </div>
        <div className="grid gap-2 sm:grid-cols-3">
          {product.dimensionOptions.map((option, index) => {
            const selected = index === dimensionIndex;
            return (
              <button
                key={option.label}
                type="button"
                onClick={() => setDimensionIndex(index)}
                aria-pressed={selected}
                className={`min-h-11 border px-3 py-2.5 text-left font-mono text-[11px] tabular-nums transition-colors ${
                  selected
                    ? "border-forest bg-forest text-ivory"
                    : "border-border text-ink hover:border-forest/40 bg-white"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="mb-3 flex items-baseline justify-between gap-3">
          <span className="text-muted font-mono text-[10px] tracking-[0.14em] uppercase">
            Surface finish
          </span>
          <span className="text-forest font-mono text-[11px]">{finish?.name}</span>
        </div>
        <div className="grid gap-2 sm:grid-cols-3">
          {product.finishes.map((option, index) => {
            const selected = index === finishIndex;
            return (
              <button
                key={option.name}
                type="button"
                onClick={() => setFinishIndex(index)}
                aria-pressed={selected}
                className={`flex min-h-11 items-center gap-2.5 border px-3 py-2.5 text-left text-[12px] transition-colors ${
                  selected
                    ? "border-forest text-forest bg-white font-semibold"
                    : "border-border text-ink hover:border-forest/40 bg-transparent"
                }`}
              >
                <span
                  className="border-border h-4 w-4 flex-none rounded-sm border"
                  style={{ backgroundColor: option.swatchHex }}
                  aria-hidden
                />
                <span className="truncate">{option.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-border border bg-[#fbf9f4] p-4 sm:p-5">
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-forest text-[13px] font-semibold">Material-volume calculator</span>
          <span className="text-muted font-mono text-[9px] tracking-[0.12em] uppercase">
            Illustrative
          </span>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <span className="text-muted mb-1.5 block font-mono text-[10px] tracking-[0.1em] uppercase">
              Length
            </span>
            <p className="border-border bg-ivory text-forest flex min-h-10 items-center border px-3 font-mono text-sm tabular-nums">
              {dimension?.lengthMm ? `${(dimension.lengthMm / 1000).toFixed(2)} m` : "—"}
            </p>
          </div>
          <div>
            <label
              htmlFor="quantity"
              className="text-muted mb-1.5 block font-mono text-[10px] tracking-[0.1em] uppercase"
            >
              Quantity (units)
            </label>
            <div className="border-border flex min-h-10 items-center border bg-white">
              <button
                type="button"
                onClick={() => applyQuantity(quantity - 1)}
                className="text-forest inline-flex h-10 w-10 items-center justify-center hover:bg-[#f5f1e8]"
                aria-label="Decrease quantity"
              >
                <Minus className="h-3.5 w-3.5" aria-hidden />
              </button>
              <input
                id="quantity"
                type="number"
                inputMode="numeric"
                min={1}
                max={MAX_QUANTITY}
                value={quantityText}
                onChange={(event) => {
                  const raw = event.target.value;
                  setQuantityText(raw);
                  if (/^\d{1,3}$/.test(raw)) {
                    const parsed = Number(raw);
                    if (parsed >= 1 && parsed <= MAX_QUANTITY) setQuantity(parsed);
                  }
                }}
                onBlur={() => applyQuantity(Number(quantityText))}
                className="text-forest min-w-0 flex-1 bg-transparent px-2 text-center font-mono text-sm tabular-nums"
              />
              <button
                type="button"
                onClick={() => applyQuantity(quantity + 1)}
                className="text-forest inline-flex h-10 w-10 items-center justify-center hover:bg-[#f5f1e8]"
                aria-label="Increase quantity"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden />
              </button>
            </div>
          </div>
        </div>

        <div className="border-border mt-4 flex items-end justify-between gap-4 border-t pt-4">
          <div>
            <p className="text-muted font-mono text-[10px] tracking-[0.1em] uppercase">
              Total volume
            </p>
            <p className="text-forest mt-1 font-mono text-lg font-semibold tabular-nums">
              {formatVolumeM3(volume)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-muted font-mono text-[10px] tracking-[0.1em] uppercase">Estimate</p>
            <p className="text-walnut mt-1 font-mono text-lg font-semibold tabular-nums">
              {formatMoney(totalEstimate)}
            </p>
          </div>
        </div>
        <p className="text-muted mt-3 text-[11px] leading-5">
          Pricing basis: {pricingUnitLabels[product.pricingUnit]}. The estimate is illustrative and
          excludes delivery, cutting, treatment and finishing.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="button" onClick={handleAdd} className="sm:flex-1">
          {added ? (
            <>
              <Check className="h-4 w-4" aria-hidden /> Added to demo bag
            </>
          ) : (
            <>
              <ShoppingBag className="h-4 w-4" aria-hidden /> Add to demo bag
            </>
          )}
        </Button>
        <Button href="/shop" variant="secondary" size="md" className="sm:flex-1">
          Continue browsing
        </Button>
      </div>
      <p className="text-muted text-[11px] leading-5">
        Public interactive showcase — no order, payment or personal information is collected.
      </p>
    </div>
  );
}
