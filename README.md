# Ølverden — The Beer Atlas

A stunning, fully interactive atlas of beer: **107 styles**, each with its birthplace, its numbers, and its story — connected across a taxonomy tree, a world map, and deep data you can dig into for hours.

Built as a single self-contained Go binary. Dark amber-noir aesthetic, real SRM colour throughout, zero build step.

![Ølverden hero](olverden-hero.png)

## Features

### Interactive Explorer
- **Fuzzy search** with live suggestion cards (colour swatch, origin flag, ABV) — press `/` to focus
- **The Beer Taxonomy Tree** — a full-width D3 horizontal dendrogram of all 107 styles across 8 families (root → family → group → style); nodes are SRM-coloured and sized by ABV; hover for a preview, click to dive in, and the path from the root lights up
- **World of Origin map** — Leaflet dark map with origin orbs per nation (sized by style count), animated flight arcs, and layered SVG glass markers
- **Rich detail panel** — glassware illustration, ABV/IBU range bars, an accurate SRM colour ramp, a 6-axis flavour radar, full history, food pairings, related styles, and iconic commercial examples
- **Everything is connected** — selecting a style anywhere (search, tree, map, chart, table, tour) lights it up everywhere else

### Deep Data
- **ABV × IBU scatter** of every style, coloured by real SRM
- **Styles-by-nation** bars (click to filter) and **origin-year** histogram
- **Full sortable table** with colour swatches and top Untappd ratings
- **Compare** — pin 2–3 styles for a side-by-side breakdown

### Guided Walkthroughs
Four cinematic tours that drive the map, tree, and detail for you, with a liquid-fill progress bar:
- **13,000 Years of Beer** (9 stops) · **Lager vs Ale** (6) · **The Belgian Anomaly** (7) · **The IPA Revolution** (7)

### Beerpedia
Long-form articles on the history of beer, the lager/ale divide, wild fermentation, the Trappist tradition, the hop revolution, and reading beer by colour — plus a scrollable 13,000-year timeline and brewing-culture profiles.

### My Journey
Collect styles into a personal **passport** of ruby stamps that persists in your browser and pins your finds on the world map. Copy your journey as a shareable list.

### Untappd
Every style links to curated iconic examples with **Untappd** ratings and a "browse all" search link. Ratings are static, curated snapshots — no live API, so nothing ever breaks.

## Run

```bash
./ølverden
# or
go run main.go
```

Ølverden picks the `PORT` env var if set, else tries common dev ports, else a free high port — and prints the exact URL:

```
🍺  Ølverden is ready!
    → http://localhost:8081
```

## Tech

- **Go** + `go:embed` (serves the whole `web/` directory from one binary)
- **D3 7.9.2** (tree + charts) and **Leaflet 1.9.4** (map), vendored in `web/vendor/` — no CDNs, no CSS framework
- The Go server fingerprints asset URLs (`?v=<hash>`), gzips text and answers revalidation with 304s, so repeat visits cost one request
- Pure vanilla JS, modular; custom SVG glassware and SRM colour engine — no heavy viz frameworks
- Fonts: Young Serif (display), Schibsted Grotesk (UI), Spline Sans Mono (data), self-hosted in `web/fonts/` (OFL)
- Fully responsive, keyboard-navigable, and `prefers-reduced-motion` aware

## Data provenance

- Style specifications (ABV / IBU / SRM / glassware) follow the **[BJCP 2021](https://www.bjcp.org/)** Style Guidelines.
- Histories and origins are grounded in brewing history.
- Untappd ratings are **curated static snapshots** authored into the dataset, not live data.

Run `node scripts/validate-data.js` to validate the dataset (schema completeness, reference integrity, spec sanity, tour/region resolution).

## Tests

- `go test ./...` — asset server: fingerprinting, caching headers, gzip, 304s, and that every reference in the embedded `index.html` resolves.
- `python3 scripts/smoke_test.py http://localhost:8080` — drives the running site in Chrome (Playwright) under the production CSP from the Caddyfile: no third-party requests besides map tiles, no console errors, selection sync, every Deep Data view renders, nav reachable and no overflow at 1440/1024/768/390, lazy map + tours. Set `PLAYWRIGHT_CHROME=/usr/bin/google-chrome` to use system Chrome.

## Architecture

```
web/
  index.html            # shell: sections, script/style tags
  css/fonts.css         # @font-face for the self-hosted fonts
  fonts/ vendor/        # woff2 subsets; D3 + Leaflet
  css/main.css          # design tokens + core UI
  css/explorer.css      # explorer, charts, tours, journey
  js/data*.js           # the dataset (styles, families, regions, timeline, tours, articles)
  js/glass.js           # SVG glassware + SRM liquid
  js/app.js             # state store + pub/sub selection sync
  js/explorer.js        # search, filters, detail panel
  js/tree.js            # D3 radial taxonomy
  js/map.js             # Leaflet world map
  js/datadig.js         # charts, table, compare
  js/tours.js           # walkthrough engine, articles, onboarding
  js/journey.js         # passport (localStorage)
  js/boot.js            # hero, keyboard, scroll-spy, init
```

## Philosophy

Small, delightful, zero-build, beautiful, educational, and historically grounded.

Enjoy responsibly. 🍺
