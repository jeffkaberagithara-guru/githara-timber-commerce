# Progress Log - Githara Timber Co.

## 2026-12-02 - Phase 0/1 foundation slice

### Completed

- Audited workspace. `C:\Users\USER` is a separate git repo (`pcmf-choir-calendar` remote) with many unrelated projects; no changes made there.
- Created `C:\Users\USER\githara-timber-commerce` as an independent git repo (`main`, no remote, no commits yet).
- Scaffolded Next.js 16.4.6 (App Router), React 19.3.0, TypeScript strict, Tailwind CSS 4.3.3, ESLint 9, `src/` layout, npm lockfile.
- Installed dependencies with `npm install --ignore-scripts` because user `.npmrc` has `allow-scripts=opencode-ai`; initial create-next-app dependency install failed with EALLOWSCRIPTS.
- Added baseline repo safety/docs: `.gitignore`, `.env.example`, `README.md`, `CONTRIBUTING.md`, `SECURITY.md`, PR/issue templates, CI workflow, plan/progress/product/UX/architecture/decision docs.
- Implemented Phase 1 brand/design foundation:
  - Brand tokens (`brand/brand-tokens.json`), brand guidelines/design-system working copies.
  - Interim Githara Timber SVG placeholders (wordmark/symbol/light/dark/favicon) copied to `public/brand/` and `brand/assets/` with explicit README note: original master Timber SVGs were not found in workspace; do not use placeholders for final commercial/trademark/signage release.
  - Global Githara theme/fonts (Manrope/Fraunces/IBM Plex Mono), accessible focus/skip link, reduced-motion handling.
  - Core UI components: Button, Badge, Field, Wordmark, SiteHeader, SiteFooter, ProductCard.
  - Replaced default Next home with Githara editorial storefront foundation using clearly labelled fictional demo catalogue data and demo images.
- Fixed build issues: replaced `LayoutProps` typing, removed unused imports, replaced `new Date()` prerender blocker with static year text.

### Tests/checks run (actual)

- `node --version` => v24.21.0; `npm --version` => 11.19.0
- `npm install --ignore-scripts` => pass (0 vulnerabilities reported)
- `npm run typecheck` => pass
- `npm run lint` => pass (after fixing 2 warnings)
- `npm run build` => pass (static `/`, `/_not-found`, `/icon.svg`; build initially failed on `new Date()` prerender, fixed)

### Unresolved / blockers

- **Missing supplied Timber brand masters**: prompt references `brand/assets/*` Timber SVGs and brand overview; not found in workspace. Interim placeholders created and clearly documented for replacement.
- No Supabase/Daraja/eTIMS/maps/notification credentials; integrations must be adapter/config boundaries only.
- No real business facts (address, contacts, prices, stock, certifications, delivery zones/taxes); demo data must remain fictional/labelled.
- Scope far exceeds one session: only Phase 0 + early Phase 1 foundation is implemented. No catalogue routes, cart, checkout, auth, trade, ops, DB migrations, or automated tests yet.

### Security/data risks discovered

- Workspace is in user home with unrelated projects and sensitive-looking files; worked only inside `githara-timber-commerce`.
- Interim brand SVGs are placeholders; risk of accidental commercial misuse if not replaced/documented.
- No RLS/auth/payment/inventory implementation yet; all business-critical flows remain unbuilt and must not be represented as complete.

### Next concrete task

Phase 1 continuation: add core layout routes and design-system showcase (noindex), then implement Phase 3 first vertical slice starting with `/shop`, `/products/[slug]`, `/cart`, and server-validated checkout shell backed by typed fictional demo domain models.

## 2026-12-02 - Phase 1/3 storefront slice

### Completed

- Added typed pure domain modules under `src/domain/`:
  - `money.ts`: KES minor-unit arithmetic, safe-integer guards and formatting.
  - `catalog.ts`: categories, products, availability/unit labels and lookup helpers. Demo data remains fictional and labelled.
  - `pricing.ts`: line totals, timber volume (m³), sheet area (m²) and deterministic rounding.
  - `cart.ts`: quantity parsing, duplicate merging, line caps, quote flag and safe cookie parsing/serialisation.
  - `checkout.ts`: Kenyan mobile, name, email, fulfilment, address and notes validation; demo-order types.
- Added shared shell/components: `StorefrontShell`, `SubmitButton`, `SelectField`, `TextareaField`, `AddToCartForm`; fixed `Button` so variant/size props are not spread onto DOM elements.
- Added server-side cart/order state:
  - `src/server/cart.ts` and `src/server/demo-orders.ts` use short-lived `httpOnly` demo cookies.
  - Server actions in `src/app/cart/actions.ts` handle add, update, remove and clear with server-side quantity validation.
  - `src/app/checkout/actions.ts` revalidates the cart and checkout fields, records a demo order/quote request and clears the cart.
- Added storefront routes:
  - `/shop` with department links and the full demo catalogue.
  - `/categories/[slug]` and `/products/[slug]` statically generated for known slugs; unknown slugs return real 404 responses.
  - `/cart` and `/checkout` render dynamic cart state inside `Suspense`.
  - `/checkout/confirmation` shows the demo order or quote request from the demo-order cookie.
- Added internal noindex `/design-system` showcase (tokens, type, buttons, badges, fields, product card).
- Disabled `cacheComponents`/`partialPrefetching` in `next.config.ts` for this slice because `dynamicParams = false` is incompatible with Cache Components. This is required for correct 404 status on unknown product/category slugs; revisit when dynamic data and PPR are introduced deliberately.
- Added Node-native unit tests under `tests/` and `npm test`; updated CI to Node 24 and added the test step.

### Tests/checks run (actual)

- `npm test` => 27 tests pass (money, pricing, cart, checkout validation).
- `npm run typecheck` => pass.
- `npm run lint` => pass (`--max-warnings=0`).
- `npm run build` => pass. Static/SSG: `/`, `/shop`, `/design-system`, all known product/category routes. Dynamic: `/cart`, `/checkout`, `/checkout/confirmation`.
- HTTP smoke test against `next start`:
  - `/`, `/shop`, known category/product routes, `/cart`, `/checkout`, `/checkout/confirmation`, `/design-system` => 200.
  - `/products/does-not-exist` and `/categories/does-not-exist` => 404.
  - `/design-system` returns `<meta name="robots" content="noindex, nofollow">`.
- Server-action HTTP test:
  - Add-to-cart form POST => 303 to `/cart`, valid cart cookie; cart rendered quantity 2 and KES 13,700 subtotal.
  - Progressive-enhancement checkout POST (fixture cart) => 303 to `/checkout/confirmation`; confirmation showed reference, customer, delivery address, notes and subtotal; cart cookie cleared.
  - Quote-required cart (oak veneer) => 303; confirmation showed `Demo quote request received`, KES 12,400 and collection fulfilment.
  - Tampered demo-order cookie => confirmation returned 200 with `No demo order found` instead of an error page.
  - Node test POSTs omitted `Origin`, causing a Next warning about forwarded Server Action requests; real browser submissions include it.

### Unresolved / blockers

- No product variants yet (size/finish/treatment options), so the UX variant scenario is not complete.
- No search, filtering or sorting; `/search` link still points to an unimplemented route.
- No database, auth, RLS, stock ledger, reservation, payment, tax, eTIMS or notification integration. Cart/order cookies are demo state only.
- Header/footer still link to planned routes that are not implemented (`/trade`, `/projects`, `/services`, `/about`, `/contact`, `/account`, etc.).
- Brand SVGs and product images remain clearly labelled interim placeholders.
- No browser E2E/accessibility automation yet; only unit tests and HTTP smoke checks.

### Next concrete task

Phase 2/3 continuation: add variant-aware product data (size/finish/treatment) and search/filter, then introduce a database migration skeleton + demo repository adapter so cart/orders can move from cookies to a real persisted model with RLS boundaries and integration tests.
