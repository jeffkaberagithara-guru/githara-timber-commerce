import type { Metadata } from "next";
import { Suspense } from "react";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { Button } from "@/components/ui/button";
import { resolveCart } from "@/domain/cart";
import { getProductBySlug, pricingUnitLabels } from "@/domain/catalog";
import { formatMoney } from "@/domain/money";
import { readCartLines } from "@/server/cart";
import { CheckoutForm } from "./checkout-form";

export const metadata: Metadata = {
  title: "Demo checkout",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <StorefrontShell>
      <section className="container-shell py-12 sm:py-16">
        <p className="text-walnut text-xs font-bold tracking-[0.18em] uppercase">Checkout</p>
        <h1 className="font-display text-forest mt-3 text-4xl leading-tight tracking-[-0.02em] sm:text-5xl">
          Place a demo order.
        </h1>
        <p className="text-muted mt-3 max-w-2xl text-base leading-7">
          Server-validated checkout shell. Contact details and fulfilment choice are checked before
          a demo order or quote request is recorded.
        </p>

        <div className="mt-10">
          <Suspense fallback={<CheckoutFallback />}>
            <CheckoutContent />
          </Suspense>
        </div>
      </section>
    </StorefrontShell>
  );
}

async function CheckoutContent() {
  const { cart } = resolveCart(await readCartLines(), getProductBySlug);

  if (cart.lines.length === 0) {
    return (
      <div className="border-border rounded-[var(--radius-xl)] border bg-white p-8 sm:p-12">
        <h2 className="font-display text-forest text-3xl leading-tight tracking-[-0.02em]">
          There is nothing to check out.
        </h2>
        <p className="text-muted mt-3 max-w-xl text-sm leading-6">
          Add a demo product to the cart first. The checkout step validates the cart and contact
          details on the server.
        </p>
        <Button href="/shop" className="mt-6">
          Browse the shop
        </Button>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
      <div className="border-border rounded-[var(--radius-lg)] border bg-white p-6 sm:p-8">
        <h2 className="font-display text-forest text-2xl leading-tight tracking-[-0.01em]">
          Contact and fulfilment
        </h2>
        <p className="text-muted mt-2 text-sm leading-6">
          Fields are validated again on the server. We do not invent a delivery fee or tax line in
          this build.
        </p>
        <div className="mt-6">
          <CheckoutForm />
        </div>
      </div>

      <aside className="border-border rounded-[var(--radius-lg)] border bg-[#fbfaf6] p-6">
        <h2 className="font-display text-forest text-2xl leading-tight tracking-[-0.01em]">
          Demo order summary
        </h2>
        <ul className="mt-5 space-y-4">
          {cart.lines.map((line) => (
            <li
              key={line.product.slug}
              className="border-border border-b pb-4 last:border-0 last:pb-0"
            >
              <div className="flex justify-between gap-3 text-sm">
                <span className="text-forest font-semibold">{line.product.name}</span>
                <span className="text-ink shrink-0 font-semibold tabular-nums">
                  {formatMoney(line.lineTotal)}
                </span>
              </div>
              <p className="text-muted mt-1 text-xs">
                {line.quantity} × {formatMoney(line.product.price)}{" "}
                {pricingUnitLabels[line.product.pricingUnit]}
              </p>
            </li>
          ))}
        </ul>
        <dl className="border-border mt-5 space-y-3 border-t pt-4 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Items</dt>
            <dd className="text-ink font-semibold tabular-nums">{cart.itemCount}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Demo subtotal</dt>
            <dd className="text-ink font-semibold tabular-nums">{formatMoney(cart.subtotal)}</dd>
          </div>
        </dl>
        {cart.requiresQuote ? (
          <p className="border-warning/30 bg-warning/10 text-warning mt-4 rounded-[var(--radius-md)] border p-3 text-xs leading-5">
            This request includes a quote-required item. The demo order records a quote request, not
            a paid order.
          </p>
        ) : null}
        <p className="text-muted mt-4 text-xs leading-5">
          No payment, tax or delivery charge is processed. Delivery requests are reviewed manually.
        </p>
      </aside>
    </div>
  );
}

function CheckoutFallback() {
  return (
    <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]" aria-live="polite">
      <div className="border-border bg-subtle-surface h-96 animate-pulse rounded-[var(--radius-lg)] border" />
      <div className="border-border bg-subtle-surface h-80 animate-pulse rounded-[var(--radius-lg)] border" />
      <span className="sr-only">Loading checkout</span>
    </div>
  );
}
