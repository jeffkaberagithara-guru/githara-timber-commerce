# Githara Timber Co.

**Materials for things that last.**

A timber and wood-materials commerce platform designed for retail customers, trade buyers and physical yard operations in Nairobi, Kenya.

Project author / product direction: **Jeff Kabera Githara — Web Developer · Software Engineer**

## Project status

**In progress.** Brand identity and product/UX specifications were established before this repository scaffold. Application implementation started 2026-12-02. This README describes currently implemented work honestly; planned work is listed separately.

### Implemented

- Next.js App Router + TypeScript + Tailwind scaffold.
- Safety/docs foundation: implementation plan, progress log, security/contribution guidance, CI workflow, issue/PR templates.
- Local environment variable template with placeholders only.
- Githara brand tokens, fonts, layout shell and reusable UI primitives.
- Storefront routes: `/shop`, `/categories/[slug]`, `/products/[slug]`, `/cart`, `/checkout`, `/checkout/confirmation`.
- Typed demo domain: integer money, catalogue, unit pricing, timber volume/area helpers, cart resolution and checkout validation.
- Server-validated cookie cart and demo checkout/quote-request shell. No payment is taken, no stock is reserved and no messages are sent.
- Noindex internal design-system showcase at `/design-system`.
- Unit tests for money, pricing, cart and checkout validation (`npm test`).

### Planned / configurable

- Variant-aware catalogue, search/filter and persisted orders.
- Trade portal, POS, inventory, procurement, order management and reporting.
- Supabase Auth/database/storage integration and RLS.
- Payment, eTIMS and notification adapters.
- Integration and E2E test suites; production deployment.

## Product overview

Githara Timber Co. is a stock-owning timber and wood-materials merchant with a physical yard, public storefront, trade purchasing portal and staff operations tools. The platform uses one business data model for products, units, prices, stock, orders and fulfilment.

## Experiences

- **Githara Shop** — product discovery, accurate specifications, cart, checkout and order tracking.
- **Githara Trade** — trade access, negotiated pricing where approved, quotations and repeat purchasing.
- **Githara Operations** — POS, inventory, procurement, order fulfilment, reporting and administration.

## Local development

Prerequisites: Node.js 24 (or 22.18+ with native TypeScript support) and npm. The unit tests use Node's built-in test runner to execute TypeScript directly.

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`.

Because the user-level `.npmrc` may restrict install scripts, dependency installation in the development environment used `npm install --ignore-scripts`. A normal `npm install` should work in a clean environment.

## Quality commands

```powershell
npm run lint
npm run typecheck
npm test
npm run build
```

Unit tests currently cover money arithmetic, unit pricing, cart resolution and checkout validation. Storefront pages and the demo checkout action have also been smoke-tested over HTTP; integration and browser E2E suites are not yet implemented.

## Environment

See `.env.example`. Copy to `.env.local` and add values only for the services you are configuring. Never commit real credentials, customer data, supplier data or business exports.

## Architecture and documentation

- Implementation plan: `docs/engineering/IMPLEMENTATION-PLAN.md`
- Progress log: `docs/engineering/PROGRESS.md`
- Public repository strategy: `docs/engineering/PUBLIC-REPOSITORY-STRATEGY.md`
- Architecture/data docs: `docs/architecture/`

## Security and demo data

No secrets or real customer/supplier/business records are committed. All demo records must be fictional and labelled illustrative. Production credentials belong in server-only environment variables and must never be exposed through `NEXT_PUBLIC_*`.

The cart and demo-order cookies are `httpOnly`, short-lived demo state. They are not a database, do not reserve stock and can be cleared at any time. Do not treat them as production order storage.

## Licence

No licence has been selected. Public visibility does not grant reuse rights. Ask the owner before reuse or redistribution.

## Links

- GitHub: <https://github.com/jeffkaberagithara-guru>
- Portfolio: <https://jeffkaberagitharaportfolio.vercel.app/>
