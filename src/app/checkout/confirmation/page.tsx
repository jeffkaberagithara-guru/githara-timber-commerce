import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CheckCircle2 } from "lucide-react";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { Button } from "@/components/ui/button";
import { deliveryMethodLabels } from "@/domain/checkout";
import { formatMoney, moneyFromMinor } from "@/domain/money";
import { readDemoOrder } from "@/server/demo-orders";

export const metadata: Metadata = {
  title: "Demo order confirmation",
  robots: { index: false, follow: false },
};

export default function ConfirmationPage() {
  return (
    <StorefrontShell>
      <section className="container-shell py-12 sm:py-16">
        <Suspense fallback={<ConfirmationFallback />}>
          <ConfirmationContent />
        </Suspense>
      </section>
    </StorefrontShell>
  );
}

async function ConfirmationContent() {
  const order = await readDemoOrder();

  if (!order) {
    return (
      <div className="border-border rounded-[var(--radius-xl)] border bg-white p-8 sm:p-12">
        <h1 className="font-display text-forest text-3xl leading-tight tracking-[-0.02em]">
          No demo order found.
        </h1>
        <p className="text-muted mt-3 max-w-xl text-sm leading-6">
          The confirmation is stored for a short time after checkout. Start a new demo order to see
          the confirmation state.
        </p>
        <Button href="/shop" className="mt-6">
          Browse the shop
        </Button>
      </div>
    );
  }

  const subtotal = moneyFromMinor(order.subtotalMinor);
  const deliveryLabel = deliveryMethodLabels[order.deliveryMethod] ?? "Fulfilment to confirm";

  return (
    <div className="mx-auto max-w-3xl">
      <div className="border-success/25 bg-success/8 rounded-[var(--radius-xl)] border p-8 sm:p-10">
        <CheckCircle2 className="text-success h-10 w-10" aria-hidden />
        <p className="text-success mt-4 text-xs font-bold tracking-[0.16em] uppercase">
          {order.requiresQuote ? "Demo quote request received" : "Demo order received"}
        </p>
        <h1 className="font-display text-forest mt-2 text-4xl leading-tight tracking-[-0.02em]">
          {order.requiresQuote ? "Your request is recorded." : "Thank you for testing the flow."}
        </h1>
        <p className="text-forest/80 mt-3 text-sm leading-6">
          Reference <span className="font-mono font-semibold">{order.reference}</span>. This is a
          development demo: no payment was taken, no stock was reserved and no message was sent.
        </p>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <div className="border-border rounded-[var(--radius-lg)] border bg-white p-6">
          <h2 className="text-walnut text-sm font-bold tracking-[0.08em] uppercase">
            Order details
          </h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Customer</dt>
              <dd className="text-ink text-right font-semibold">{order.customerName}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Phone</dt>
              <dd className="text-ink text-right font-mono text-xs tabular-nums">{order.phone}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Fulfilment</dt>
              <dd className="text-ink text-right">{deliveryLabel}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Items</dt>
              <dd className="text-ink text-right font-semibold tabular-nums">{order.itemCount}</dd>
            </div>
            <div className="border-border flex justify-between gap-4 border-t pt-3">
              <dt className="text-muted">Demo subtotal</dt>
              <dd className="text-ink text-right font-semibold tabular-nums">
                {formatMoney(subtotal)}
              </dd>
            </div>
          </dl>
          {order.deliveryAddress ? (
            <p className="border-border text-muted mt-4 border-t pt-3 text-xs leading-5">
              <span className="text-forest font-semibold">Delivery address: </span>
              {order.deliveryAddress}
            </p>
          ) : null}
          {order.notes ? (
            <p className="border-border text-muted mt-3 border-t pt-3 text-xs leading-5">
              <span className="text-forest font-semibold">Notes: </span>
              {order.notes}
            </p>
          ) : null}
        </div>

        <div className="border-border rounded-[var(--radius-lg)] border bg-white p-6">
          <h2 className="text-walnut text-sm font-bold tracking-[0.08em] uppercase">Lines</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {order.lines.map((line) => (
              <li key={`${line.name}-${line.quantity}`} className="flex justify-between gap-3">
                <span className="text-ink">
                  {line.name} <span className="text-muted">× {line.quantity}</span>
                </span>
                <span className="text-ink shrink-0 font-semibold tabular-nums">
                  {formatMoney(moneyFromMinor(line.lineTotalMinor))}
                </span>
              </li>
            ))}
          </ul>
          <p className="border-border text-muted mt-4 border-t pt-3 text-xs leading-5">
            A production build would persist this order, reserve stock and initialise a payment
            attempt. None of that is implemented in this demo.
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Button href="/shop">Continue shopping</Button>
        <Button href="/" variant="secondary">
          Return home
        </Button>
      </div>

      <p className="text-muted mt-6 text-xs leading-5">
        Need help? Use{" "}
        <Link href="/shop" className="decoration-oak/40 underline underline-offset-4">
          the shop
        </Link>{" "}
        to start another demo order.
      </p>
    </div>
  );
}

function ConfirmationFallback() {
  return (
    <div className="mx-auto max-w-3xl" aria-live="polite">
      <div className="border-border bg-subtle-surface h-48 animate-pulse rounded-[var(--radius-xl)] border" />
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <div className="border-border bg-subtle-surface h-64 animate-pulse rounded-[var(--radius-lg)] border" />
        <div className="border-border bg-subtle-surface h-64 animate-pulse rounded-[var(--radius-lg)] border" />
      </div>
      <span className="sr-only">Loading confirmation</span>
    </div>
  );
}
