"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search, X } from "lucide-react";
import { products, pricingUnitLabels } from "@/domain/catalog";
import { formatMoney } from "@/domain/money";
import { useDialogFocus } from "@/lib/use-dialog-focus";

export function SearchDialog({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useDialogFocus(isOpen, panelRef, onClose, inputRef);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 5);
    return products
      .filter((product) =>
        `${product.name} ${product.summary} ${product.categoryName} ${product.species} ${product.sku}`
          .toLowerCase()
          .includes(q),
      )
      .slice(0, 6);
  }, [query]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="search-dialog-title"
      className={`fixed inset-0 z-[90] ${isOpen ? "" : "pointer-events-none"}`}
      aria-hidden={!isOpen}
      inert={!isOpen}
    >
      <button
        type="button"
        aria-label="Dismiss search"
        onClick={onClose}
        className={`bg-forest/40 absolute inset-0 backdrop-blur-sm transition-opacity duration-300 motion-reduce:transition-none ${isOpen ? "opacity-100" : "opacity-0"}`}
        tabIndex={isOpen ? 0 : -1}
      />
      <div
        ref={panelRef}
        tabIndex={-1}
        className={`border-border bg-ivory absolute inset-x-0 top-0 mx-auto w-full max-w-3xl border-b p-5 shadow-2xl transition-all duration-300 ease-out outline-none motion-reduce:transition-none sm:top-[8vh] sm:border sm:p-7 ${isOpen ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"}`}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-muted font-mono text-[10px] tracking-[0.16em] uppercase">
              Search the collection
            </p>
            <h2
              id="search-dialog-title"
              className="font-display text-forest mt-2 text-2xl tracking-[-0.02em]"
            >
              Find a material
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="border-border text-forest rounded-full border p-2 hover:bg-[#ebe6da]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="border-border focus-within:border-forest/40 mt-5 flex items-center gap-3 border bg-white px-4">
          <Search className="text-muted h-4 w-4" aria-hidden />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name, category, species or SKU…"
            aria-label="Search the catalogue"
            className="text-forest placeholder:text-muted min-h-12 w-full bg-transparent py-3 text-sm"
          />
        </div>

        <div className="mt-5 max-h-[52vh] overflow-auto">
          {!isOpen ? null : results.length === 0 ? (
            <div className="border-border border bg-[#fbf9f4] p-6">
              <p className="text-muted text-sm">
                No materials match “{query}”. Try a broader term.
              </p>
              <Link
                href="/shop"
                onClick={onClose}
                className="text-forest decoration-copper/40 mt-3 inline-block text-sm font-semibold underline underline-offset-4"
              >
                Browse the full collection
              </Link>
            </div>
          ) : (
            <ul className="divide-border border-border divide-y border-y">
              {results.map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/products/${product.slug}`}
                    onClick={onClose}
                    className="group flex items-center gap-4 py-3 transition-colors hover:bg-white/60"
                  >
                    <div className="relative h-14 w-12 flex-none overflow-hidden bg-[#e8e2d7]">
                      <Image
                        src={product.image}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="48px"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-muted font-mono text-[9px] tracking-[0.12em] uppercase">
                        {product.categoryName} · {product.sku}
                      </p>
                      <p className="text-forest mt-1 truncate text-sm font-semibold">
                        {product.name}
                      </p>
                      <p className="text-muted mt-0.5 font-mono text-[10px]">
                        {formatMoney(product.price)} {pricingUnitLabels[product.pricingUnit]}
                      </p>
                    </div>
                    <ArrowRight
                      className="text-muted group-hover:text-copper h-4 w-4 flex-none transition-transform group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="text-muted mt-4 flex items-center justify-between gap-3 font-mono text-[10px] tracking-[0.08em] uppercase">
          <span>{results.length} shown · local demo catalogue</span>
          <Link
            href="/search"
            onClick={onClose}
            className="text-forest hover:text-copper font-semibold"
          >
            Advanced search →
          </Link>
        </div>
      </div>
    </div>
  );
}
