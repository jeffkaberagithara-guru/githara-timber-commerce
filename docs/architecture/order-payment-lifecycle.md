# Order and Payment Lifecycle (planned)

Status: design target; implementation pending.

Order states move through explicit validated transitions only (e.g. pending payment -> accepted -> picking/packing -> ready/delivered/collection complete; cancelled/refunded where applicable). Arbitrary client status changes are not allowed.

Payment rules:

- Never mark paid because browser redirect says success.
- Verify provider callback/webhook signature and match reference, amount, currency and order.
- Store verified provider events with idempotency keys.
- Handle pending, success, failed, cancelled, timeout, repeated and delayed callbacks.
- Reconcile uncertain outcomes.
- Local test provider must be labelled non-production and cannot be enabled accidentally in production.

Checkout creates authoritative totals server-side from product/variant snapshots, quantities, configured tax and confirmed delivery only. Oversized/complex delivery requires manual quote rather than invented fee.
