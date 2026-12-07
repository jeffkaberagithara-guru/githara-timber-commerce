import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/commerce/product-card";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { categories, products } from "@/domain/catalog";

export const metadata: Metadata = {
  title: "Shop timber, boards and finishes",
  description:
    "Browse the Githara Timber Co. demo catalogue of construction timber, boards, joinery, skirting, decking and finishes. All records are fictional and illustrative.",
};

export default function ShopPage() {
  return (
    <StorefrontShell>
      <section className="border-border bg-ivory border-b">
        <div className="container-editorial py-12 sm:py-16">
          <p className="text-walnut text-xs font-bold tracking-[0.18em] uppercase">Shop</p>
          <h1 className="font-display text-forest mt-4 max-w-3xl text-4xl leading-tight tracking-[-0.02em] sm:text-5xl">
            Timber, boards and finishes, specified clearly.
          </h1>
          <p className="text-muted mt-4 max-w-2xl text-base leading-7 sm:text-lg">
            This is a development catalogue. Every product, price and availability state below is a
            fictional demo record used to prove the shopping flow.
          </p>
        </div>
      </section>

      <section id="departments" className="border-border border-b bg-white">
        <div className="container-shell py-10">
          <h2 className="text-walnut text-xs font-bold tracking-[0.16em] uppercase">
            Browse by department
          </h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/categories/${category.slug}`}
                className="border-border bg-ivory text-forest hover:border-oak/50 hover:bg-subtle-surface inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors"
              >
                {category.name}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell py-12 sm:py-16">
        <div className="border-border flex flex-col gap-3 border-b pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-forest text-3xl leading-tight tracking-[-0.02em] sm:text-4xl">
              All demo products
            </h2>
            <p className="text-muted mt-2 text-sm leading-6">
              Prices are shown in Kenyan shillings with the selling unit stated on every record.
            </p>
          </div>
          <p className="text-muted font-mono text-xs tabular-nums">
            {products.length} demo records
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>

        <p className="border-border text-muted mt-10 rounded-[var(--radius-lg)] border bg-[#fbfaf6] p-5 text-sm leading-6">
          Demo notice: these records are fictional. Stock levels, prices, dimensions and
          availability must be replaced with verified Githara data before any commercial use.
        </p>
      </section>
    </StorefrontShell>
  );
}
