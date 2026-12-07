# Implementation Plan - Githara Timber Co.

## Audit summary (2026-12-02)

- Repository: `C:\Users\USER\githara-timber-commerce`, newly initialized git repo on `main`, no commits.
- Existing user work preserved: none inside this repo before scaffold. Workspace contains unrelated projects; no Githara Timber starter kit files found.
- Runtime: Node v24.21.0, npm 11.19.0, Windows x64. No Docker required.
- Scaffold: Next.js 16.4.6, React 19.3.0, TypeScript strict, Tailwind CSS 4.3.3, ESLint 9, App Router, `src/` dir, npm lockfile.
- Constraint: `.npmrc` at user home has `allow-scripts=opencode-ai`; initial create-next-app dependency install failed under that policy. Dependencies installed with `npm install --ignore-scripts`; record in progress.

## Execution strategy

Build a modular monolith in vertical slices. Keep repository buildable after each phase. Use fictional demo data; no real business facts/secrets. Prioritise core launch: catalogue, cart, checkout, accounts shell, trade shell, ops shell, inventory/order domain boundaries.

## Phases

### Phase 0 - Audit and plan (this session)

- [x] Inspect workspace/repo/runtime.
- [x] Create implementation plan and progress log.
- [x] Establish baseline docs and safety files.
- Acceptance: plan/progress exist; repo state understood.

### Phase 1 - Brand/design foundation

- [x] Add Githara Timber brand assets (SVG wordmark/symbol/favicon), tokens, CSS variables, fonts. Interim placeholders documented for replacement.
- [x] Replace default Next scaffold UI with Githara design system primitives.
- [x] Build header/footer/navigation, buttons, inputs, selects, textareas, cards, badges, states.
- [x] Add internal design-system showcase (non-production route, noindex).
- Acceptance: consistent tokens, accessible focus states, responsive shell, lint/typecheck/build pass.

### Phase 2 - Architecture/data model

- [ ] Document system architecture, ERD, data dictionary, invariants, permissions, payment/order lifecycle.
- [ ] Add Supabase migration skeleton and seed SQL with fictional data.
- [ ] Add domain types and repository interfaces; implement in-memory/demo adapter first for runnable slice.
- [ ] Add ADRs for key decisions.
- Acceptance: documented domain model; migrations/types align; no secrets.

### Phase 3 - Storefront vertical slice

- [x] Home, shop, category, product detail, cart and demo checkout shell.
- [ ] Search, filter and sort.
- [x] Unit-aware pricing, SKU/stock display, timber volume calculator. Variants still pending.
- [x] Server-side validation/revalidation; demo checkout records an order/quote request without payment.
- [ ] Local test payment adapter (clearly labelled non-production).
- [x] Collection/manual delivery quote path; no invented fees/taxes.
- Acceptance: demo user can browse, add to cart and complete a demo checkout to a recorded demo order. Variant selection and persisted orders remain pending.

### Phase 4 - Auth and customer account

- [ ] Supabase Auth SSR integration boundary; local/demo fallback if not configured.
- [ ] Account overview, orders, addresses, profile, documents/lists shells.
- [ ] Ownership checks.
- Acceptance: no cross-customer access in tests.

### Phase 5 - Trade and quotations

- [ ] Trade landing/apply, approval workflow, trade pricing permissions.
- [ ] Quote builder, version snapshots, private attachments boundary, quote-to-order.
- Acceptance: trade prices hidden from unapproved users; snapshots immutable.

### Phase 6 - Inventory, warehouse, procurement

- [ ] Warehouses/locations/batches/ledger/balances/reservations.
- [ ] Atomic receiving, adjustments, transfers, counts.
- [ ] Suppliers, POs, partial receipts.
- Acceptance: inventory invariants enforced/tested.

### Phase 7 - Orders, POS, fulfilment

- [ ] Order lifecycle, POS, shared stock issue, collection/delivery workflows, returns/refunds.
- Acceptance: web/POS share inventory model; audit trail present.

### Phase 8 - Payments, tax, notifications

- [ ] Payment provider interface, local fake, Daraja sandbox adapter boundary.
- [ ] eTIMS boundary docs/adapter.
- [ ] Notification outbox/adapters.
- Acceptance: no fake real integration claims.

### Phase 9 - Admin/reporting/content

- [ ] Role-aware dashboard, catalog management, reports, audit log, settings.
- Acceptance: real aggregates, permission/export controls.

### Phase 10 - Hardening and portfolio readiness

- [ ] Tests, CI, accessibility/perf review, screenshots, docs, final status.
- Acceptance: reproducible setup, passing checks, honest README.

## Risks / blockers

- No Supabase/Daraja/eTIMS credentials - use adapters/config boundaries and local demo mode.
- No real Githara business facts (address, prices, stock, certifications) - use fictional labelled demo data and config.
- Full scope exceeds single session - deliver runnable vertical slices, keep progress log current.
- Existing `public/brand` in home dir contains Githara Works assets, not Timber; do not reuse.

## Next concrete task

Phase 2/3 continuation: add variant-aware product data (size/finish/treatment) and search/filter, then introduce a database migration skeleton plus a demo repository adapter so cart/orders can move from cookies to a persisted model with RLS boundaries and integration tests.
