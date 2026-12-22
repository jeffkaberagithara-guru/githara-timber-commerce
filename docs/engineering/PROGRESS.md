# Progress Log - Githara Timber Co.

## 2026-12-22 - Follow-up hardening, URL state and accessibility

### Direction

- Acted as a site user and tester across all routes, viewports and interactive flows; fixed confirmed defects and polished accessibility/interaction quality without changing the public-showcase scope.

### Completed

- Fixed the broken `npm test` run: domain modules now import `../lib/media.ts` relative to source instead of the `@/lib` alias that Node's native TypeScript test runner cannot resolve.
- Hardened local demo-bag/saved hydration: unknown slugs, excessive line counts, oversized quantities and unsafe unit estimates are rejected; `calculateSafeLineTotal` guarantees totals stay within safe-integer bounds in the drawer, cart view and purchase panel. Previously, tampered `localStorage` could throw `RangeError` and crash the entire app.
- URL-synced advanced `/search` filters (`q`, `category`, `availability`, `sort`) with Back/Forward support, unknown/UTM parameter preservation, push for discrete changes and replace for typing; added `aria-live` result counts on `/search` and `/shop`.
- Improved quantity inputs on product and cart pages so clearing/typing numbers is natural and values clamp on blur.
- Added distinct crops/positions to product gallery views, 44 px saved buttons, a scrollable short-viewport mobile menu, a pause/play control for the homepage workshop video (respecting `prefers-reduced-motion`), and a distinct accessible name for the search-dialog input.
- Fixed WCAG 2.1 A/AA issues found by axe-core: footer credit contrast, shop collection-chip numeral contrast, and header control accessible-name/visible-label mismatch.

### Tests/checks run (actual)

- `npm run typecheck` => pass
- `npm run lint` => pass, 0 warnings
- `npm test` => 22/22 pass
- `npm run build` => pass (50 generated static outputs)
- Playwright route audit => 68 route/viewport combinations, 0 runtime errors, 0 broken images, 0 overflow, 0 heading defects, 0 broken internal links
- Playwright interaction audit => all 14 checks pass (dialogs, focus trap, URL state, variants, estimates, mobile nav, responsive overflow)
- axe-core WCAG 2.1 A/AA audit => 0 violations across 11 routes
- Adversarial `localStorage` probe => 0 exceptions; invalid slugs/estimates sanitised

### Notes / limits

- Catalogue data, prices, dimensions, technical values and availability remain fictional/illustrative demo content.
- No accounts, checkout, payments, personal-data collection or deployment were added.

## 2026-12-14 - Comprehensive QA audit and hardening

### Direction

- Completed a full public-showcase audit covering routes, interactions, responsive behavior, accessibility, metadata and build health.
- Kept the strict no-commerce scope: no accounts, checkout, payments, customer-data submission, analytics or deployment.

### Completed

- Cart lines now use deterministic variant IDs (slug + dimension + finish); different variants stay separate and identical variants merge quantity. Legacy local demo-bag data is sanitised/migrated.
- Shop filters now derive from the URL, preserve unknown/UTM parameters, use push for category/sort changes and replace for typing, and respond correctly to Back/Forward.
- Fixed responsive header overflow at 320–390 px and 768 px; desktop nav now activates at `xl`, Saved has a mobile destination, active links expose `aria-current`, and tap targets were enlarged.
- Added shared dialog focus management (initial focus, Tab trap, Escape close, focus restore) for search and demo bag; dialogs are labelled and closed overlays are inert.
- Restored visible focus outlines globally and on inputs/buttons; footer uses a dark-surface override.
- Added footer routes for Projects, Services, Trade and Contact; external attribution links now forward `target`/`rel` correctly.
- Added missing section H2s, canonical metadata, env-derived `metadataBase`, `sitemap.ts`, and `robots.ts`.
- Removed dead checkout code/tests and unused starter assets; cleared the purchase-status timeout on unmount.
- Demo bag lines now show the selected dimension/finish instead of repeating base dimensions.
- Cleared a poisoned `.next` cache that caused a false hydration mismatch, added `data-scroll-behavior`, gated hidden dialog image content, marked visible LCP/gallery images eager, and added six dedicated category hero assets (19 generated demo assets total).

### Tests/checks run (actual)

- `npm run typecheck` => pass
- `npm run lint` => pass
- `npm test` => 21/21 pass
- `npm run build` => pass (50 generated static outputs)
- CDP route audit => 260 page/viewport combinations, 0 failures
- CDP interaction audit => 0 exceptions, 0 console errors
- Clean dev/production console audit => 28 routes, 0 hydration/image/LCP warnings
- `npm install --package-lock-only --ignore-scripts` => 378 packages, 0 vulnerabilities

### Notes / limits

- 34 screenshots captured in `docs/qa/screenshots/` at 390/1440 px; manual image-by-image review remains pending.
- Lighthouse/Core Web Vitals, cross-browser, physical-device and real screen-reader testing remain unverified.
- QA evidence: `docs/qa/COMPREHENSIVE-AUDIT-PLAN.md`, `ROUTE-INVENTORY.md`, `ISSUE-LOG.md`, `TEST-RESULTS.md`, `RESPONSIVE-REVIEW.md`, `ACCESSIBILITY-REVIEW.md`, `PERFORMANCE-REVIEW.md`, `FINAL-AUDIT-REPORT.md`.

## 2026-12-13 - Editorial rebuild and interactive showcase layer

### Direction

- Rebuilt the public showcase to a cohesive, editorial material-atelier standard while keeping the strict no-commerce scope (no accounts, checkout, payments, forms, personal data, or analytics).
- Reference note: `GITHARA-DESIGN-SOURCE.md` does not exist in this repo; the previous flat codebase is archived at `docs/portfolio/GITHARA-FULL-CODEBASE.md` and was used only as a design/source reference.

### Completed

- Re-authored the catalogue domain: six collections (`timber`, `hardwood`, `boards-panels`, `doors-frames`, `flooring`, `woodcraft`) and eight illustrative materials with SKU, species, grade, moisture, density, applications, dimension options, finishes and demo-labelled availability (`src/domain/catalog.ts`).
- Added unit-aware estimate helpers (`estimateLineTotal`, `estimateFromOption`) so linear-metre, square-metre, sheet and item pricing each use the correct basis.
- Added journal content (`src/domain/journal.ts`, four guides) with index and `/journal/[slug]` reading pages, pull quotes, contents list and related guides.
- Generated 13 original illustrative SVG assets in `public/images/demo/` (repeatable via `scripts/generate-demo-assets.mjs`).
- Rebuilt the homepage as an editorial sequence: asymmetric hero, collection mosaic with varied ratios, curated specimens, material story, shop-by-project, principles, journal preview and brand statement.
- Rebuilt `/shop` with collection chips, search, collection select, sort, active-filter chips, shareable URL state and a mobile filter toggle.
- Rebuilt product detail pages with breadcrumb, gallery views, demo labels, specification table, dimension/finish configurator, quantity stepper, volume calculator and related materials. Product routes resolve by slug or SKU.
- Rebuilt header (sticky, announcement strip, search overlay, saved count, demo-bag drawer, mobile menu) and footer (accurate collections, saved route, attribution links).
- Added a locally persisted demo bag and saved shortlist with sanitisation (`githara.demoBag.v1`, `githara.saved.v1`), Escape/body-lock handling and per-line dimension/finish/estimate metadata.
- Added `/saved` and polished `/cart`, `/about`, `/categories/[slug]`, `/materials` and `/not-found`; removed stale department naming.
- Updated the test suite to the new catalogue and added unit-basis estimate coverage.

### Tests/checks run (actual)

- `npm run typecheck` => pass
- `npm run lint` => pass
- `npm run test` => 28/28 pass
- `npm run build` => pass (static/SSG; 48 generated pages; no server actions)

### Notes / limits

- Catalogue data, prices, dimensions, technical values and availability are fictional/illustrative and labelled in the interface.
- No browser screenshot automation was available in this CLI pass; visual QA at 360/375/390/430/768/1024/1280/1440/1920 px remains a manual step. Screenshots belong in `docs/screenshots/`.
- Internal `/design-system` remains noindex and out of the public story.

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
