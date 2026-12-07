# System Architecture (planned)

Status: design target. Implementation updates this document as slices land.

## Style

Modular monolith, not microservices. One cohesive business application with explicit layers:

1. Presentation: Next.js App Router routes, accessible components, storefront/trade/ops shells.
2. Application: server-side use cases (create order, reserve stock, receive goods, approve trade, issue quote, reconcile payment).
3. Domain: money/units, pricing, inventory invariants, order transitions, quote snapshots, permission rules.
4. Persistence: PostgreSQL/Supabase schema, migrations, constraints, indexes, RLS, server-only clients.
5. Integrations: payment, eTIMS, email/SMS/WhatsApp, maps/logistics adapters.

## Runtime

- Next.js App Router + TypeScript strict.
- Server Components by default; client components only for interaction.
- Zod validation on server boundaries.
- Supabase Auth/Postgres/Storage when configured.
- Local demo adapters where credentials/services are unavailable.

## Trust boundaries

Browser input is never authoritative for price, totals, discounts, tax, role, trade approval, stock or payment status. All such values are validated/derived server-side. Service-role credentials are server-only. Navigation hiding is not authorisation.

## Data flow

Storefront/trade/POS share product, variant, price, stock, order and payment records. Checkout/POS create orders and reservations atomically. Payment status changes only through verified provider events/reconciliation or clearly labelled local test adapter.

## Deployment

Vercel-compatible target. No automatic deploy or remote operations without explicit owner instruction.
