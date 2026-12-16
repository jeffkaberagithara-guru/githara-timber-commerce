# Githara Timber Co. UX Specification (implementation reference)

Status: product/UX specification. Implementation status is tracked in `docs/engineering/PROGRESS.md`.

## Product vision

A premium, dependable timber and wood-materials commerce platform connecting Githara Shop (public retail), Githara Trade (professional purchasing) and Githara Operations (staff POS/procurement/inventory/fulfilment) through one business data model.

## Key principles

1. Product truth before persuasion: verified dimensions, material/species, grade, finish, treatment, selling unit, price and availability.
2. No unit ambiguity: every price identifies its unit.
3. Inventory is shared across online, POS, reservations, returns and adjustments.
4. No false certainty: unverified stock, delivery, provenance or technical properties are labelled honestly.
5. Retail and trade journeys are distinct; approval controls trade pricing server-side.
6. Fast, calm, accessible; no decorative motion that slows shopping.
7. Progressive disclosure for technical/bulk tools.
8. Operational safety: sensitive actions require authorisation and audit history.

## Core routes (target)

Public: `/`, `/shop`, `/categories/[slug]`, `/products/[slug]`, `/search`, `/projects`, `/services`, `/trade`, `/trade/apply`, `/about`, `/contact`, `/help`, `/delivery`, `/returns`, `/privacy`, `/terms`.
Account: `/account`, `/account/orders`, `/account/addresses`, `/account/lists`, `/account/favourites`, `/account/profile`, `/account/documents`.
Trade: `/trade/dashboard`, `/trade/catalogue`, `/trade/quotes`, `/trade/quotes/new`, `/trade/projects`, `/trade/orders`, `/trade/invoices`, `/trade/team`.
Ops: `/ops`, `/ops/pos`, `/ops/orders`, `/ops/products`, `/ops/inventory`, `/ops/inventory/receiving`, `/ops/inventory/movements`, `/ops/inventory/counts`, `/ops/warehouses`, `/ops/purchasing`, `/ops/suppliers`, `/ops/quotations`, `/ops/deliveries`, `/ops/customers`, `/ops/reports`, `/ops/users`, `/ops/audit-log`, `/ops/settings`.

Do not create empty routes simply to match the list.

### Implemented in the public showcase

`/`, `/shop` (search, filter, sort, URL-synced collection state), `/categories/[slug]`, `/products/[slug]` (slug or SKU), `/materials`, `/journal`, `/journal/[slug]`, `/about`, `/saved`, `/cart` (local demo bag), `/search`, `/projects`, `/services`, `/trade`, `/contact`, `/help`, `/delivery`, `/returns`, `/privacy`, `/terms`, `/not-found`, and the internal noindex `/design-system` reference.

The showcase is intentionally static-first: there is no checkout, account, trade workflow or operations surface. Interactive selection uses a local demo bag and saved shortlist (React state + `localStorage`) with no order submission or personal-data collection.

## Screen acceptance

Each implemented screen must document purpose/audience/primary action; desktop/tablet/mobile layout; loading/empty/error/success/disabled/permission states where relevant; data source/unit; keyboard/screen-reader behaviour; responsive overflow checks; test coverage; approved tokens/components; no fake claims/secrets/private data.

## UX test scenarios

1. Mobile customer finds plywood thickness and understands per-sheet pricing.
2. Variant change updates SKU, price, unit and stock together.
3. Over-stock quantity explains maximum and offers quote/contact path.
4. Collection shows correct instructions.
5. Oversized delivery requests manual quote instead of invented fee.
6. Failed payment is not marked paid; safe retry.
7. Unapproved account cannot read trade prices via UI/API.
8. POS sale reduces online available stock.
9. Partial goods receipt records accepted/rejected separately.
10. Stock adjustment requires reason/permission/audit.
11. Accepted quote preserves price/terms snapshot.
12. Entire purchase flow works by keyboard.
13. Reduced motion removes non-essential motion.
14. Screen reader receives useful payment/order status announcements.
