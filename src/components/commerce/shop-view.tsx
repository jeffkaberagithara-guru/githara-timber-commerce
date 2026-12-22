"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowUpRight, Search, SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "@/components/commerce/product-card";
import { categories, products } from "@/domain/catalog";

const sorts = [
  { value: "featured", label: "Featured" },
  { value: "name", label: "Name (A–Z)" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
] as const;

type Sort = (typeof sorts)[number]["value"];

function isCategorySlug(value: string | null): value is string {
  return Boolean(value && categories.some((category) => category.slug === value));
}

function isSort(value: string | null): value is Sort {
  return Boolean(value && sorts.some((option) => option.value === value));
}

export function ShopView() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const categoryParam = searchParams.get("category");
  const category = isCategorySlug(categoryParam) ? categoryParam : "all";
  const query = searchParams.get("q") ?? "";
  const sortParam = searchParams.get("sort");
  const sort = isSort(sortParam) ? sortParam : "featured";
  const [filtersOpen, setFiltersOpen] = useState(false);

  const applyFilters = useCallback(
    (
      updates: { category?: string; query?: string; sort?: Sort },
      mode: "push" | "replace" = "push",
    ) => {
      const nextCategory = updates.category ?? category;
      const nextQuery = updates.query ?? query;
      const nextSort = updates.sort ?? sort;
      const params = new URLSearchParams(searchParams.toString());

      if (nextCategory === "all") params.delete("category");
      else params.set("category", nextCategory);
      if (nextQuery) params.set("q", nextQuery);
      else params.delete("q");
      if (nextSort === "featured") params.delete("sort");
      else params.set("sort", nextSort);

      const next = params.toString();
      const href = next ? `${pathname}?${next}` : pathname;
      if (mode === "replace") router.replace(href, { scroll: false });
      else router.push(href, { scroll: false });
    },
    [category, query, sort, searchParams, pathname, router],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter((product) => {
      const matchesCategory = category === "all" || product.categorySlug === category;
      if (!matchesCategory) return false;
      if (!q) return true;
      return `${product.name} ${product.summary} ${product.description} ${product.categoryName} ${product.species} ${product.sku}`
        .toLowerCase()
        .includes(q);
    });

    if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price.minor - b.price.minor);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price.minor - a.price.minor);
    if (sort === "featured")
      list = [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    return list;
  }, [category, query, sort]);

  const activeFilters = [
    category !== "all"
      ? {
          key: "category",
          label: categories.find((entry) => entry.slug === category)?.name ?? category,
          clear: () => applyFilters({ category: "all" }),
        }
      : null,
    query.trim()
      ? { key: "query", label: `“${query.trim()}”`, clear: () => applyFilters({ query: "" }) }
      : null,
  ].filter(Boolean) as { key: string; label: string; clear: () => void }[];

  return (
    <>
      <section className="border-border border-b bg-[#fbf9f4]">
        <div className="container-editorial py-8 sm:py-10">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-muted font-mono text-[10px] tracking-[0.16em] uppercase">
              Browse by collection
            </h2>
            <span className="text-muted font-mono text-[10px] tracking-[0.08em] tabular-nums">
              {categories.length} collections
            </span>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => applyFilters({ category: "all" })}
              aria-pressed={category === "all"}
              className={`inline-flex items-center gap-3 rounded-full border px-4 py-2.5 text-[13px] font-semibold transition-colors ${
                category === "all"
                  ? "border-forest bg-forest text-ivory"
                  : "border-border bg-ivory text-forest hover:border-forest/25 hover:bg-white"
              }`}
            >
              All materials
              <span className="font-mono text-[10px] tabular-nums opacity-70">
                {products.length}
              </span>
            </button>
            {categories.map((entry, index) => {
              const count = products.filter(
                (product) => product.categorySlug === entry.slug,
              ).length;
              const selected = category === entry.slug;
              return (
                <button
                  key={entry.slug}
                  type="button"
                  onClick={() => applyFilters({ category: entry.slug })}
                  aria-pressed={selected}
                  className={`group inline-flex items-center gap-3 rounded-full border px-4 py-2.5 text-[13px] font-semibold transition-colors ${
                    selected
                      ? "border-forest bg-forest text-ivory"
                      : "border-border bg-ivory text-forest hover:border-forest/25 hover:bg-white"
                  }`}
                >
                  <span className="font-mono text-[10px] tabular-nums opacity-75">
                    0{index + 1}
                  </span>
                  <span>{entry.name}</span>
                  <span className="font-mono text-[10px] tabular-nums opacity-75">{count}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden
                  />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-border bg-ivory border-b">
        <div className="container-editorial py-6">
          <div className="flex items-center justify-between gap-3 sm:hidden">
            <button
              type="button"
              onClick={() => setFiltersOpen((value) => !value)}
              aria-expanded={filtersOpen}
              className="border-border text-forest inline-flex min-h-11 items-center gap-2 border bg-white px-4 text-sm font-semibold"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden />
              Filters
            </button>
          </div>

          <div
            className={`${filtersOpen ? "mt-4 grid" : "hidden"} gap-4 sm:mt-0 sm:grid sm:grid-cols-3 sm:items-end`}
          >
            <label className="block sm:col-span-1">
              <span className="text-muted mb-2 flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] uppercase">
                <Search className="h-3.5 w-3.5" aria-hidden /> Search
              </span>
              <input
                value={query}
                onChange={(event) => applyFilters({ query: event.target.value }, "replace")}
                placeholder="Name, species, SKU…"
                className="border-border text-forest placeholder:text-muted focus:border-forest/35 w-full border bg-[#fbf9f4] px-4 py-3 text-sm transition-colors"
              />
            </label>
            <label className="block">
              <span className="text-muted mb-2 block font-mono text-[10px] tracking-[0.14em] uppercase">
                Collection
              </span>
              <select
                value={category}
                onChange={(event) => applyFilters({ category: event.target.value })}
                className="border-border text-forest focus:border-forest/35 w-full border bg-[#fbf9f4] px-4 py-3 text-sm"
              >
                <option value="all">All collections</option>
                {categories.map((entry) => (
                  <option key={entry.slug} value={entry.slug}>
                    {entry.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="text-muted mb-2 block font-mono text-[10px] tracking-[0.14em] uppercase">
                Sort
              </span>
              <select
                value={sort}
                onChange={(event) => applyFilters({ sort: event.target.value as Sort })}
                className="border-border text-forest focus:border-forest/35 w-full border bg-[#fbf9f4] px-4 py-3 text-sm"
              >
                {sorts.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span
              aria-live="polite"
              className="text-muted inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] uppercase"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden /> {filtered.length} material
              {filtered.length === 1 ? "" : "s"}
            </span>
            {activeFilters.map((filter) => (
              <button
                key={filter.key}
                type="button"
                onClick={filter.clear}
                className="border-border text-forest hover:border-forest/25 inline-flex items-center gap-2 border bg-white px-3 py-1.5 text-[11px]"
              >
                {filter.label} <X className="h-3 w-3" aria-hidden />
              </button>
            ))}
            {activeFilters.length > 0 && (
              <button
                type="button"
                onClick={() => applyFilters({ category: "all", query: "" })}
                className="text-walnut decoration-copper/30 ml-1 text-[11px] font-semibold underline underline-offset-4"
              >
                Clear all
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="container-editorial py-12 sm:py-16">
        <div className="border-border flex flex-col gap-4 border-b pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="editorial-label text-walnut">The collection</p>
            <h2 className="font-display text-forest mt-3 text-3xl leading-tight tracking-[-0.02em] sm:text-4xl">
              {category === "all"
                ? "All materials"
                : categories.find((entry) => entry.slug === category)?.name}
            </h2>
          </div>
          <p className="text-muted font-mono text-[11px] tracking-[0.06em] tabular-nums">
            {filtered.length} shown / KES pricing
          </p>
        </div>

        {filtered.length > 0 ? (
          <div className="mt-10 grid gap-x-5 gap-y-10 md:grid-cols-2 xl:grid-cols-4">
            {filtered.map((product, index) => (
              <div key={product.slug} className="flex flex-col">
                <p className="text-muted mb-3 font-mono text-[10px] tracking-[0.1em] tabular-nums">
                  REF. {String(index + 1).padStart(3, "0")}
                </p>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <div className="border-border mt-10 max-w-xl border bg-[#fbf9f4] p-8">
            <p className="font-display text-forest text-2xl">No materials match this search.</p>
            <p className="text-muted mt-3 text-sm leading-6">
              Try a broader term, another collection, or clear the filters. This is a small curated
              demo catalogue.
            </p>
            <button
              type="button"
              onClick={() => applyFilters({ category: "all", query: "" })}
              className="text-forest decoration-copper/40 mt-5 text-sm font-semibold underline underline-offset-4"
            >
              Reset the catalogue
            </button>
          </div>
        )}

        <div className="border-border mt-14 flex flex-col gap-3 border bg-[#fbf9f4] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <p className="text-muted max-w-2xl text-sm leading-6">
            Curated showcase records. Prices, stock indicators, dimensions and technical values are
            illustrative only. No orders, payments or personal information are collected.
          </p>
          <Link
            href="/journal"
            className="text-forest decoration-copper/40 shrink-0 text-sm font-semibold underline underline-offset-4"
          >
            Read material guides
          </Link>
        </div>
      </section>
    </>
  );
}
