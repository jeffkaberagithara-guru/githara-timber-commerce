"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, SlidersHorizontal } from "lucide-react";
import { ProductCard } from "@/components/commerce/product-card";
import { categories, products } from "@/domain/catalog";

const sorts = [
  { value: "featured", label: "Featured" },
  { value: "name", label: "Name" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
] as const;
type Sort = (typeof sorts)[number]["value"];

export function ShopView() {
  const [category, setCategory] = useState("all");
  const [availability, setAvailability] = useState("all");
  const [sort, setSort] = useState<Sort>("featured");

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      const matchesCategory = category === "all" || p.categorySlug === category;
      const matchesAvailability = availability === "all" || p.availability === availability;
      return matchesCategory && matchesAvailability;
    });
    if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price.minor - b.price.minor);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price.minor - a.price.minor);
    if (sort === "featured") list = [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    return list;
  }, [category, availability, sort]);

  const active = [
    category !== "all" ? { k: "category", label: categories.find((c) => c.slug === category)?.name ?? category, clear: () => setCategory("all") } : null,
    availability !== "all" ? { k: "availability", label: availability === "quote-required" ? "Specification-led" : availability.replace("-", " "), clear: () => setAvailability("all") } : null,
  ].filter(Boolean) as { k: string; label: string; clear: () => void }[];

  return (
    <>
      <section id="departments" className="border-b border-border bg-[#fbf9f4]">
        <div className="container-editorial py-8 sm:py-10">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">Browse by department</h2>
            <span className="font-mono text-[10px] tabular-nums tracking-[0.08em] text-muted">{categories.length} departments</span>
          </div>
          <div className="mt-5 flex flex-wrap gap-x-2 gap-y-2">
            {categories.map((c, index) => (
              <Link key={c.slug} href={`/categories/${c.slug}`} className="group inline-flex items-center gap-3 rounded-full border border-border bg-ivory px-4 py-2.5 text-[13px] font-semibold text-forest transition-all hover:border-forest/25 hover:bg-white">
                <span className="font-mono text-[10px] tabular-nums text-muted">0{index + 1}</span>
                <span>{c.name}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-copper" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-ivory">
        <div className="container-editorial py-6">
          <div className="grid gap-4 md:grid-cols-3 md:items-end">
            <label className="block">
              <span className="mb-2 block font-mono text-[10px] tracking-[0.14em] text-muted uppercase">Department</span>
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full border border-border bg-[#fbf9f4] px-4 py-3 text-sm text-forest outline-none focus:border-forest/35">
                <option value="all">All departments</option>
                {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mb-2 block font-mono text-[10px] tracking-[0.14em] text-muted uppercase">Availability</span>
              <select value={availability} onChange={(e) => setAvailability(e.target.value)} className="w-full border border-border bg-[#fbf9f4] px-4 py-3 text-sm text-forest outline-none focus:border-forest/35">
                <option value="all">Any availability</option>
                <option value="in-stock">In stock</option>
                <option value="low-stock">Low stock</option>
                <option value="quote-required">Specification-led</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-2 block font-mono text-[10px] tracking-[0.14em] text-muted uppercase">Sort</span>
              <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="w-full border border-border bg-[#fbf9f4] px-4 py-3 text-sm text-forest outline-none focus:border-forest/35">
                {sorts.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
            </label>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
              <SlidersHorizontal className="h-3.5 w-3.5" /> {filtered.length} material{filtered.length === 1 ? "" : "s"}
            </span>
            {active.map((f) => (
              <button key={f.k} type="button" onClick={f.clear} className="inline-flex items-center gap-2 border border-border bg-white px-3 py-1.5 text-[11px] text-forest hover:border-forest/25">
                {f.label} <span className="text-muted">×</span>
              </button>
            ))}
            {active.length > 0 && <button type="button" onClick={() => { setCategory("all"); setAvailability("all"); }} className="ml-1 text-[11px] font-semibold text-copper underline decoration-copper/30 underline-offset-4">Clear</button>}
          </div>
        </div>
      </section>

      <section className="container-editorial py-12 sm:py-16">
        <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="editorial-label text-walnut">All materials</p>
            <h2 className="font-display mt-3 text-3xl leading-tight tracking-[-0.02em] text-forest sm:text-4xl">The full catalogue</h2>
          </div>
          <p className="font-mono text-[11px] tabular-nums tracking-[0.06em] text-muted">{filtered.length} shown / KES pricing</p>
        </div>

        {filtered.length > 0 ? (
          <div className="mt-10 grid gap-x-5 gap-y-10 md:grid-cols-2 xl:grid-cols-4">
            {filtered.map((product, index) => (
              <div key={product.slug} className="flex flex-col">
                <p className="mb-3 font-mono text-[10px] tabular-nums tracking-[0.1em] text-muted">REF. {String(index + 1).padStart(3, "0")}</p>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-10 max-w-xl border border-border bg-[#fbf9f4] p-8">
            <p className="font-display text-2xl text-forest">No materials match these filters.</p>
            <button type="button" onClick={() => { setCategory("all"); setAvailability("all"); }} className="mt-4 text-sm font-semibold text-forest underline decoration-copper/40 underline-offset-4">Clear filters</button>
          </div>
        )}

        <div className="mt-14 border border-border bg-[#fbf9f4] p-6 sm:p-7">
          <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">Catalogue note</p>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-muted">
            Curated showcase records. Prices, stock, dimensions and availability are illustrative only. No orders, payments, or personal information are collected.
          </p>
        </div>
      </section>
    </>
  );
}
