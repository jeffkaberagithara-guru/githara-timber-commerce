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
      <section className="container-editorial py-8 sm:py-10">
        <nav
          aria-label="Breadcrumb"
          className="text-muted flex flex-wrap items-center gap-1 text-sm"
        >
          <Link href="/shop" className="hover:text-forest hover:underline">
            Shop
          </Link>
          <ChevronRight className="h-4 w-4" aria-hidden />
          <Link
            href={`/categories/${product.categorySlug}`}
            className="hover:text-forest hover:underline"
          >
            {product.categoryName}
          </Link>
          <ChevronRight className="h-4 w-4" aria-hidden />
          <span className="text-forest">{product.name}</span>
        </nav>
      </section>

      <section className="container-shell grid gap-10 pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <div className="space-y-4">
          <div className="border-border bg-subtle-surface relative aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)] border">
            <Image
              src={product.image}
              alt={`${product.name} demo product image`}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
            <div className="absolute right-4 bottom-4 left-4 rounded-[var(--radius-md)] border border-white/50 bg-white/90 p-3 backdrop-blur">
              <p className="text-walnut text-[11px] font-bold tracking-[0.08em] uppercase">
                Illustrative demo image
              </p>
              <p className="text-forest mt-1 text-xs leading-5">
                Replace with verified product photography before commercial use.
              </p>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="border-border rounded-[var(--radius-md)] border bg-white p-3">
              <Ruler className="text-walnut h-4 w-4" aria-hidden />
              <p className="text-forest mt-2 text-xs font-semibold">Unit stated</p>
              <p className="text-muted mt-1 text-xs leading-5">
                Price always shows its selling unit.
              </p>
            </div>
            <div className="border-border rounded-[var(--radius-md)] border bg-white p-3">
              <ShieldCheck className="text-walnut h-4 w-4" aria-hidden />
              <p className="text-forest mt-2 text-xs font-semibold">Stock shown honestly</p>
              <p className="text-muted mt-1 text-xs leading-5">
                Quote and low-stock states are explicit.
              </p>
            </div>
            <div className="border-border rounded-[var(--radius-md)] border bg-white p-3">
              <Truck className="text-walnut h-4 w-4" aria-hidden />
              <p className="text-forest mt-2 text-xs font-semibold">Fulfilment confirmed</p>
              <p className="text-muted mt-1 text-xs leading-5">
                Delivery is quoted; no fee is invented.
              </p>
            </div>
          </div>
        </div>

        <div>
          <p className="text-walnut text-xs font-bold tracking-[0.12em] uppercase">
            {product.categoryName}
          </p>
          <div className="mt-2 flex items-start justify-between gap-4">
            <h1 className="font-display text-forest text-4xl leading-tight tracking-[-0.02em] sm:text-5xl">
              {product.name}
            </h1>
            <Badge tone={availabilityTones[product.availability]}>
              {availabilityLabels[product.availability]}
            </Badge>
          </div>
          <p className="text-muted mt-2 text-sm">{product.species}</p>

          <p className="text-forest mt-6 font-mono text-3xl font-medium tracking-tight tabular-nums">
            {formatMoney(product.price)}
            <span className="text-muted ml-2 font-sans text-sm font-normal">
              {pricingUnitLabels[product.pricingUnit]}
            </span>
          </p>

          <p className="text-ink mt-5 text-base leading-7">{product.description}</p>

          <dl className="border-border mt-6 grid gap-3 border-y py-5 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted">SKU</dt>
              <dd className="text-ink mt-1 font-mono text-xs tabular-nums">{product.sku}</dd>
            </div>
            <div>
              <dt className="text-muted">Dimensions</dt>
              <dd className="text-ink mt-1 font-mono text-xs tabular-nums">{product.dimensions}</dd>
            </div>
            <div>
              <dt className="text-muted">Species / material</dt>
              <dd className="text-ink mt-1">{product.species}</dd>
            </div>
            <div>
              <dt className="text-muted">Selling unit</dt>
              <dd className="text-ink mt-1">{pricingUnitLabels[product.pricingUnit]}</dd>
            </div>
            {volumePerUnit > 0 ? (
              <div>
                <dt className="text-muted">Approx. volume per unit</dt>
                <dd className="text-ink mt-1 tabular-nums">{formatVolumeM3(volumePerUnit)}</dd>
              </div>
            ) : null}
            {areaPerUnit > 0 ? (
              <div>
                <dt className="text-muted">Approx. area per sheet</dt>
                <dd className="text-ink mt-1 tabular-nums">{formatAreaM2(areaPerUnit)}</dd>
              </div>
            ) : null}
          </dl>

          <p className="border-border text-muted mt-5 rounded-[var(--radius-md)] border bg-[#fbfaf6] p-4 text-sm leading-6">
            {availabilityNote}
          </p>

          <form action={addToCartAction} className="mt-6">
            <input type="hidden" name="slug" value={product.slug} />
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
              <div className="w-full sm:w-32">
                <label htmlFor="quantity" className="text-forest block text-sm font-semibold">
                  Quantity
                </label>
                <input
                  id="quantity"
                  name="quantity"
                  type="number"
                  min={1}
                  max={MAX_LINE_QUANTITY}
                  defaultValue={1}
                  className="border-border text-ink mt-2 min-h-12 w-full rounded-[var(--radius-md)] border bg-white px-4 py-3 text-base tabular-nums"
                />
              </div>
              <SubmitButton className="w-full sm:w-auto" pendingLabel="Adding...">
                {isQuoteBased ? "Add to quote request" : "Add to cart"}
              </SubmitButton>
            </div>
          </form>

          <div className="text-muted mt-4 flex flex-col gap-2 text-sm sm:flex-row sm:items-center sm:gap-4">
            <Button href="/cart" variant="secondary" size="md" className="sm:w-auto">
              View cart
            </Button>
            <Button href={`/categories/${product.categorySlug}`} variant="tertiary" size="md">
              Back to {category?.name ?? product.categoryName}
            </Button>
          </div>

          <p className="text-muted mt-6 text-xs leading-5">
            Demo product record. Prices, availability and specifications are illustrative and must
            be verified before commercial use. No payment is taken in this build.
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
