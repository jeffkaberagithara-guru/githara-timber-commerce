# Test Results

Date: 2026-12-22 (follow-up sections); original audit dated 2026-12-14

## 2026-12-22 follow-up checks

| Command                         | Result                                                                  |
| ------------------------------- | ----------------------------------------------------------------------- |
| `npm run typecheck`             | Pass                                                                    |
| `npm run lint`                  | Pass, 0 warnings                                                        |
| `npm test`                      | Pass, 22/22 (added safe money-total test)                               |
| `npm run build`                 | Pass; Next.js generated 50 static outputs                               |
| Playwright route/viewport audit | 68 checks, 0 runtime errors, 0 broken images/links/headings, 0 overflow |
| Playwright interaction audit    | 14/14 checks pass, 0 errors                                             |
| axe-core WCAG 2.1 A/AA          | 0 violations across 11 routes                                           |
| Adversarial `localStorage`      | 0 exceptions; invalid slugs/estimates sanitised                         |

## Static checks (2026-12-14 baseline)

| Command                                            | Result                                        |
| -------------------------------------------------- | --------------------------------------------- |
| `npm run typecheck`                                | Pass                                          |
| `npm run lint`                                     | Pass, 0 warnings                              |
| `npm test`                                         | Pass, 21/21                                   |
| `npm run build`                                    | Pass; Next.js generated 50 static outputs     |
| `npm install --package-lock-only --ignore-scripts` | Pass; 378 packages audited, 0 vulnerabilities |

### Build summary

- Compiled successfully in 15.1 s after a clean cache
- TypeScript check completed in 17.2 s
- Static generation: 50/50 outputs in 5.3 s
- Routes include static pages, 6 categories, 16 product slug/SKU outputs, 4 journal articles, sitemap, robots, icon, and not-found

## Browser route audit

Final production preview: `http://localhost:3104`

- Browser: headless Chrome 158 via CDP
- 23 primary routes × 10 viewports = 230 checks
- 15 additional dynamic routes × 2 viewports = 30 checks
- Total: 260 route/viewport combinations
- Result: **0 failures**
- No runtime exceptions
- No unexpected console errors
- No failed network requests outside the expected invalid-route 404
- No broken images
- No nameless controls
- No horizontal overflow after excluding intentionally off-canvas `aria-hidden` overlays

Screenshots: 34 PNG files in `docs/qa/screenshots/` at 390 px and 1440 px.

## Console and hydration audit

- Clean dev server after removing poisoned `.next` cache.
- 28 routes checked in development and production.
- Development: 0 hydration errors, 0 image-fill warnings, 0 LCP warnings, 0 console errors/warnings.
- Production preview at 3104: 0 console errors/warnings.
- Verified `data-scroll-behavior="smooth"` is present on `<html>`.
- Verified above-the-fold and gallery thumbnail images use eager loading.
- Hidden search results and closed demo-bag line contents are not mounted, preventing off-screen image work and duplicate-source LCP warnings.

## Interaction audit

| Scenario                                            | Result                                                                                                          |
| --------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Add Premium Oak at default dimension                | 1 stored line, `25 × 150 × 2400 mm`, Ksh 15,360 estimate                                                        |
| Add same product at second dimension                | 2 distinct lines, `25 × 150 × 2400 mm` and `50 × 200 × 3000 mm`                                                 |
| Add second dimension again                          | Still 2 lines; second quantity became 2                                                                         |
| Demo bag dialog                                     | Focused Close button; `aria-labelledby` present; Escape closed; focus restored to trigger                       |
| Shop filter at `/shop?utm_source=qa&sort=price-asc` | URL preserved UTM and sort                                                                                      |
| Select Hardwood                                     | URL gained `category=hardwood`; chip/state updated                                                              |
| Browser Back                                        | Returned to all materials, preserved UTM and sort                                                               |
| Browser Forward                                     | Restored Hardwood category, preserved UTM                                                                       |
| Search dialog                                       | Initial focus in input; Tab from last link wrapped to Close; Escape closed and restored focus to Search trigger |
| Header at 1024 px                                   | Desktop nav hidden, menu visible; `scrollWidth === clientWidth`                                                 |
| Header at 1280 px                                   | Desktop nav visible, menu hidden, `aria-current="page"` on Shop; `scrollWidth === clientWidth`                  |
| SEO outputs                                         | Sitemap contains product and journal URLs; excludes Contact; robots references sitemap; homepage has canonical  |

Interaction audit finished with 0 exceptions and 0 console errors.

## Test coverage notes

- Unit tests cover money arithmetic, unit-aware estimates, volume/area calculations, cart parsing, quantity caps, and variant line identity.
- Removed checkout tests correspond to deliberately removed out-of-scope checkout code.
- No component test framework or Playwright suite is installed; browser evidence comes from CDP scripts maintained outside the repository for this audit.
