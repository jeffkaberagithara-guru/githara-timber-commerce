# Githara Timber Co.

**Materials for things that last.**

A curated public showcase for a premium timber and wood-materials brand concept, designed for Nairobi, Kenya.

> **Public portfolio showcase.** This repository is a design/frontend demonstration. No accounts, no personal-data collection, no checkout, no payments, and no real transactions.

**Concept & engineering:** Jeff Kabera Githara — Web Developer · Software Engineer  
Portfolio: https://jeffkaberagitharaportfolio.vercel.app/  
GitHub: https://github.com/jeffkaberagithara-guru

## What this is

Githara / The Material Atelier is a polished, art-directed public showcase that explores how a sophisticated timber merchant could present materials online: editorial composition, clear specifications, calm motion, and responsive product browsing.

## What works

- Editorial homepage and brand-led visual system (tokens, typography, layout primitives).
- Public routes: `/`, `/shop`, `/categories/[slug]`, `/products/[slug]`, `/materials`, `/projects`, `/journal`, `/about`, `/trade` (concept), `/services` (concept), `/cart` (demo bag), `/search`.
- Curated local demo catalogue with typed product data (no backend).
- Local client-side browsing: category navigation, search, filters, sorting, and product detail pages.
- Temporary in-browser demo bag (React state only). It resets on refresh and does not submit orders or personal information.
- Noindex internal design reference at `/design-system`.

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

- All product records, prices, and availability states are **fictional/illustrative** demo data.
- No real customer, supplier, stock, or financial data is included.
- No secrets are committed. `.env.example` contains placeholders only.

## Documentation

- Design/implementation plan: `docs/engineering/DESIGN-IMPLEMENTATION-PLAN.md`
- Progress log: `docs/engineering/PROGRESS.md`
- Public showcase strategy: `docs/engineering/PUBLIC-REPOSITORY-STRATEGY.md`
- Asset credits: `docs/design/ASSET-CREDITS.md`
- Screenshots: `docs/screenshots/`

## Licence

No licence has been selected. Public visibility does not grant reuse rights. Ask the owner before reuse or redistribution.
