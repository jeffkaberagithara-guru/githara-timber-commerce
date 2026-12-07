import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Ruler, ShieldCheck, Truck } from "lucide-react";
import { addToCartAction } from "@/app/cart/actions";
import { ProductCard } from "@/components/commerce/product-card";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SubmitButton } from "@/components/ui/submit-button";
import { MAX_LINE_QUANTITY } from "@/domain/cart";
import {
  availabilityLabels,
  availabilityTones,
  getCategoryBySlug,
  getProductBySlug,
  getProductsByCategory,
  pricingUnitLabels,
  products,
} from "@/domain/catalog";
import { formatMoney } from "@/domain/money";
import { calculateAreaM2, calculateVolumeM3, formatAreaM2, formatVolumeM3 } from "@/domain/pricing";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product not found" };
  }
  return {
    title: product.name,
    description: product.summary,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  const category = getCategoryBySlug(product.categorySlug);
  const isQuoteBased = product.availability === "quote-required";
  const relatedProducts = getProductsByCategory(product.categorySlug)
    .filter((item) => item.slug !== product.slug)
    .slice(0, 4);
  const volumePerUnit = product.size ? calculateVolumeM3(product.size, 1) : 0;
  const areaPerUnit =
    product.size && product.pricingUnit === "sheet" ? calculateAreaM2(product.size, 1) : 0;

  const availabilityNote = {
    "in-stock": "Available for collection or delivery confirmation in this demo.",
    "low-stock": "Limited demo stock. Confirm the quantity before dispatch.",
    "quote-required":
      "Quote-based item. Add it to your request and the specification, price and lead time are confirmed before any order is accepted.",
  }[product.availability];

  return (
    <StorefrontShell>
      <section className="container-editorial py-6 sm:py-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.1em] text-muted uppercase">
          <Link href="/shop" className="transition-colors hover:text-forest">Shop</Link>
          <ChevronRight className="h-3 w-3" aria-hidden />
          <Link href={`/categories/${product.categorySlug}`} className="transition-colors hover:text-forest">
            {product.categoryName}
          </Link>
          <ChevronRight className="h-3 w-3" aria-hidden />
          <span className="text-forest">{product.name}</span>
        </nav>
      </section>

      <section className="container-editorial grid gap-10 pb-16 lg:grid-cols-12 lg:items-start lg:gap-12 lg:pb-24">
        <div className="space-y-4 lg:col-span-7">
          <div className="relative aspect-[4/5] overflow-hidden bg-[#e8e2d7] sm:aspect-[4/3]">
            <Image
              src={product.image}
              alt={`${product.name} demo product image`}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
            <div className="absolute left-4 top-4 sm:left-6 sm:top-6">
              <div className="border border-white/20 bg-forest/78 px-3 py-2 backdrop-blur-sm">
                <p className="font-mono text-[9px] tracking-[0.14em] text-oak uppercase">Demo image</p>
              </div>
            </div>
          </div>
          <div className="grid gap-px border border-border bg-border sm:grid-cols-3">
            <div className="bg-ivory p-4">
              <Ruler className="h-4 w-4 text-walnut" aria-hidden />
              <p className="mt-3 text-[13px] font-semibold text-forest">Unit stated</p>
              <p className="mt-1 text-xs leading-5 text-muted">Price always shows its selling unit.</p>
            </div>
            <div className="bg-ivory p-4">
              <ShieldCheck className="h-4 w-4 text-walnut" aria-hidden />
              <p className="mt-3 text-[13px] font-semibold text-forest">Stock shown honestly</p>
              <p className="mt-1 text-xs leading-5 text-muted">Quote and low-stock states are explicit.</p>
            </div>
            <div className="bg-ivory p-4">
              <Truck className="h-4 w-4 text-walnut" aria-hidden />
              <p className="mt-3 text-[13px] font-semibold text-forest">Fulfilment confirmed</p>
              <p className="mt-1 text-xs leading-5 text-muted">Delivery is quoted; no fee is invented.</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 lg:pt-2">
          <div className="flex items-start justify-between gap-4">
            <p className="font-mono text-[10px] tracking-[0.16em] text-walnut uppercase">{product.categoryName}</p>
            <Badge tone={availabilityTones[product.availability]}>
              {availabilityLabels[product.availability]}
            </Badge>
          </div>
          <h1 className="font-display mt-4 text-4xl leading-[0.95] tracking-[-0.03em] text-forest sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-3 font-mono text-[11px] tracking-[0.04em] text-muted">{product.species}</p>

          <div className="mt-7 flex items-end gap-3 border-b border-border pb-7">
            <p className="font-display text-4xl leading-none tracking-[-0.02em] text-forest tabular-nums">
              {formatMoney(product.price)}
            </p>
            <p className="mb-1 text-sm text-muted">{pricingUnitLabels[product.pricingUnit]}</p>
          </div>

          <p className="mt-6 text-[15px] leading-7 text-ink/85">{product.description}</p>

          <dl className="mt-7 border-y border-border">
            {[
              ["SKU", product.sku, true],
              ["Dimensions", product.dimensions, true],
              ["Species / material", product.species, false],
              ["Selling unit", pricingUnitLabels[product.pricingUnit], false],
              ...(volumePerUnit > 0 ? [["Approx. volume / unit", formatVolumeM3(volumePerUnit), false] as const] : []),
              ...(areaPerUnit > 0 ? [["Approx. area / sheet", formatAreaM2(areaPerUnit), false] as const] : []),
            ].map(([label, value, mono]) => (
              <div key={String(label)} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-4 border-b border-border/70 py-3 last:border-0">
                <dt className="text-[13px] text-muted">{label}</dt>
                <dd className={mono ? "font-mono text-[12px] tabular-nums text-ink" : "text-[13px] text-ink"}>{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 border border-border bg-[#fbf9f4] p-4">
            <p className="font-mono text-[9px] tracking-[0.14em] text-muted uppercase">Availability note</p>
            <p className="mt-2 text-sm leading-6 text-muted">{availabilityNote}</p>
          </div>

          <form action={addToCartAction} className="mt-7 border-t border-border pt-7">
            <input type="hidden" name="slug" value={product.slug} />
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
              <div className="w-full sm:w-28">
                <label htmlFor="quantity" className="block font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
                  Quantity
                </label>
                <input
                  id="quantity"
                  name="quantity"
                  type="number"
                  min={1}
                  max={MAX_LINE_QUANTITY}
                  defaultValue={1}
                  className="mt-2 min-h-12 w-full border border-border bg-white px-4 py-3 font-mono text-sm tabular-nums text-ink"
                />
              </div>
              <SubmitButton className="w-full sm:flex-1" pendingLabel="Adding...">
                {isQuoteBased ? "Add to quote request" : "Add to bag"}
              </SubmitButton>
            </div>
          </form>

          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <Button href="/cart" variant="secondary" size="md" className="sm:flex-1">
              View bag
            </Button>
            <Button href={`/categories/${product.categorySlug}`} variant="tertiary" size="md" className="sm:flex-1 sm:justify-center">
              Back to {category?.name ?? product.categoryName}
            </Button>
          </div>

          <p className="mt-7 text-[11px] leading-5 text-muted">
            Demo product record. Prices, availability and specifications are illustrative and must be verified before commercial use. No payment is taken in this build.
          </p>
        </div>
      </section>

      {relatedProducts.length > 0 ? (
        <section className="border-border border-t bg-white py-14">
          <div className="container-shell">
            <div className="border-border flex items-end justify-between gap-4 border-b pb-4">
              <h2 className="font-display text-forest text-3xl leading-tight tracking-[-0.02em]">
                More in {product.categoryName}
              </h2>
              <Link
                href={`/categories/${product.categorySlug}`}
                className="text-forest decoration-oak/40 text-sm font-semibold underline-offset-4 hover:underline"
              >
                View department
              </Link>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {relatedProducts.map((item) => (
                <ProductCard key={item.slug} product={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </StorefrontShell>
  );
}
