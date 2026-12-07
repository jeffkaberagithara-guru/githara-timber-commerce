# Githara Timber Co. Design System (working copy)

Design principle: editorial warmth on the surface; precise, predictable commerce underneath.

## Tokens

`brand/brand-tokens.json` is the source of truth. CSS variables are exposed in `src/app/globals.css`. Avoid hard-coded one-off colours/spacing.

## Breakpoints

xs 360-479, sm 480-639, md 640-767, lg 768-1023, xl 1024-1279, 2xl 1280-1535, 3xl 1536+.

Main shell max width 1440px; wide editorial 1520px. Desktop 12 columns/24px gutters; tablet 8/20; mobile 4/16 with minimum 16px page gutter.

## Typography

Fraunces: Display XL/L/M. Manrope: H1-H3, body, labels. IBM Plex Mono: dimensions, SKUs, batch IDs, metrics. Tabular numerals for prices/quantities/dimensions.

## Colour roles

Forest ink: nav/primary buttons/footer/selected states. Warm ivory: default canvas. Walnut/oak/copper/sage: restrained accents only. White: product cards/forms/panels. Ink/Muted: text with verified contrast. Status colours always paired with text/icon.

## Shape and elevation

Radii 6/12/18/26/999. Subtle borders, restrained shadows. Avoid heavy neumorphism, glows and nested glass.

## Components

Components use semantic variants, documented purpose/states/responsive behaviour. Include loading, empty, error, disabled, focus and success states where relevant. Minimum touch/control height 44px; preferred CTA 48px.

## Motion

Micro 120-180ms; standard 180-240ms; overlays 220-300ms. Prefer transform/opacity. Respect `prefers-reduced-motion`. No scroll hijacking.

## Accessibility

Target WCAG 2.2 AA. Keyboard support, visible focus, semantic labels, status announcements, reduced motion and clear error recovery are mandatory.

## Governance

Tokens are source of truth. Validate on long names, missing images, unavailable stock and failed payments. Keep a changelog when tokens or behaviour change.
