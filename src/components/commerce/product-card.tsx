import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
    <article className="group flex h-full flex-col">
      <Link
        href={productHref}
        className="relative block aspect-[4/5] overflow-hidden bg-[#e8e2d7]"
      >
        <Image
          src={product.image}
          alt={`${product.name} sample image`}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
        />
        <div className="absolute inset-0 bg-forest/0 transition-colors duration-300 group-hover:bg-forest/[0.04]" />
        <div className="absolute left-3 top-3">
          <Badge tone={availabilityTones[product.availability]} className="bg-white/92 backdrop-blur-sm">
            {availabilityLabels[product.availability]}
          </Badge>
        </div>
        <div className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-ivory/90 text-forest opacity-0 shadow-sm transition-all duration-300 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" />
        </div>
      </Link>

      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-baseline justify-between gap-3">
          <p className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
            {product.categoryName}
          </p>
          <p className="font-mono text-[10px] tabular-nums tracking-[0.04em] text-muted">
            {product.sku}
          </p>
        </div>

        <h3 className="mt-2 text-[17px] font-semibold leading-snug tracking-[-0.01em] text-forest">
          <Link href={productHref} className="decoration-copper/40 underline-offset-4 hover:underline">
            {product.name}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">{product.summary}</p>

        <div className="mt-4 border-t border-border/70 pt-4">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] tracking-[0.1em] text-muted uppercase">Dimensions</p>
              <p className="mt-1 font-mono text-[11px] tabular-nums leading-5 text-ink/85">
                {product.dimensions}
              </p>
            </div>
            <div className="text-right">
              <p className="text-base font-semibold tabular-nums text-forest">
                {formatMoney(product.price)}
              </p>
              <p className="mt-0.5 text-[11px] text-muted">
                {pricingUnitLabels[product.pricingUnit]}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-auto flex gap-2.5 pt-5">
          <Button href={productHref} variant="secondary" size="md" className="flex-1">
            View details
          </Button>
          <AddToCartForm
            slug={product.slug}
            label={isQuoteBased ? "Request quote" : "Add to bag"}
            variant={isQuoteBased ? "secondary" : "primary"}
            className="flex-1"
            pendingLabel={isQuoteBased ? "Adding..." : "Adding..."}
          />
        </div>
        <p className="mt-3 text-[10px] leading-4 tracking-[0.01em] text-muted/80">
          Demo record. Price and stock illustrative.
        </p>
      </div>
    </article>
  );
}
