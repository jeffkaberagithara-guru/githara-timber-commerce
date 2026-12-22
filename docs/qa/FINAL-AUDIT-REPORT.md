# Final Audit Report

Date: 2026-12-14

## Verdict

**Pass for the public showcase scope, with documented verification limits.**

The site builds, renders all audited routes, preserves the portfolio-only scope, and passes the targeted interaction checks. Confirmed defects found during the audit were fixed and retested.

## Scope

Audited the Githara Timber Co. public showcase: editorial site, catalogue, product configuration, browser-local demo bag and saved materials, shop/filter/search, journal, projects, services, trade, contact demonstration, policies, error states, metadata, sitemap, robots, responsive behavior, keyboard focus, and dialog accessibility.

No commerce back end, accounts, payments, customer-data collection, analytics, or deployment was added.

## Defects fixed

1. **Variant cart identity** — bag lines were slug-keyed, so different dimensions/finishes overwrote each other. Lines now use a deterministic ID and merge only when fully identical.
2. **Responsive header overflow** — fixed 320–390 px and 768 px horizontal expansion with responsive wordmark sizing, mobile Saved action, tighter gaps, and `xl` desktop navigation.
3. **Shop URL/state coherence** — filters now derive from the URL, preserve unknown/UTM parameters, and respond correctly to Back/Forward.
4. **Dialog accessibility** — labelled dialogs, initial focus, Tab trap, Escape close, focus restoration, and distinct overlay labels.
5. **Focus visibility** — replaced low-contrast outline treatment and restored outlines removed from inputs.
6. **Internal linking** — footer now exposes Projects, Services, Trade, and Contact; external attribution links forward `target`/`rel` correctly.
7. **Heading hierarchy** — added missing section H2s, including screen-reader-only labels.
8. **SEO foundations** — canonical URLs, sitemap, robots, and env-derived site base URL.
9. **Scope cleanup** — removed dead checkout code/tests and unused starter assets.
10. **Lifecycle cleanup** — cleared the purchase-status timeout on unmount.
11. **Demo bag copy** — selected dimensions/finish now replace base dimensions in the drawer line rather than showing both.
12. **Dev hydration/cache failure** — cleared poisoned `.next` cache and verified clean development/production console output across 28 routes.
13. **Console hygiene** — added `data-scroll-behavior`, conditional dialog content, eager visible/LCP images, and six dedicated category hero assets to remove hydration, image-fill, and LCP warnings.

## Verification evidence

| Check               | Result                                             |
| ------------------- | -------------------------------------------------- |
| `npm run typecheck` | Pass                                               |
| `npm run lint`      | Pass, 0 warnings                                   |
| `npm test`          | 21/21 pass                                         |
| `npm run build`     | Pass, 50 static outputs                            |
| Route audit         | 260 page/viewport combinations, 0 failures         |
| Console audit       | 28 routes in dev and production, 0 warnings/errors |
| Interaction audit   | 0 exceptions, 0 console errors                     |
| Screenshots         | 34 at 390/1440 px                                  |
| Dependency audit    | 378 packages, 0 vulnerabilities                    |

Interaction evidence:

- Two dimensions of Premium Oak stored as two distinct lines.
- Adding the second dimension again merged to quantity 2, not a third line.
- Demo bag opened focused on Close, closed on Escape, restored focus to the trigger.
- Shop preserved `utm_source=qa` and sort through category filtering and Back/Forward.
- Search opened focused in the input, trapped to Close, and restored focus on Escape.
- 1024 px: menu navigation; 1280 px: desktop navigation with `aria-current="page"` on Shop.
- Sitemap includes product/journal URLs, excludes Contact; robots points to the sitemap; homepage has a canonical.

## Scope and safety

- All catalogue data, prices, dimensions, availability, and imagery remain fictional/illustrative demo content.
- Demo bag and saved materials remain browser-local; no customer or order data is submitted or stored remotely.
- No secrets were added or committed.
- No production deployment, push, or commit was performed.

## Residual risks and limits

- Lighthouse/Core Web Vitals, cross-browser, physical-device, and real screen-reader testing were not performed.
- No automated component/E2E framework is committed; browser evidence came from CDP scripts kept outside the repository.
- Screenshots were captured but not adjudicated image-by-image in this workflow; structural geometry was used for automated overflow checks.
- Production canonical/sitemap host requires `NEXT_PUBLIC_SITE_URL`; the fallback is localhost.
- The tablet-range header intentionally uses the menu instead of the desktop nav.

## Recommended next steps

1. Run Lighthouse and a screen-reader pass in the target deployment environment.
2. Set `NEXT_PUBLIC_SITE_URL` to the final host before launch.
3. Add Playwright or equivalent CI coverage for the interaction scenarios proven manually here.
4. Have a human review the 34 retained screenshots for visual polish.

## 2026-12-22 follow-up audit

**Verdict: pass** for the public showcase scope; all newly found defects fixed and retested.

Additional defects fixed (see `docs/qa/ISSUE-LOG.md` QA-021–QA-025):

1. Node-native unit test alias resolution (`@/lib` -> relative `../lib/media.ts`); `npm test` now passes 22/22.
2. Critical untrusted-`localStorage` crash (`RangeError`) and unknown-slug count inflation; hydration now sanitises all bag/saved entries and clamps all money math via `calculateSafeLineTotal`.
3. Advanced `/search` filters now URL-synced with Back/Forward and UTM preservation; `aria-live` result counts on `/search` and `/shop`.
4. axe-core WCAG 2.1 A/AA violations: footer credit contrast (3.8:1), `/shop` chip numeral contrast (3.92:1), header Saved/bag accessible-name/visible-label mismatch.
5. UX polish: workshop video play/pause with reduced-motion support, distinct product gallery views, smoother quantity input editing, 44 px saved button and scrollable short-viewport mobile menu.

Follow-up verification:

| Check                              | Result                                                               |
| ---------------------------------- | -------------------------------------------------------------------- |
| `npm run typecheck`                | Pass                                                                 |
| `npm run lint`                     | Pass, 0 warnings                                                     |
| `npm test`                         | 22/22 pass                                                           |
| `npm run build`                    | Pass, 50 static outputs                                              |
| Playwright route/viewport audit    | 68 checks, 0 runtime errors, 0 broken images/links/headings/overflow |
| Playwright interaction audit       | 14/14 checks pass, 0 errors                                          |
| axe-core WCAG 2.1 A/AA (11 routes) | 0 violations                                                         |
| Adversarial `localStorage` probe   | 0 exceptions; 2 valid cart lines retained                            |

Residual limits unchanged except that search URL state is now implemented; visual screenshots were captured but still require human aesthetic review.
