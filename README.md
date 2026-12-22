# Githara Timber Co.

**Materials for things that last.**

A curated public showcase for a premium timber and wood-materials brand concept, designed for Nairobi, Kenya.

> **Public portfolio showcase.** This repository is a design/frontend demonstration. No accounts, no personal-data collection, no checkout, no payments, and no real transactions.

**Designed and engineered by Jeff Kabera Githara — Web Developer · Software Engineer**  
Portfolio: https://jeffkaberagitharaportfolio.vercel.app/  
GitHub: https://github.com/jeffkaberagithara-guru

## What this is

Githara / The Material Atelier is a polished, art-directed public showcase that explores how a sophisticated timber merchant could present materials online: editorial composition, clear specifications, calm motion, and responsive product browsing.

## What works

- Editorial homepage and brand-led visual system (tokens, typography, layout primitives).
- Public routes: `/`, `/shop`, `/categories/[slug]`, `/products/[slug]`, `/materials`, `/journal`, `/journal/[slug]`, `/about`, `/saved`, `/cart` (demo bag), `/search`, `/design-system` (noindex), plus concept/info pages (`/projects`, `/services`, `/trade`, `/contact`, `/help`, `/delivery`, `/returns`, `/privacy`, `/terms`).
- Curated local demo catalogue with typed product data, six collections and eight materials (no backend).
- Local client-side browsing: collection navigation, search dialog, filters, sorting, shareable `/shop?category=…` and `/search?q=…` URLs, and product detail pages with gallery, specification table, dimension/finish configurator and unit-aware estimate.
- Temporary in-browser demo bag and saved shortlist (React state + `localStorage`): no order is submitted, no payment is taken, and no personal information is collected.
- Accessible interactive surfaces: skip link, keyboard-closable search and bag overlays, focus states, labelled controls, reduced-motion support.
- Internal design reference at `/design-system` (noindex).

## Intentionally not included (by design)

- Sign-up/sign-in, accounts, profiles, or customer databases.
- Checkout, order submission, payments, M-Pesa/card integrations.
- Contact/quote/newsletter/review/comment/upload forms or any personal-data collection.
- Admin/POS/inventory/procurement/operations back office.
- Supabase/production database/auth/user-submission APIs.
- Analytics or tracking pixels by default.

## Local development

Prerequisites: Node.js 20+ and npm.

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality commands

```powershell
npm run lint
npm run typecheck
npm test
npm run build
```

## Demo data & safety

- All product records, prices, dimensions, technical values and availability states are **fictional/illustrative** demo data, labelled as such in the interface.
- Material/interior photography is sourced from Unsplash (downloaded locally for reliability, credited in footer and `docs/design/ASSET-CREDITS.md`). The homepage includes a locally hosted workshop video sourced from Pexels. These are real reference visuals used for showcase presentation, not certified photos of the exact demo product records.
- No real customer, supplier, stock, or financial data is included.
- No secrets are committed. `.env.example` contains placeholders only.

## Documentation

- Implementation plan and status: `docs/engineering/IMPLEMENTATION-PLAN.md`
- Progress log: `docs/engineering/PROGRESS.md`
- Public showcase strategy: `docs/engineering/PUBLIC-REPOSITORY-STRATEGY.md`
- UX specification: `docs/design/UX-SPECIFICATION.md`
- Asset credits: `docs/design/ASSET-CREDITS.md`
- QA audit report and evidence: `docs/qa/`
- Audit screenshots: `docs/qa/screenshots/`

## Licence

No licence has been selected. Public visibility does not grant reuse rights. Ask the owner before reuse or redistribution.
