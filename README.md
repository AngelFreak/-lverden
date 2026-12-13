# Ølverden — The Beer Atlas

A stunning, fully interactive atlas of beer: **109 styles**, each with its birthplace, its numbers, and its story — connected across a taxonomy tree, a world map, and deep data you can dig into for hours.

Built as a single self-contained Rust binary. Dark amber-noir aesthetic, real SRM colour throughout.

![Ølverden hero](olverden-hero.png)

## Features

### Interactive Explorer
- **Fuzzy search** with live suggestion cards (colour swatch, origin flag, ABV) — press `/` to focus
- **The Beer Taxonomy Tree** — a full-width D3 horizontal dendrogram of all 109 styles across 8 families (root → family → group → style); nodes are SRM-coloured and sized by ABV; hover for a preview, click to dive in, and the path from the root lights up
- **World of Origin map** — Leaflet dark map with bundled [Natural Earth](https://www.naturalearthdata.com/) 1:50m country boundaries (public domain, coordinates rounded to three decimal places) with origin orbs per nation (sized by style count), animated flight arcs, and layered SVG glass markers
- **Rich detail panel** — glassware illustration, ABV/IBU range bars, an accurate SRM colour ramp, a 6-axis flavour radar, full history, food pairings, related styles, and iconic commercial examples
- **Everything is connected** — selecting a style anywhere (search, tree, map, chart, table, tour) lights it up everywhere else

### Deep Data
- **ABV × IBU scatter** of every style, coloured by real SRM
- **Styles-by-nation** bars (click to filter) and **origin-year** histogram
- **Full sortable table** with colour swatches and top Untappd ratings
- **Compare** — pin 2–3 styles for a side-by-side breakdown

### Guided Walkthroughs
Nine bilingual tours run in a dedicated player. The ten chapters of **13,000 Years of Beer** follow historical locations on a rotating globe. The eight tasting routes follow the origins of each beer and offer an animated flavour comparison. Both views use the atlas dataset and share its passport.

Choose a chapter, swipe, or use the arrow keys to navigate. Press P to pause or play and Escape to leave. Each stop lasts 15 seconds. Reduced motion starts the player in manual mode.

### Beerpedia
Long-form articles on the history of beer, the lager/ale divide, wild fermentation, the Trappist tradition, the hop revolution, and reading beer by colour — plus a 26-event timeline with a slider and five era shortcuts. The animated brewing-culture viewer covers 18 traditions and breweries, each with a technique, hop and malt view. The ingredients are illustrative style examples. The animation can be paused and starts still when reduced motion is enabled.

Ingredient references include the [BJCP style guidelines](https://www.bjcp.org/style/2021/), the British Hop Association’s [Fuggle](https://www.britishhops.org.uk/varieties/fuggle/) and [East Kent Goldings](https://www.britishhops.org.uk/varieties/east-kent-goldings/) profiles and [Yakima Chief’s Cascade profile](https://www.yakimachief.com/variety/cascade).

### My Journey
Collect styles into a personal **passport** of ruby stamps that persists in your browser and pins your finds on the world map. Copy your journey as a shareable list.

### Untappd
Every style links to curated iconic examples with **Untappd** ratings and a "browse all" search link. Ratings are static snapshots. The passport imports Untappd check-in CSV files locally. It matches beer_type, beer_style or style columns against known style names and aliases. Only confirmed style IDs are saved. Unmatched rows are counted and skipped.

Danish is the default language. The header switch remembers the language in local storage. Use `?lang=en` or `?lang=da` for direct links. The Danish edition includes shorter articles and style histories. International style names and IDs are shared across languages.

## Run

Build and serve the optimized image at [localhost:8087](http://localhost:8087).

```bash
docker build -t olverden:local .
docker run --rm -p 127.0.0.1:8087:8087 olverden:local
```

For native development, install Rust with Cargo and Python with Brotli (`python3 -m pip install brotli==1.1.0`). Run `cargo run --locked` to embed the original web files. Set `PORT` to override 8087. The server also exposes `/health`.

## Tech

- **Rust** with Hyper and a single-threaded Tokio runtime
- **D3 7.9.2** (tree + charts) and **Leaflet 1.9.4** (map), vendored in `web/vendor/` — no CDNs, no CSS framework
- The Rust build fingerprints asset URLs (`?v=<hash>`), and generates Brotli and gzip variants. The server supports conditional requests and immutable caching for matching hashes
- The Docker build runs `optimize.py` on a copy of the site. It subsets the fonts, bundles and minifies app scripts and styles, and splits D3 between the main charts and the tour player. Hovering over, pressing or focusing a tour button preloads the player. Leaflet loads when the map approaches the viewport or a tour opens.
- Production map data stores consecutive coordinate differences in thousandths of a degree. Both renderers share the restored GeoJSON. The build rejects any loss of precision, and the browser tests compare the restored data with the original file.
- Pure vanilla JS, modular; custom SVG glassware and SRM colour engine — no heavy viz frameworks
- Fonts: Young Serif (display), Schibsted Grotesk (UI), Spline Sans Mono (data), self-hosted in `web/fonts/` (OFL)
- Fully responsive, keyboard-navigable, and `prefers-reduced-motion` aware

## Data provenance

- Style specifications (ABV / IBU / SRM / glassware) follow the **[BJCP 2021](https://www.bjcp.org/)** Style Guidelines.
- Histories and origins are grounded in brewing history.
- Untappd ratings are **curated static snapshots** authored into the dataset, not live data.

Run `node scripts/validate-data.js` to validate the dataset (schema completeness, reference integrity, spec sanity, tour/region resolution).

## Tests

- `cargo test --locked` — asset server: fingerprinting, caching headers, gzip, 304s, and that every reference in the embedded `index.html` resolves.
- `python3 scripts/smoke_test.py http://localhost:8087` — drives the running site in Chrome (Playwright) under the production CSP from the Caddyfile: no third-party requests, no console errors, selection sync, every Deep Data view renders, nav reachable and no overflow at 1440/1024/768/390, lazy map + tours. Set `PLAYWRIGHT_CHROME=/usr/bin/google-chrome` to use system Chrome.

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
  js/tours.js           # tour list, articles, onboarding
  js/tour-player.js     # globe, flavour profiles and playback
  js/journey.js         # passport (localStorage)
  js/boot.js            # hero, keyboard, scroll-spy, init
```

## Philosophy

Small, delightful, beautiful, educational, and historically grounded.

Enjoy responsibly. 🍺
