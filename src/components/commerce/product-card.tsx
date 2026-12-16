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
import { SavedButton } from "./saved-button";

export function ProductCard({ product }: { product: Product }) {
  const productHref = `/products/${product.slug}`;

  return (
    <article className="group flex h-full flex-col">
      <div className="relative">
        <Link
          href={productHref}
          className="relative block aspect-[4/5] overflow-hidden bg-[#e8e2d7]"
        >
          <Image
            src={product.image}
            alt={`${product.name} — illustrative material placeholder`}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
          />
          <div className="bg-forest/0 group-hover:bg-forest/[0.04] absolute inset-0 transition-colors duration-300" />
          <div className="bg-ivory/90 text-forest absolute bottom-3 left-3 flex h-9 w-9 items-center justify-center rounded-full opacity-0 shadow-sm transition-all duration-300 group-hover:opacity-100">
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </div>
        </Link>
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <Badge
            tone={availabilityTones[product.availability]}
            className="bg-white/92 backdrop-blur-sm"
          >
            {availabilityLabels[product.availability]}
          </Badge>
        </div>
        <div className="absolute top-3 right-3">
          <SavedButton slug={product.slug} name={product.name} />
        </div>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-muted font-mono text-[10px] tracking-[0.12em] uppercase">
            {product.categoryName}
          </p>
          <p className="text-muted font-mono text-[10px] tracking-[0.04em] tabular-nums">
            {product.sku}
          </p>
        </div>

        <h3 className="text-forest mt-2 text-[17px] leading-snug font-semibold tracking-[-0.01em]">
          <Link
            href={productHref}
            className="decoration-copper/40 underline-offset-4 hover:underline"
          >
            {product.name}
          </Link>
        </h3>

        <p className="text-muted mt-2 line-clamp-2 text-sm leading-6">{product.summary}</p>

        <div className="border-border/70 mt-4 border-t pt-4">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-muted font-mono text-[10px] tracking-[0.1em] uppercase">
                Dimensions
              </p>
              <p className="text-ink/85 mt-1 font-mono text-[11px] leading-5 tabular-nums">
                {product.dimensions}
              </p>
            </div>
            <div className="text-right">
              <p className="text-forest text-base font-semibold tabular-nums">
                {formatMoney(product.price)}
              </p>
              <p className="text-muted mt-0.5 text-[11px]">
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
            label="Add to demo bag"
            variant="primary"
            className="flex-1"
          />
        </div>
        <p className="text-muted mt-3 text-[10px] leading-4 tracking-[0.01em]">
          Showcase record. Illustrative price and availability.
        </p>
      </div>
    </article>
  );
}
