"use client";

import { useCallback, useMemo } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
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

const availabilities = ["in-stock", "low-stock", "quote-required"] as const;

function isSort(value: string | null): value is Sort {
  return Boolean(value && sorts.some((option) => option.value === value));
}

function isAvailability(value: string | null): value is (typeof availabilities)[number] {
  return Boolean(value && availabilities.includes(value as (typeof availabilities)[number]));
}

function isCategorySlug(value: string | null): value is string {
  return Boolean(value && categories.some((category) => category.slug === value));
}

export function SearchView() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const query = searchParams.get("q") ?? "";
  const categoryParam = searchParams.get("category");
  const category = isCategorySlug(categoryParam) ? categoryParam : "all";
  const availabilityParam = searchParams.get("availability");
  const availability = isAvailability(availabilityParam) ? availabilityParam : "all";
  const sortParam = searchParams.get("sort");
  const sort = isSort(sortParam) ? sortParam : "featured";

  const applyFilters = useCallback(
    (
      updates: {
        query?: string;
        category?: string;
        availability?: string;
        sort?: Sort;
      },
      mode: "push" | "replace" = "push",
    ) => {
      const nextQuery = updates.query ?? query;
      const nextCategory = updates.category ?? category;
      const nextAvailability = updates.availability ?? availability;
      const nextSort = updates.sort ?? sort;
      const params = new URLSearchParams(searchParams.toString());

      if (nextQuery) params.set("q", nextQuery);
      else params.delete("q");
      if (nextCategory === "all") params.delete("category");
      else params.set("category", nextCategory);
      if (nextAvailability === "all") params.delete("availability");
      else params.set("availability", nextAvailability);
      if (nextSort === "featured") params.delete("sort");
      else params.set("sort", nextSort);

      const next = params.toString();
      const href = next ? `${pathname}?${next}` : pathname;
      if (mode === "replace") router.replace(href, { scroll: false });
      else router.push(href, { scroll: false });
    },
    [query, category, availability, sort, searchParams, pathname, router],
  );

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
    category !== "all"
      ? {
          key: "category",
          label: categories.find((c) => c.slug === category)?.name ?? category,
          clear: () => applyFilters({ category: "all" }),
        }
      : null,
    availability !== "all"
      ? {
          key: "availability",
          label: availability.replace("-", " "),
          clear: () => applyFilters({ availability: "all" }),
        }
      : null,
    query.trim()
      ? { key: "query", label: `"${query.trim()}"`, clear: () => applyFilters({ query: "" }) }
      : null,
  ].filter(Boolean) as { key: string; label: string; clear: () => void }[];

  return (
    <>
      <PageIntro
        eyebrow="Search the collection"
        title="Find a material."
        description="Search and filter this curated showcase catalogue locally in your browser. No accounts, no tracking, no personal data."
      />

      <section className="border-border border-b bg-[#fbf9f4]">
        <div className="container-editorial py-8">
          <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
            <label className="block lg:col-span-5">
              <span className="text-muted mb-2 flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] uppercase">
                <Search className="h-3.5 w-3.5" /> Search
              </span>
              <input
                value={query}
                onChange={(e) => applyFilters({ query: e.target.value }, "replace")}
                placeholder="Search timber, boards, finishes…"
                className="border-border text-forest placeholder:text-muted focus:border-forest/35 w-full border bg-white px-4 py-3 text-sm transition-colors"
              />
            </label>
            <label className="block lg:col-span-3">
              <span className="text-muted mb-2 block font-mono text-[10px] tracking-[0.14em] uppercase">
                Collection
              </span>
              <select
                value={category}
                onChange={(e) => applyFilters({ category: e.target.value })}
                className="border-border text-forest focus:border-forest/35 w-full border bg-white px-4 py-3 text-sm transition-colors"
              >
                <option value="all">All collections</option>
                {categories.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="block lg:col-span-2">
              <span className="text-muted mb-2 block font-mono text-[10px] tracking-[0.14em] uppercase">
                Availability
              </span>
              <select
                value={availability}
                onChange={(e) => applyFilters({ availability: e.target.value })}
                className="border-border text-forest focus:border-forest/35 w-full border bg-white px-4 py-3 text-sm transition-colors"
              >
                <option value="all">Any</option>
                <option value="in-stock">In stock</option>
                <option value="low-stock">Low stock</option>
                <option value="quote-required">Specification-led</option>
              </select>
            </label>
            <label className="block lg:col-span-2">
              <span className="text-muted mb-2 block font-mono text-[10px] tracking-[0.14em] uppercase">
                Sort
              </span>
              <select
                value={sort}
                onChange={(e) => applyFilters({ sort: e.target.value as Sort })}
                className="border-border text-forest focus:border-forest/35 w-full border bg-white px-4 py-3 text-sm transition-colors"
              >
                {sorts.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span
              aria-live="polite"
              className="text-muted inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] uppercase"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" /> {filtered.length} result
              {filtered.length === 1 ? "" : "s"}
            </span>
            {activeFilters.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={f.clear}
                className="border-border text-forest hover:border-forest/25 inline-flex items-center gap-2 border bg-white px-3 py-1.5 text-[11px]"
              >
                {f.label} <span className="text-muted">×</span>
              </button>
            ))}
            {activeFilters.length > 0 && (
              <button
                type="button"
                onClick={() => applyFilters({ query: "", category: "all", availability: "all" })}
                className="text-walnut decoration-copper/30 ml-1 text-[11px] font-semibold underline underline-offset-4"
              >
                Clear all
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="container-editorial py-12 sm:py-16">
        <h2 className="sr-only">Search results</h2>
        {filtered.length > 0 ? (
          <div className="grid gap-x-5 gap-y-10 md:grid-cols-2 xl:grid-cols-4">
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
          <div className="border-border max-w-xl border bg-[#fbf9f4] p-8">
            <p className="font-display text-forest text-2xl">No materials match.</p>
            <p className="text-muted mt-3 text-sm leading-6">
              Try a broader search or clear a filter. This is a small curated showcase catalogue.
            </p>
            <button
              type="button"
              onClick={() => applyFilters({ query: "", category: "all", availability: "all" })}
              className="text-forest decoration-copper/40 mt-5 text-sm font-semibold underline underline-offset-4"
            >
              Clear filters
            </button>
          </div>
        )}

        <div className="border-border mt-14 border-t pt-6">
          <p className="text-muted text-sm">
            Prefer the full catalogue?{" "}
            <Link
              href="/shop"
              className="text-forest decoration-copper/40 font-semibold underline underline-offset-4"
            >
              Browse all materials
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
