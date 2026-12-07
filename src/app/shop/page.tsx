import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProductCard } from "@/components/commerce/product-card";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { categories, products } from "@/domain/catalog";

export const metadata: Metadata = {
  title: "Shop timber, boards and finishes",
  description:
    "Browse the Githara Timber Co. catalogue of construction timber, boards, joinery, decking and finishes. Development build uses illustrative demo records.",
};

export default function ShopPage() {
  return (
    <StorefrontShell>
      <section className="border-b border-border bg-ivory">
        <div className="container-editorial grid gap-8 py-12 sm:py-16 lg:grid-cols-12 lg:items-end lg:py-20">
          <div className="lg:col-span-7">
            <p className="editorial-label flex items-center gap-3 text-walnut">
              <span className="inline-block h-px w-8 bg-copper" />
              The Collection
            </p>
            <h1 className="font-display mt-5 max-w-3xl text-4xl leading-[0.95] tracking-[-0.03em] text-forest sm:text-5xl lg:text-6xl">
              Timber, boards &amp; finishes, specified clearly.
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-md text-[15px] leading-7 text-muted lg:ml-auto">
              Every material is presented with its dimensions, selling unit and availability state.
              Records shown are illustrative demo data for this development build.
            </p>
          </div>
        </div>
      </section>

      <section id="departments" className="border-b border-border bg-[#fbf9f4]">
        <div className="container-editorial py-8 sm:py-10">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">Browse by department</h2>
            <span className="font-mono text-[10px] tabular-nums tracking-[0.08em] text-muted">{categories.length} departments</span>
          </div>
          <div className="mt-5 flex flex-wrap gap-x-2 gap-y-2">
            {categories.map((category, index) => (
              <Link
                key={category.slug}
                href={`/categories/${category.slug}`}
                className="group inline-flex items-center gap-3 rounded-full border border-border bg-ivory px-4 py-2.5 text-[13px] font-semibold text-forest transition-all hover:border-forest/25 hover:bg-white"
              >
                <span className="font-mono text-[10px] tabular-nums text-muted">0{index + 1}</span>
                <span>{category.name}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-copper" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-editorial py-12 sm:py-16">
        <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="editorial-label text-walnut">All materials</p>
            <h2 className="font-display mt-3 text-3xl leading-tight tracking-[-0.02em] text-forest sm:text-4xl">
              The full catalogue
            </h2>
          </div>
          <p className="font-mono text-[11px] tabular-nums tracking-[0.06em] text-muted">
            {products.length} records / KES pricing
          </p>
        </div>

        <div className="mt-10 grid gap-x-5 gap-y-10 md:grid-cols-2 xl:grid-cols-4">
          {products.map((product, index) => (
            <div key={product.slug} className="flex flex-col">
              <p className="mb-3 font-mono text-[10px] tabular-nums tracking-[0.1em] text-muted">
                REF. {String(index + 1).padStart(3, "0")}
              </p>
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <div className="mt-14 border border-border bg-[#fbf9f4] p-6 sm:p-7">
          <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">Catalogue note</p>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-muted">
            These records are fictional demo data. Stock levels, prices, dimensions and availability must be replaced with verified Githara business data before any commercial use. No payment is collected in this build.
          </p>
        </div>
      </section>
    </StorefrontShell>
  );
}
