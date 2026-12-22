# Performance Review

Date: 2026-12-14

## Architecture

- Next.js App Router with statically generated/SSG routes.
- No database, authentication, payment, submission API, analytics, or third-party tracking.
- Product/category/journal content is local TypeScript data.
- Demo bag and saved materials use browser `localStorage` only.
- Product/category/editorial visuals now use remote Unsplash photography via `next/image` (AVIF/WebP optimization, responsive sizes). The homepage uses a muted, looped Pexels MP4 (`preload="metadata"`, poster) to avoid heavy eager media cost. Original SVG demo graphics remain under `public/images/demo/`.
- Fonts are loaded through `next/font`; display/body/mono families are self-hosted by the framework.

## Build evidence

| Metric                | Result                          |
| --------------------- | ------------------------------- |
| Compile               | 4.1 s                           |
| TypeScript            | 10.2 s                          |
| Static generation     | 50 outputs in 5.2 s             |
| Build result          | Pass                            |
| Generated route model | Static + SSG; no server actions |

Build timings are from the local QA environment and are not production benchmarks.

## Runtime behavior

- Route audit loaded 260 page/viewport combinations without runtime exceptions or unexpected console errors.
- No failed image requests.
- Shop filtering is client-side over a small local catalogue.
- Cart totals use memoized client-side resolution over a small local bag.
- No request is made during add-to-bag, save, search, filtering, or cart quantity changes.

## Lighthouse (local production, headless Chromium)

Date: 2026-12-22 (`npm run start -- -p 3000`, `http://localhost:3000`)

| Category       | Score |
| -------------- | ----: |
| Performance    |    67 |
| Accessibility  |   100 |
| Best practices |   100 |
| SEO            |   100 |

Key metrics: FCP 1.0s, LCP 3.5s, TBT 1140ms, CLS 0, Speed Index 2.6s, TTI 4.9s. The low performance/TBT appears environment-sensitive for a headless local run; recheck in the target deployment environment with real-device Lighthouse/field Web Vitals.

## Residual gaps

- Field Core Web Vitals, CDN, compression, cache-header, and hosting configuration were not evaluated.
- SVG artwork reduces weight but image complexity and decode cost were not profiled.
- `overflow-x` containment on the body should not substitute for responsive testing; the audit measured document scroll width directly.
- Automated accessibility (axe-core) passed, but no human screen-reader pass was performed.

## Conclusion

The showcase is structurally lightweight and appropriate for a static portfolio. Performance claims beyond successful static builds and absence of runtime errors are not made.
