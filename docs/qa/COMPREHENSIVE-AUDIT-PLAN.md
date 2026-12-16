# Comprehensive QA Audit Plan

Date: 2026-12-14

## Objective

Verify the Githara Timber Co. public showcase across every route, major interaction, responsive breakpoint, and accessibility surface; fix confirmed defects; rerun verification; and record evidence.

## Scope

- Public storefront routes, catalogue, product configuration, demo bag, saved materials, shop filters, local search, journal, project/service/trade/contact pages, policy pages, and error states.
- Responsive behavior from 320 px to 1920 px.
- Keyboard/focus behavior, dialog semantics, heading order, labels, focus visibility, and link behavior.
- Metadata, canonical URLs, sitemap, robots, internal linking, and asset references.
- Build, type safety, linting, unit tests, and browser smoke/interaction checks.

## Non-goals

- No commercial checkout, payments, accounts, customer-data collection, admin, or backend submission flows.
- No production deployment, DNS changes, analytics, or external service integration.
- No claim of formal WCAG certification, screen-reader certification, cross-browser certification, or measured Lighthouse scores.

## Environment

- Repository: `C:\Users\USER\githara-timber-commerce`
- Node.js: v24.21.0
- npm: 11.19.0
- Next.js: 16.4.6 (Turbopack)
- React: 19.3.0
- Browser: headless Chrome 158 via the Chrome DevTools Protocol
- Final production preview: `next start` on port 3104

## Route matrix

- 18 static pages
- 6 category detail pages
- 8 product pages plus 8 SKU aliases
- 4 journal article pages
- Error, loading, not-found, icon, sitemap, and robots outputs

See `ROUTE-INVENTORY.md`.

## Viewport matrix

320×800, 360×800, 375×812, 390×844, 430×932, 768×1024, 1024×768, 1280×900, 1440×900, and 1920×1080.

All 23 primary routes were checked at every viewport. Additional dynamic catalogue and journal routes were checked at 390 px and 1440 px. Total: 260 route/viewport combinations.

## Interaction scenarios

- Add the same product with different dimensions and confirm separate bag lines.
- Add the same variant again and confirm quantity merge instead of a duplicate line.
- Close the demo bag with Escape and verify focus behavior and dialog state.
- Filter `/shop`, then use browser Back and Forward and confirm URL, filters, sort, and UTM parameters remain coherent.
- Open search, verify initial focus, tab trapping, Escape close, and focus restoration.
- Verify mobile/tablet/desktop navigation breakpoints and `aria-current`.
- Verify sitemap/robots output and homepage canonical metadata.

## Severity model

- Critical: prevents the site from rendering or risks data exposure.
- High: breaks a core interaction, layout, catalogue control, or route.
- Medium: degrades accessibility, navigation, SEO, or maintainability.
- Low: limited polish, documentation, or unverified edge case.

## Completion criteria

- No horizontal page overflow in the tested viewport matrix.
- No runtime exceptions, unexpected console errors, broken images, or nameless controls in the route audit.
- Cart variants behave as distinct lines and merge only when fully identical.
- Browser navigation preserves and restores shop state.
- Dialogs have accessible names, initial focus, trapping, Escape close, and focus restoration.
- Typecheck, lint, unit tests, and production build pass.
- Required QA documents and screenshots exist.

## Result

Complete. Final route audit: 260 combinations, 0 failures. Interaction audit: all targeted scenarios passed with 0 exceptions and 0 console errors. See `FINAL-AUDIT-REPORT.md`.
