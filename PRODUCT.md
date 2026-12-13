# Product

## Register

brand

## Users

Curious drinkers, homebrewers, and beer nerds exploring at leisure — typically on a couch or at a desk in the evening, unhurried, in "rabbit-hole" mode. They come to wander, learn, and collect, not to complete a task. Secondary: someone at a bar/bottle shop quickly looking up a style on their phone.

## Product Purpose

Ølverden is an interactive atlas of beer: every major style, its birthplace, its numbers, and its story — beautifully connected across a taxonomy tree, a world map, and deep data views. Success = a visitor loses 20 minutes happily digging, learns something true, and builds a personal "journey" of styles they want to taste (with Untappd links to act on it). Ships as a single self-contained Rust binary; the site itself is the product.

## Brand Personality

Candlelit, coppery, encyclopedic. A dark cellar with golden light: reverent about history, precise about data, playful in motion. Confident editorial voice — never listicle-chirpy, never academic-dry.

## Anti-references

- Generic SaaS landing grammar: cream backgrounds, identical card grids, uppercase eyebrow labels above every section, gradient text, hero-metric rows.
- Craft-beer-bro aesthetics: grunge textures, chalkboard fonts, hop-cone clipart.
- Wikipedia/database dryness: walls of undifferentiated text, default-styled tables.
- The previous version's weakest habit: glassmorphism panels as default container for everything.

## Design Principles

1. **Color is data.** SRM (beer color) is the one honest palette beer gives us — use it functionally everywhere: tree nodes, table swatches, charts, detail ramps.
2. **Everything is connected.** Selecting a style anywhere (search, tree, map, table, tour) lights it up everywhere else. The sync IS the delight.
3. **Depth rewards digging.** Surface is cinematic and simple; every click reveals a denser layer (specs → history → examples → ratings → related styles).
4. **Historically grounded.** Every number, date, and origin is defensible (BJCP 2021 + brewing history). Wonder built on accuracy.
5. **Single binary.** All assets are embedded at compile time. The server requires no external runtime dependencies.

## Accessibility & Inclusion

WCAG AA contrast on the dark theme (body text ≥4.5:1 against charcoal). Full keyboard navigation for explorer and tours. `prefers-reduced-motion` alternatives for all animation (bubbles, arcs, liquid fills → crossfades/static). Charts and SRM swatches always paired with text values — color is never the only carrier of meaning.
