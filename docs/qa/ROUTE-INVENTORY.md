# Route Inventory

Date: 2026-12-14

## Summary

- Static pages: 18
- Category URLs: 6
- Product slug URLs: 8
- Product SKU alias URLs: 8
- Journal URLs: 4
- Canonical page URLs: 36
- Routable page URLs including SKU aliases: 44
- Final build output: 50 generated static outputs, including metadata and special routes

## Static pages

| Route            | Purpose                                                                |
| ---------------- | ---------------------------------------------------------------------- |
| `/`              | Editorial homepage, featured materials, collections, journal, projects |
| `/shop`          | Catalogue with URL-synced search, category, and sort filters           |
| `/materials`     | Material-family overview and specification guidance                    |
| `/journal`       | Journal index                                                          |
| `/about`         | Showcase scope, design/engineering attribution                         |
| `/projects`      | Illustrative application scenarios                                     |
| `/services`      | Showcase service descriptions, no enquiry collection                   |
| `/trade`         | Trade-focused showcase information, no application form                |
| `/contact`       | Disabled contact demonstration; noindex and excluded from sitemap      |
| `/saved`         | Browser-local saved-material shortlist                                 |
| `/search`        | Advanced local catalogue search                                        |
| `/cart`          | Browser-local demo bag, no checkout                                    |
| `/design-system` | Internal noindex component/token reference                             |
| `/help`          | Showcase FAQ                                                           |
| `/delivery`      | Fulfilment note, no order collection                                   |
| `/returns`       | Returns note, no order collection                                      |
| `/privacy`       | Privacy notice for the static showcase                                 |
| `/terms`         | Showcase terms                                                         |

## Category pages

| Route                       |
| --------------------------- |
| `/categories/timber`        |
| `/categories/hardwood`      |
| `/categories/boards-panels` |
| `/categories/doors-frames`  |
| `/categories/flooring`      |
| `/categories/woodcraft`     |

## Product pages

Canonical slug routes:

| Route                               |
| ----------------------------------- |
| `/products/premium-oak-timber`      |
| `/products/baltic-birch-ply`        |
| `/products/kiln-dried-mvule-plank`  |
| `/products/walnut-flush-door`       |
| `/products/engineered-oak-flooring` |
| `/products/oak-veneer-mdf-panel`    |
| `/products/treated-cypress-framing` |
| `/products/walnut-serving-board`    |

Each product also resolves through its SKU alias and canonicalizes to the slug route. SKU aliases are intentionally generated for stable catalogue linking.

## Journal pages

| Route                                             |
| ------------------------------------------------- |
| `/journal/understanding-timber-dimensions`        |
| `/journal/choosing-the-right-board-for-cabinetry` |
| `/journal/natural-wood-finishes-explained`        |
| `/journal/timber-in-contemporary-architecture`    |

## Special outputs

| Route/file        | Purpose                                     |
| ----------------- | ------------------------------------------- |
| `/_not-found`     | 404 experience                              |
| `/error` boundary | Runtime error recovery view                 |
| `loading.tsx`     | Route loading skeleton                      |
| `/icon.svg`       | Site icon                                   |
| `/favicon.ico`    | Browser favicon                             |
| `/robots.txt`     | Crawl rules and sitemap pointer             |
| `/sitemap.xml`    | Static, category, product, and journal URLs |

## Internal linking

- Primary desktop navigation: Shop, Timber, Boards & Panels, Doors & Frames, Journal, About.
- Mobile navigation adds Saved and Demo bag actions.
- Footer now exposes Projects, Services, Trade, and Contact plus all policy/support pages.
- Header search and `/search` both expose catalogue search.
- `/design-system` remains internal and noindex.
- `/contact` remains intentionally disabled and excluded from the sitemap.
