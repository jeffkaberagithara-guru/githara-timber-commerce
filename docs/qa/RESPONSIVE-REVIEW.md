# Responsive Review

Date: 2026-12-14

## Method

Headless Chrome emulated 10 viewports across 23 primary routes, plus 15 additional dynamic catalogue/journal routes at 390 px and 1440 px. For each page the audit measured document and viewport width, element bounding boxes, broken images, control names, headings, runtime exceptions, console errors, and failed/error responses.

Viewports: 320×800, 360×800, 375×812, 390×844, 430×932, 768×1024, 1024×768, 1280×900, 1440×900, 1920×1080.

## Result

- 260 route/viewport combinations audited.
- 0 horizontal-overflow failures.
- 0 broken images, nameless controls, runtime exceptions, or unexpected console errors.
- 34 screenshots captured at 390 px and 1440 px in `docs/qa/screenshots/`.

## Header behavior

| Width range  | Navigation  | Notes                                                                                   |
| ------------ | ----------- | --------------------------------------------------------------------------------------- |
| < 640 px     | Menu button | Wordmark 100–144 px; Saved hidden from top bar; Saved count action added to mobile menu |
| 640–1023 px  | Menu button | Wordmark grows to 168 px                                                                |
| 1024–1279 px | Menu button | Primary desktop nav intentionally hidden to avoid crowding; menu remains available      |
| ≥ 1280 px    | Primary nav | Desktop links visible with `aria-current`; menu button hidden; wordmark up to 210 px    |

Measured breakpoint checks:

- 1024 px: primary nav hidden, menu visible, `scrollWidth 1009 = clientWidth 1009`.
- 1280 px: primary nav visible, menu hidden, current link Shop, `scrollWidth 1265 = clientWidth 1265`.

## Fixed responsive defects

- Wordmark previously forced horizontal expansion at 320–390 px.
- Header actions previously overflowed at 768 px.
- Saved shortcut now has a mobile destination instead of disappearing.
- Header paddings/gaps were tightened; interactive header controls use at least 44 px targets.

## Layout surfaces reviewed

- Editorial homepage hero, feature bands, collections, journal previews, and footer.
- Catalogue cards, filter chips, sort control, and empty states.
- Product detail gallery, variant selectors, estimate panel, related products.
- Demo bag drawer, search dialog, cart table/list, saved shortlist.
- Long-form journal and policy pages.
- Project/service/trade/contact promotional layouts.
- Error/not-found/loading states and the internal design-system page.

## Caveats

- Overflow was measured structurally rather than by human screenshot inspection.
- Mobile browser chrome, dynamic viewport units, zoom, and orientation changes were not tested on physical devices.
- The header’s tablet-range menu is a deliberate design tradeoff, not a defect.
