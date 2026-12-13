# Design

Visual system for Ølverden — "amber-noir, evolved". Seed spec written pre-implementation (2026-07-08); refine tokens against the real build, but the direction below is confirmed with the owner. Dark-only theme: the scene is an evening rabbit-hole in a candlelit cellar; there is no light mode.

## Color

Strategy: **Committed** — deep charcoal surfaces carry amber/gold as the brand voice, while the functional data palette is the real SRM beer-color scale (pale straw → black stout). Use OKLCH.

| Token | Value | Role |
|---|---|---|
| `--bg` | `oklch(0.13 0.01 75)` | Page background (near-black warm charcoal) |
| `--bg-deep` | `oklch(0.10 0.008 75)` | Hero, map backdrop |
| `--surface` | `oklch(0.17 0.012 75)` | Panels, detail views |
| `--surface-raised` | `oklch(0.21 0.014 75)` | Hover states, popovers |
| `--ink` | `oklch(0.95 0.01 85)` | Primary text |
| `--ink-muted` | `oklch(0.72 0.02 80)` | Secondary text (verify ≥4.5:1 where used as body) |
| `--amber` | `oklch(0.72 0.15 70)` | Brand accent, primary CTAs |
| `--gold` | `oklch(0.85 0.12 85)` | Highlights, selected glow |
| `--copper` | `oklch(0.60 0.13 55)` | Secondary accent, borders on focus |
| `--ruby` | `oklch(0.55 0.18 25)` | "My Journey" pins/stamps |

**SRM ramp** (functional, exact): implement `srmToColor(srm)` mapping SRM 2→40+ through the true beer color scale (straw `#F8F4B4` → gold → amber → copper → brown → `#0F0B0A` black). Every style's swatch, node, chart mark, and detail ramp derives from its real SRM value. Pale swatches on dark bg get a 1px `--copper` keyline.

## Typography

- **Display**: Young Serif (Google Fonts) — warm, chunky old-style; feels like hand-set label lettering without costume. Headings, hero, style names.
- **UI/body**: Schibsted Grotesk (Google Fonts) — Scandinavian grotesque, fitting the Norwegian identity. All body, nav, controls.
- **Data**: Spline Sans Mono — numbers only: ABV/IBU/SRM readouts, table figures, coordinates, years.

Scale: modular ≥1.25 ratio, fluid `clamp()` for display (max ≤ 6rem). `text-wrap: balance` on headings. Light-on-dark body gets line-height 1.65+. Do not substitute fonts from the common-default pool (Inter, Playfair, Fraunces, Space Grotesk, IBM Plex…).

## Layout

Long-scroll single page + overlay layers (tour, article modals, compare drawer). One dominant idea per fold. Asymmetric editorial compositions for story sections; dense-but-ordered grids only in the data-dig section. Fluid spacing via `clamp()`; generous separation between chapters, tight grouping within panels. Max body line length 70ch. Semantic z-index scale: `--z-dropdown < --z-sticky < --z-overlay-backdrop < --z-overlay < --z-toast < --z-tooltip`.

## Components

- **Panels**: solid `--surface` with 1px warm-border (`oklch(0.28 0.02 75)`), radius 12px. Glass/blur reserved for exactly two surfaces: sticky nav and tour overlay chrome.
- **Beer swatch**: rounded square filled with `srmToColor()`, mono SRM label beside it. Used in search suggestions, table rows, tree tooltips, journey stamps.
- **Stat bars**: ABV/IBU shown as horizontal range bars (min–max band on a fixed scale) with mono labels — not lone big numbers.
- **Flavor radar**: small SVG polygon, 6 axes (malt, hop, bitter, sweet, acid, funk), amber stroke, 20% fill.
- **Untappd affordance**: pill link with the style/beer name + curated static rating (e.g. `3.74 ★ · Untappd`), `--gold` star, opens in new tab.
- **Journey stamp**: ruby-ringed circular stamp with style initials + SRM center, slight rotation jitter per stamp (deterministic from id).

## Motion

Intentional, physical, beer-native: rising-bubble particles (canvas) in hero; liquid-fill progress in tours; dash-animated flight arcs on the map; ring-pulse on tree selection. Ease-out-quart/quint everywhere, 150–350ms for UI, longer only for hero/tour choreography. Stagger within lists only. Every effect has a `prefers-reduced-motion` alternative (static/crossfade). Never gate content visibility on scroll-triggered classes — reveals enhance an already-visible default.

## Iconography & Imagery

No stock photography. Imagery is hand-crafted SVG: layered beer-glass illustrations per glassware type (liquid gradient from SRM + foam cap), origin orbs on the map, small region marks. One shared SVG defs block for gradients/glows. FontAwesome/emoji not used for core marks.
