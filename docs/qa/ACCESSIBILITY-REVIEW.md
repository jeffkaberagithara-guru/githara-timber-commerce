# Accessibility Review

Date: 2026-12-14

## Verified

### Structure and landmarks

- Every page renders one H1 after route content loads.
- Homepage, saved results, and search results now include section H2 headings to avoid skipped levels.
- Loading, error, and not-found states expose `main id="main-content"`.
- Header and footer are semantic `header`/`footer` landmarks; primary navigation is labelled.
- The skip link targets `#main-content`.

### Keyboard and dialogs

- Shared dialog focus behavior implemented in `src/lib/use-dialog-focus.ts`.
- Search dialog:
  - Labelled by its dialog title.
  - Initial focus moves to the search input.
  - Tab/Shift+Tab wrap inside the dialog.
  - Escape closes.
  - Focus returns to the Search trigger.
- Demo bag dialog:
  - Labelled by its drawer heading.
  - Initial focus moves to the Close button.
  - Tab/Shift+Tab wrap inside the drawer.
  - Escape closes.
  - Focus returns to the Add-to-bag trigger.
- Closed overlays are `inert` and `aria-hidden`, with distinct overlay labels (`Dismiss search`, `Dismiss demo bag`).
- Header has been verified at 1024/1280 px for nav/menu switching.

### Focus visibility

- Global `:focus-visible` uses the forest palette with a white offset ring; dark footer uses an oak override.
- Primary buttons retain a visible focus ring.
- Removed `outline-none` from inputs so keyboard focus remains visible.
- Variant selectors and filter controls use `aria-pressed`.

### Names and status

- Icon-only menu/search/demo-bag controls have accessible labels.
- Dynamic add-to-bag label changes between “Add to demo bag” and “Added to demo bag”.
- External attribution links in About/footer include `target="_blank"` and `rel="noreferrer noopener"`.
- Active navigation links expose `aria-current="page"`.

### Color and contrast

- Token cycle bug fixed so palette-backed utilities resolve.
- Muted text and warning text were darkened for readability.
- Focus and interactive states no longer rely on oak-on-light alone.
- Demo-data notices remain visibly labelled.

## Not verified

- No automated axe-core/pa11y scan was run.
- No NVDA, JAWS, VoiceOver, or TalkBack session was performed.
- Zoom/reflow beyond the emulated viewports and OS high-contrast modes were not tested.
- Contrast was reviewed by token values and manual selection, not a formal contrast-reporting tool.
- The search result count is plain text, not an `aria-live` announcement.

No formal WCAG conformance claim is made.
