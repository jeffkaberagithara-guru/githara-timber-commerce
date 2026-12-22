# Implementation Plan - Githara Timber Co.

## Scope (current)

A **premium public portfolio showcase**: a static-first Next.js application demonstrating product thinking, editorial art direction and frontend engineering for a timber merchant concept.

Explicitly out of scope and not implemented: accounts, authentication, checkout, payments, order submission, contact/quote/newsletter forms, personal-data collection, admin/POS/inventory back office, databases and analytics.

## Stack

- Next.js 16.4.6 (App Router, Turbopack build), React 19.3.0, TypeScript strict.
- Tailwind CSS v4 with design tokens in `src/app/globals.css`.
- `next/font`: Fraunces (display), Manrope (UI/body), IBM Plex Mono (technical metadata).
- `lucide-react` icons; no animation library (CSS transitions/keyframes only).
- npm lockfile; Node 20+.

## Architecture

- `src/app/*`: routes. Static generation for products, collections and journal guides; client components only for interactive surfaces.
- `src/domain/*`: pure TypeScript domain — `catalog.ts` (collections, materials, helpers), `journal.ts`, `money.ts`, `pricing.ts`, `cart.ts`, `checkout.ts` (validation retained for tests/legacy but not wired to any route).
- `src/components/*`: `layout` (shell/header/footer/intro), `commerce` (cards, gallery, configurator, search, saved), `cart` (provider + demo-bag drawer), `ui` (button, badge), `brand` (wordmark).
- State: local React + `localStorage` demo bag and saved list only. No server actions, API routes, cookies or network submission.

## Status

| Area                            | Status       | Notes                                                                               |
| ------------------------------- | ------------ | ----------------------------------------------------------------------------------- |
| Brand tokens, typography, shell | Done         | Official wordmark; tokenised palette; responsive header/footer.                     |
| Home editorial sequence         | Done         | Hero, collections mosaic, specimens, story, projects, principles, journal, closing. |
| Catalogue + collections         | Done         | 6 collections, 8 materials; detail pages resolve by slug or SKU.                    |
| Search/filter/sort              | Done         | Local search dialog + `/search`; `/shop` URL-synced filters.                        |
| Product detail                  | Done         | Gallery, specs, configurator, unit-aware estimate, related materials.               |
| Demo bag + saved shortlist      | Done         | Local persistence, sanitised, clearly labelled demo; no submission.                 |
| Journal                         | Done         | 4 guides, index and article pages.                                                  |
| About/attribution               | Done         | Portfolio/GitHub links; scope and demo-data honesty.                                |
| Tests                           | Done         | 28 unit tests across money, pricing, cart and checkout validation.                  |
| Visual/responsive QA            | Pending      | Manual browser pass at 360–1920 px; screenshot capture pending.                     |
| Commerce/accounts/ops           | Not in scope | Permanently excluded for this showcase.                                             |

## Verification

```powershell
npm run lint
npm run typecheck
npm test
npm run build
```

Expected: 21/21 tests pass; build generates static/SSG routes with no server actions.

## Constraints and risks

- All business facts, prices, dimensions and availability are fictional and visibly labelled illustrative.
- Photography is sourced from Unsplash and the homepage workshop clip from Pexels (credited). Original SVG demo graphics remain in `public/images/demo/`.
- No secrets or real customer/supplier data; `.env.example` placeholders only.
- Browser-based visual and accessibility audits still require a real browser run.
