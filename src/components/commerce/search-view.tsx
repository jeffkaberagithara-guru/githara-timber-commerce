"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, SlidersHorizontal } from "lucide-react";
import { ProductCard } from "@/components/commerce/product-card";
import { PageIntro } from "@/components/layout/page-intro";
import { categories, products } from "@/domain/catalog";

const sorts = [
  { value: "featured", label: "Featured" },
  { value: "name", label: "Name" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
] as const;

type Sort = (typeof sorts)[number]["value"];

export function SearchView() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [availability, setAvailability] = useState("all");
  const [sort, setSort] = useState<Sort>("featured");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter((p) => {
      const hay = `${p.name} ${p.summary} ${p.categoryName} ${p.species} ${p.sku}`.toLowerCase();
      const matchesQuery = !q || hay.includes(q);
      const matchesCategory = category === "all" || p.categorySlug === category;
      const matchesAvailability = availability === "all" || p.availability === availability;
      return matchesQuery && matchesCategory && matchesAvailability;
    });
    if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price.minor - b.price.minor);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price.minor - a.price.minor);
    return list;
  }, [query, category, availability, sort]);

  const activeFilters = [
    category !== "all" ? { key: "category", label: categories.find((c) => c.slug === category)?.name ?? category, clear: () => setCategory("all") } : null,
    availability !== "all" ? { key: "availability", label: availability.replace("-", " "), clear: () => setAvailability("all") } : null,
    query.trim() ? { key: "query", label: `"${query.trim()}"`, clear: () => setQuery("") } : null,
  ].filter(Boolean) as { key: string; label: string; clear: () => void }[];

  return (
    <>
      <PageIntro
        eyebrow="Search the collection"
        title="Find a material."
        description="Search and filter this curated showcase catalogue locally in your browser. No accounts, no tracking, no personal data."
      />

      <section className="border-b border-border bg-[#fbf9f4]">
        <div className="container-editorial py-8">
          <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
            <label className="block lg:col-span-5">
              <span className="mb-2 flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                <Search className="h-3.5 w-3.5" /> Search
              </span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search timber, boards, finishes…"
                className="w-full border border-border bg-white px-4 py-3 text-sm text-forest outline-none transition-colors placeholder:text-muted/70 focus:border-forest/35"
              />
            </label>
            <label className="block lg:col-span-3">
              <span className="mb-2 block font-mono text-[10px] tracking-[0.14em] text-muted uppercase">Department</span>
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full border border-border bg-white px-4 py-3 text-sm text-forest outline-none focus:border-forest/35">
                <option value="all">All departments</option>
                {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
              </select>
            </label>
            <label className="block lg:col-span-2">
              <span className="mb-2 block font-mono text-[10px] tracking-[0.14em] text-muted uppercase">Availability</span>
              <select value={availability} onChange={(e) => setAvailability(e.target.value)} className="w-full border border-border bg-white px-4 py-3 text-sm text-forest outline-none focus:border-forest/35">
                <option value="all">Any</option>
                <option value="in-stock">In stock</option>
                <option value="low-stock">Low stock</option>
                <option value="quote-required">Specification-led</option>
              </select>
            </label>
            <label className="block lg:col-span-2">
              <span className="mb-2 block font-mono text-[10px] tracking-[0.14em] text-muted uppercase">Sort</span>
              <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="w-full border border-border bg-white px-4 py-3 text-sm text-forest outline-none focus:border-forest/35">
                {sorts.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
            </label>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
              <SlidersHorizontal className="h-3.5 w-3.5" /> {filtered.length} result{filtered.length === 1 ? "" : "s"}
            </span>
            {activeFilters.map((f) => (
              <button key={f.key} type="button" onClick={f.clear} className="inline-flex items-center gap-2 border border-border bg-white px-3 py-1.5 text-[11px] text-forest hover:border-forest/25">
                {f.label} <span className="text-muted">×</span>
              </button>
            ))}
            {activeFilters.length > 0 && (
              <button type="button" onClick={() => { setQuery(""); setCategory("all"); setAvailability("all"); }} className="ml-1 text-[11px] font-semibold text-copper underline decoration-copper/30 underline-offset-4">Clear all</button>
            )}
          </div>
        </div>
      </section>

      <section className="container-editorial py-12 sm:py-16">
        {filtered.length > 0 ? (
          <div className="grid gap-x-5 gap-y-10 md:grid-cols-2 xl:grid-cols-4">
            {filtered.map((product, index) => (
              <div key={product.slug} className="flex flex-col">
                <p className="mb-3 font-mono text-[10px] tabular-nums tracking-[0.1em] text-muted">REF. {String(index + 1).padStart(3, "0")}</p>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <div className="max-w-xl border border-border bg-[#fbf9f4] p-8">
            <p className="font-display text-2xl text-forest">No materials match.</p>
            <p className="mt-3 text-sm leading-6 text-muted">Try a broader search or clear a filter. This is a small curated showcase catalogue.</p>
            <button type="button" onClick={() => { setQuery(""); setCategory("all"); setAvailability("all"); }} className="mt-5 text-sm font-semibold text-forest underline decoration-copper/40 underline-offset-4">Clear filters</button>
          </div>
        )}

        <div className="mt-14 border-t border-border pt-6">
          <p className="text-sm text-muted">Looking for a department? <Link href="/shop#departments" className="font-semibold text-forest underline decoration-copper/40 underline-offset-4">Browse by department</Link>.</p>
        </div>
      </section>
    </>
  );
}
