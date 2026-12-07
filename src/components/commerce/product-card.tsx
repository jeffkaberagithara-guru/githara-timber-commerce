import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  availabilityLabels,
  availabilityTones,
  pricingUnitLabels,
  type Product,
} from "@/domain/catalog";
import { formatMoney } from "@/domain/money";
import { AddToCartForm } from "./add-to-cart-form";

export function ProductCard({ product }: { product: Product }) {
  const productHref = `/products/${product.slug}`;
  const isQuoteBased = product.availability === "quote-required";

  return (
    <article className="group border-border flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border bg-white">
      <Link
        href={productHref}
        className="bg-subtle-surface relative block aspect-[4/3] overflow-hidden"
      >
        <Image
          src={product.image}
          alt={`${product.name} sample image`}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <p className="text-walnut text-xs font-bold tracking-[0.08em] uppercase">
            {product.categoryName}
          </p>
          <Badge tone={availabilityTones[product.availability]}>
            {availabilityLabels[product.availability]}
          </Badge>
        </div>
        <h3 className="text-forest mt-3 text-lg leading-7 font-bold">
          <Link href={productHref} className="decoration-oak/40 underline-offset-4 hover:underline">
            {product.name}
          </Link>
        </h3>
        <p className="text-muted mt-2 text-sm leading-6">{product.summary}</p>
        <dl className="mt-4 grid gap-2 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Price</dt>
            <dd className="text-ink font-semibold tabular-nums">
              {formatMoney(product.price)}{" "}
              <span className="text-muted font-normal">
                {pricingUnitLabels[product.pricingUnit]}
              </span>
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Dimensions</dt>
            <dd className="text-ink font-mono text-xs tabular-nums">{product.dimensions}</dd>
          </div>
        </dl>
        <div className="mt-auto flex gap-3 pt-5">
          <Button href={productHref} variant="secondary" size="md" className="flex-1">
            View details
          </Button>
          <AddToCartForm
            slug={product.slug}
            label={isQuoteBased ? "Request quote" : "Add to cart"}
            variant={isQuoteBased ? "secondary" : "primary"}
            className="flex-1"
          />
        </div>
        <p className="text-muted mt-3 text-[11px]">
          Demo record. Price, availability and stock are illustrative.
        </p>
      </div>
    </article>
  );
}
