# Progress Log - Githara Timber Co.

## 2026-12-08 - Public showcase scope override

### Direction
- Pivoted the repository to a **premium public portfolio showcase** (design-first, no live commerce).
- Strictly removed/avoided: accounts, checkout, payments, order submission, personal-data collection forms, backend/auth/DB/user-submission APIs, and analytics.

### Completed
- Replaced server cookie cart/checkout with a local in-memory demo bag (`CartProvider`, resets on refresh) and demo-bag drawer.
- Removed transactional/data-collection routes and server actions (`/checkout`, `/account`, `/trade/apply`, `/trade/quotes`, cart/demo-order server code).
- Added showcase-safe pages: `/materials`, `/journal`, and reworked `/trade`, `/services`, `/contact`, `/search`, policy pages to no-collection messaging.
- Added local curated-catalogue browsing: search, department/availability filters, sort, and active-filter chips (no backend).
- Added product demo-configuration UI (size/finish selectors) as local-only visual state.
- Updated README for the public showcase scope; cleaned stale references.

### Tests/checks run (actual)
- `npm run typecheck` => pass
- `npm run lint` => pass
- `npm run test` => 27/27 pass
- `npm run build` => pass (static/SSG routes; no server actions)

### Notes / limits
- Catalogue data, prices, and availability are fictional/illustrative.
- No browser screenshot automation captured in this CLI pass; screenshots must be taken from a real browser run.
- Internal `/design-system` remains noindex.

## 2026-12-02 - Phase 0/1 foundation slice

### Completed
- Scaffolded Next.js App Router + TypeScript + Tailwind; brand tokens, layout shell, UI primitives, editorial home.
- Replaced interim branding with official Githara assets (see later entries in git history).

## 2026-12-02 - Phase 1/3 storefront slice (superseded)

- Initial cart/checkout demo slice was implemented, then intentionally removed by the 2026-12-08 public-showcase scope override. See git history for the superseded implementation.
