"use client";

import { useState } from "react";
import { useCart } from "@/components/cart/cart-provider";
import { Button } from "@/components/ui/button";

const finishes = ["Natural", "Sealed", "Matte clear"] as const;

export function ProductPurchasePanel({
  slug,
  options,
}: {
  slug: string;
  options: string[];
}) {
  const [option, setOption] = useState(options[0] ?? "Standard");
  const [finish, setFinish] = useState<(typeof finishes)[number]>("Natural");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem, openCart } = useCart();

  function handleAdd() {
    addItem(slug, qty, { option, finish });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  }

  return (
    <div className="mt-7 border-t border-border pt-7">
      <p className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase">Demo selection</p>
      <p className="mt-3 text-sm leading-6 text-muted">
        Explore how this material would be configured. Selections are local only — no order, payment, or personal details are collected.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block font-mono text-[10px] tracking-[0.12em] text-muted uppercase">Size / format</span>
          <select value={option} onChange={(e) => setOption(e.target.value)} className="w-full border border-border bg-white px-4 py-3 text-sm text-forest outline-none focus:border-forest/35">
            {options.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="mb-2 block font-mono text-[10px] tracking-[0.12em] text-muted uppercase">Finish (visual)</span>
          <select value={finish} onChange={(e) => setFinish(e.target.value as (typeof finishes)[number])} className="w-full border border-border bg-white px-4 py-3 text-sm text-forest outline-none focus:border-forest/35">
            {finishes.map((f) => <option key={f} value={f}>{f}</option>)}
          </select>
        </label>
      </div>

      <div className="mt-4 flex items-end gap-4">
        <label className="block">
          <span className="mb-2 block font-mono text-[10px] tracking-[0.12em] text-muted uppercase">Quantity</span>
          <input type="number" min={1} max={99} value={qty} onChange={(e) => setQty(Math.max(1, Math.min(99, Number(e.target.value) || 1)))} className="w-24 border border-border bg-white px-4 py-3 text-sm text-forest outline-none focus:border-forest/35" />
        </label>
        <p className="pb-3 text-xs leading-5 text-muted">
          Selected: <span className="text-forest">{option}</span> · <span className="text-forest">{finish}</span> <span className="text-muted">(illustrative)</span>
        </p>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <Button type="button" onClick={handleAdd} className="sm:flex-1">{added ? "Added to demo bag" : "Add to demo bag"}</Button>
        <Button type="button" variant="secondary" size="md" className="sm:flex-1" onClick={openCart}>View demo bag</Button>
      </div>
    </div>
  );
}
