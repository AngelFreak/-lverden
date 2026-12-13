# Audit follow-up: load, design, data viz (2026-12-13)

Branch: `polish/load-design-dataviz`. Baseline = first commit on `main`.
Binding docs: PRODUCT.md, DESIGN.md.

## Stage 1: Serve fast and cache right
**Goal**: The Go binary serves compressed, fingerprinted, long-cached assets.
**Success Criteria**: repeat visits make one request (index.html, 304); assets are
gzip-compressed; asset URLs carry a content hash; index.html is `no-cache`.
**Tests**: `go test ./...` covers ETag/304, gzip negotiation, fingerprint rewrite,
immutable caching only for matching `?v=`, `/health`, 404 for missing files.
**Status**: Complete

## Stage 2: Own the critical path
**Goal**: No third-party code or CSS on the critical render path.
**Success Criteria**: D3, Leaflet and the three font families are vendored under
`web/vendor` + `web/fonts` (checksums match the published SRI hashes); all scripts
are `defer`; the display font is preloaded; CSP in Caddyfile drops unpkg/d3js/Google.
**Tests**: Playwright load shows zero requests to unpkg / d3js / googleapis / gstatic;
no console errors; `node scripts/validate-data.js` passes.
**Status**: Not Started

## Stage 3: Design fixes from the audit
**Goal**: Fix the visible defects and anti-patterns the audit found.
**Success Criteria**: section nav reachable at every width; no eyebrow above every
section; Beerpedia/Tours stop being identical emoji card grids; hard-coded counts
come from data; SRM strip shows the real distribution and fits on mobile; dark
marks get a keyline; empty-journey buttons disabled.
**Tests**: Playwright screenshots at 1440, 1024, 768, 390; no horizontal overflow;
keyboard reaches nav at 390px.
**Status**: Not Started

## Stage 4: Better data visualization
**Goal**: Charts use the full BJCP ranges and the beer-colour encoding honestly.
**Success Criteria**: per the research pass; every chart keeps hover/focus tooltip,
click-to-select sync, filter awareness, reduced-motion and a text/table equivalent.
**Tests**: selection sync across tree/map/detail/charts still works; charts render
with filters that match 0, 1 and all styles.
**Status**: Not Started

## Stage 5: Verify and hand off
**Goal**: Evidence before claims.
**Success Criteria**: go test, validate-data, Playwright before/after, perf numbers.
**Status**: Not Started
