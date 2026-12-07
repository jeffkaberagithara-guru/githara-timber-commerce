import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { Trash2 } from "lucide-react";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SubmitButton } from "@/components/ui/submit-button";
import { MAX_LINE_QUANTITY, resolveCart } from "@/domain/cart";
import {
  availabilityLabels,
  availabilityTones,
  getProductBySlug,
  pricingUnitLabels,
} from "@/domain/catalog";
import { formatMoney } from "@/domain/money";
import { readCartLines } from "@/server/cart";
import { clearCartAction, removeCartLineAction, updateCartQuantityAction } from "./actions";

export const metadata: Metadata = {
  title: "Cart",
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return (
    <StorefrontShell>
      <section className="container-shell py-12 sm:py-16">
        <p className="text-walnut text-xs font-bold tracking-[0.18em] uppercase">Cart</p>
        <h1 className="font-display text-forest mt-3 text-4xl leading-tight tracking-[-0.02em] sm:text-5xl">
          Review your selection.
        </h1>
        <p className="text-muted mt-3 max-w-2xl text-base leading-7">
          Quantities and totals are validated on the server. This is a demo cart and no payment is
          taken.
        </p>

        <div className="mt-10">
          <Suspense fallback={<CartFallback />}>
            <CartContent />
          </Suspense>
        </div>
      </section>
    </StorefrontShell>
  );
}

async function CartContent() {
  const { cart, errors } = resolveCart(await readCartLines(), getProductBySlug);

  if (cart.lines.length === 0) {
    return (
      <div className="border-border rounded-[var(--radius-xl)] border bg-white p-8 sm:p-12">
        <h2 className="font-display text-forest text-3xl leading-tight tracking-[-0.02em]">
          Your cart is empty.
        </h2>
        <p className="text-muted mt-3 max-w-xl text-sm leading-6">
          Add a demo product from the shop to test the cart, quantity validation and demo checkout
          flow.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button href="/shop">Browse the shop</Button>
          <Button href="/categories/boards-panels" variant="secondary">
            View boards and panels
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-start">
      <div className="space-y-4">
        {errors.length > 0 ? (
          <div
            role="status"
            className="border-warning/30 bg-warning/10 text-warning rounded-[var(--radius-md)] border p-4 text-sm leading-6"
          >
            Some saved cart entries could not be loaded and were ignored. Review the items below.
          </div>
        ) : null}

        {cart.lines.map((line) => (
          <article
            key={line.product.slug}
            className="border-border grid gap-4 rounded-[var(--radius-lg)] border bg-white p-4 sm:grid-cols-[112px_1fr]"
          >
            <Link
              href={`/products/${line.product.slug}`}
              className="bg-subtle-surface relative block aspect-square overflow-hidden rounded-[var(--radius-md)]"
            >
              <Image
                src={line.product.image}
                alt={`${line.product.name} demo product image`}
                fill
                className="object-cover"
                sizes="112px"
              />
            </Link>

            <div className="flex flex-col">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-walnut text-xs font-bold tracking-[0.08em] uppercase">
                    {line.product.categoryName}
                  </p>
                  <h2 className="text-forest mt-1 text-lg leading-7 font-bold">
                    <Link href={`/products/${line.product.slug}`} className="hover:underline">
                      {line.product.name}
                    </Link>
                  </h2>
                  <p className="text-muted mt-1 font-mono text-[11px] tabular-nums">
                    {line.product.sku}
                  </p>
                </div>
                <Badge tone={availabilityTones[line.product.availability]}>
                  {availabilityLabels[line.product.availability]}
                </Badge>
              </div>

              <p className="text-muted mt-2 text-sm">
                {formatMoney(line.product.price)} {pricingUnitLabels[line.product.pricingUnit]}
              </p>
              {line.product.availability === "quote-required" ? (
                <p className="text-walnut mt-2 text-xs leading-5">
                  Quote-based item. This line is included in a request for confirmation, not a firm
                  sale.
                </p>
              ) : null}

              <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
                <form action={updateCartQuantityAction} className="flex items-end gap-2">
                  <input type="hidden" name="slug" value={line.product.slug} />
                  <div>
                    <label
                      htmlFor={`quantity-${line.product.slug}`}
                      className="text-forest block text-xs font-semibold"
                    >
                      Quantity
                    </label>
                    <input
                      id={`quantity-${line.product.slug}`}
                      name="quantity"
                      type="number"
                      min={1}
                      max={MAX_LINE_QUANTITY}
                      defaultValue={line.quantity}
                      className="border-border text-ink mt-1 min-h-10 w-24 rounded-[var(--radius-sm)] border bg-white px-3 py-2 text-sm tabular-nums"
                    />
                  </div>
                  <SubmitButton variant="secondary" size="md" pendingLabel="Updating...">
                    Update
                  </SubmitButton>
                </form>

                <div className="flex items-center gap-4">
                  <p className="text-ink text-sm font-semibold tabular-nums">
                    {formatMoney(line.lineTotal)}
                  </p>
                  <form action={removeCartLineAction}>
                    <input type="hidden" name="slug" value={line.product.slug} />
                    <SubmitButton variant="tertiary" size="md" pendingLabel="Removing...">
                      <Trash2 className="h-4 w-4" aria-hidden />
                      Remove
                    </SubmitButton>
                  </form>
                </div>
              </div>
            </div>
          </article>
        ))}

        <form action={clearCartAction}>
          <SubmitButton variant="tertiary" size="md" pendingLabel="Clearing...">
            Clear cart
          </SubmitButton>
        </form>
      </div>

      <aside className="border-border rounded-[var(--radius-lg)] border bg-[#fbfaf6] p-6">
        <h2 className="font-display text-forest text-2xl leading-tight tracking-[-0.01em]">
          Order summary
        </h2>
        <dl className="mt-5 space-y-3 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Items</dt>
            <dd className="text-ink font-semibold tabular-nums">{cart.itemCount}</dd>
          </div>
          <div className="border-border flex justify-between gap-4 border-t pt-3">
            <dt className="text-muted">Demo subtotal</dt>
            <dd className="text-ink font-semibold tabular-nums">{formatMoney(cart.subtotal)}</dd>
          </div>
        </dl>

        {cart.requiresQuote ? (
          <p className="border-warning/30 bg-warning/10 text-warning mt-4 rounded-[var(--radius-md)] border p-3 text-xs leading-5">
            This cart includes a quote-required item. Submitting it creates a demo quote request; no
            price is charged.
          </p>
        ) : null}

        <p className="text-muted mt-4 text-xs leading-5">
          No tax, delivery fee or payment is processed in this demo. Delivery is quoted manually
          after the request is reviewed.
        </p>

        <div className="mt-6 space-y-3">
          <Button href="/checkout" className="w-full">
            Continue to demo checkout
          </Button>
          <Button href="/shop" variant="secondary" className="w-full">
            Continue shopping
          </Button>
        </div>
      </aside>
    </div>
  );
}

function CartFallback() {
  return (
    <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]" aria-live="polite">
      <div className="space-y-4">
        <div className="border-border bg-subtle-surface h-36 animate-pulse rounded-[var(--radius-lg)] border" />
        <div className="border-border bg-subtle-surface h-36 animate-pulse rounded-[var(--radius-lg)] border" />
      </div>
      <div className="border-border bg-subtle-surface h-64 animate-pulse rounded-[var(--radius-lg)] border" />
      <span className="sr-only">Loading cart</span>
    </div>
  );
}
