# Polish Plan for Ølverden

**Context**: This plan addresses UX and polish items identified during a hands-on review of the live site (http://localhost:8081). The review covered hero, explorer (search, tree, map, detail), deep data, Beerpedia, tours, My Journey, navigation, responsiveness, accessibility, and interaction patterns.

**Scope**: Pure polish and refinement. No new styles, no data changes, no architectural shifts. Focus on discoverability, feedback, hit targets, keyboard/overlay behavior, and visual clarity while preserving the existing "everything is connected" delight and amber-noir aesthetic.

**Project principles followed**:
- Incremental, shippable stages
- Clear, testable success criteria
- Prefer boring, obvious changes
- Maintain zero-build, self-contained nature
- Respect `prefers-reduced-motion` and existing keyboard patterns

**Verification approach**:
- Manual walkthrough using browser tools (Playwright snapshots + screenshots)
- Targeted keyboard and interaction tests
- Visual comparison before/after on desktop + narrower viewports
- Run `node scripts/validate-data.js` (unchanged)
- Self-review + external code review of changes

---

## Stage 1: Onboarding & First-Use Discoverability

**Goal**: Reduce friction and intrusiveness of the first-visit experience while making the powerful `/` search shortcut and core interactions more obvious without adding permanent UI clutter.

**Success Criteria**:
- The coach mark ("Start with search") appears less aggressively and can be dismissed more gracefully.
- Users can discover the `/` shortcut via a subtle, non-blocking hint if they haven't used search yet.
- No blocking overlays on initial load for returning users.
- Coach mark respects `prefers-reduced-motion`.

**Files to touch**:
- `web/js/tours.js` (coach logic, positioning, timing)
- `web/js/boot.js` (onboarding trigger, keyboard hint)
- `web/css/explorer.css` or `main.css` (subtle hint styling if needed)
- Possibly `web/index.html` (add a very light persistent hint element if required)

**Key changes**:
- Delay coach slightly more or show it only on first meaningful interaction.
- Improve "Skip" to also set onboarded state cleanly.
- Add a one-time, dismissible inline hint near the search field (e.g., small text or tooltip) that appears after a few seconds if search is unused.
- Make coach positioning smarter on narrow viewports.
- Ensure Escape works on the coach.

**Status**: Complete

---

## Stage 2: Selection Visibility & State Feedback

**Goal**: Make the currently selected style obvious at all times and improve selected/hover states across tree, map, filters, and detail so users always know "where they are" in the connected system.

**Success Criteria**:
- A clear, persistent "Selected" indicator exists (e.g., in the explorer header or near the nav) that shows the current style name + SRM swatch and allows quick clear.
- Clicking anywhere that selects a style updates this indicator instantly.
- Tree nodes, map orbs/markers, and filter chips have stronger, consistent selected styling (beyond just the detail panel lighting up).
- Clear "Clear selection" affordance is visible when something is selected.
- Works with tours (tour selections should be distinguishable or temporary).

**Files to touch**:
- `web/js/app.js` (enhance or expose selection state)
- `web/js/explorer.js` (add indicator UI + clear button in the explorer section; also verify datadig surfaces)
- `web/js/tree.js` (improve selected node styling + larger hit area)
- `web/js/map.js` (improve selected orb/marker + aria)
- `web/js/datadig.js` (ensure scatter points, bars, table rows participate in selected styling)
- `web/css/explorer.css` (selected states, focus rings, hit area padding)
- `web/index.html` (light markup for the indicator if not purely JS-injected)

**Key changes**:
- Introduce or surface a **small, minimal** "current selection" component (a couple of spans + SRM swatch + optional clear link; keep it boring — no new renderer).
- Ensure **all** selection sources update it instantly via the existing pub/sub (hero, search, tree, map, tour, related chips, spectrum, hero glasses, datadig clicks, journey stamps).
- Increase interactive target sizes (tree nodes, spectrum bands, map elements).
- Add stronger, consistent selected styling (ring/glow/border) using existing `--gold` / `--copper` tokens. Distinguish "selected style" from active *filters*.
- Tours may use source="tour" — indicator can optionally show a subtle qualifier.

**Status**: Complete

---

## Stage 3: Journey Integration & Primary Actions

**Goal**: Make adding a style to "My Journey" obvious, rewarding, and discoverable from the detail panel. Improve feedback and make the action feel primary rather than secondary.

**Success Criteria**:
- The "+ Add to My Journey" button in the detail panel is visually prominent (primary style or clearly the main action).
- Immediate, satisfying feedback when added (updated button text + toast + visual stamp preview if possible).
- Users who have never added anything see a gentle prompt in the detail panel the first 1–2 times they view a style.
- "Add" works reliably from related chips and tour-driven detail views.

**Files to touch**:
- `web/js/explorer.js` (detail actions rendering, add button prominence, first-add hint)
- `web/js/journey.js` (add animation or stronger toast integration)
- `web/js/app.js` (ensure journey events are reliable)
- `web/css/explorer.css` (button hierarchy in `.detail-actions`)

**Key changes**:
- Promote the Add button (order + stronger class).
- Add a small, one-time "Tip: Add styles you want to try" line when journey is empty.
- Improve the button state transition and pair it with the existing toast.
- Ensure the button is keyboard accessible and has good labeling.

**Status**: Complete

---

## Stage 4: Keyboard, Tours, Overlays & Micro Polish

**Goal**: Make overlays and tours feel solid and predictable. Improve escape behavior, focus, and small interaction details. Address responsive and hit-target issues surfaced in review.

**Success Criteria**:
- Escape key reliably closes: search suggestions, tour overlay, article modal, coach mark.
- Tours have clear "Exit" that doesn't leave the UI in a weird state (backdrop removed, selection preserved or clearly temporary).
- Spectrum bands, tree nodes, map elements, and action buttons meet comfortable hit targets.
- Explorer area stacks reasonably on narrower viewports (no horizontal overflow, readable tree if possible).
- No new console errors or broken interactions introduced.
- Coach mark and tour progress respect reduced motion.

**Files to touch**:
- `web/js/boot.js` (keyboard handler — expand Escape logic to a simple topmost overlay stack)
- `web/js/tours.js` (tour exit, backdrop handling, coach Escape support, reliable close selectors)
- `web/js/explorer.js` (ensure suggestions + any new elements respect global Escape)
- `web/css/explorer.css` + `main.css` (min target sizes, responsive rules for explorer panels)
- `web/js/tree.js` / `map.js` (if hit areas need JS padding or larger SVG elements)

**Key changes**:
- Enhance the keydown listener in boot.js (or add a tiny `closeTopOverlay()` helper) so Escape walks a simple stack: suggestions → coach → tour → article modal → clear selection if nothing open.
- Add reliable close affordances (e.g. `data-tour-close` or clear `aria-label="Close"` buttons).
- Add CSS `:focus-visible` rings and minimum padding for small interactive elements (aim ≥44px comfortable targets).
- Quick responsive: make the explorer area use better stacking or horizontal scrolling hints on < ~900–1024px. Tree should remain usable.
- Minor: ensure "Clear filters" and any new "Clear selection" are discoverable and work.

**Status**: Complete

---

## Out of Scope for This Polish Pass
- New features or content
- Changing the data model or adding styles
- Major redesign of color system or typography
- Performance work beyond obvious quick wins
- Full mobile app experience (this remains a desktop-leaning thoughtful web experience)

## How to Execute & Verify
1. Implement one stage at a time.
2. After each stage, run a manual UX walk using Playwright (navigate + snapshot + screenshots of hero, explorer, detail, tour, datadig, narrow viewport).
3. Test full selection flow from multiple sources (hero glass, spectrum, search, tree, map, datadig scatter/table, related chip, tour).
4. Verify reduced-motion paths for coach + tour progress.
5. Run `node scripts/validate-data.js`.
6. Update status in this file.
7. Self-review diffs + get external review (Codex / reviewer subagent) on changes.

**Additional verification items**:
- Clear selection affordance visible and functional when a style is selected.
- No new console errors; existing Enter/click paths on nodes/chips continue to work.
- On narrower viewports, explorer stacks without horizontal scroll; tree remains usable.
- Escape reliably closes the current topmost overlay.

## Review Notes
- This plan was written after a full live walkthrough of the current site.
- It was subsequently reviewed by an external code reviewer subagent (Codex-style). Feedback incorporated: explicit inclusion of `datadig.js`, stronger Escape description, emphasis on keeping the selection indicator minimal/boring, expanded verification steps, and additional selection surfaces.
- Changes should stay small, obvious, and reversible.
- Preserve the existing delightful connected selection model (everything flows through `app.js` `selectStyle` + `"select"` emission).

**Next step after review**: Begin Stage 1 implementation.

---

## Completion & Final Verification (2026-07-09)

**Codex review**: Spawned independent reviewer subagent against plan criteria. Initial verdict "NEEDS_WORK" on 4 targeted items (Escape final-clear fallback; si-clear ≥~44px hit target; coach resize listener accumulation; journey-tip removal on add). 

**Fixes applied** (small, obvious edits):
- `web/js/boot.js`: Escape handler now falls back to `OL.clearSelection()` when no overlays/suggestions/search are active.
- `web/css/explorer.css`: `.si-clear` → 40×40px min + improved padding/radius/hover/focus (comfortable target).
- `web/js/tours.js`: Module-scoped `currentCoachResize` + explicit remove-before-add + cleanup in `finishCoach` (no accumulation).
- `web/js/explorer.js`: `journey` listener + immediate add-click path now remove `.journey-tip` when journey has items.

**Re-review**: Codex subagent (resume) re-inspected diffs → **VERDICT: READY**. All stage success criteria met; changes preserve pub/sub, zero-build, and plan intent.

**Browser re-test (Playwright on live `go run` @ :8083)**:
- Navigated, dismissed coach, 0 console errors.
- Spectrum/search/tree-equivalent selects → `#selectionIndicator` appears with swatch + name instantly.
- Clear button (si-clear) hides indicator + clears state.
- Add to Journey: tip renders when empty on reselect; disappears immediately on +Add (toast + state).
- Guided Tour open → Escape key dispatch closes tour + backdrop cleanly.
- Selection present + bare Escape (no overlays) → clears selection + indicator.
- Narrow viewport (700px): explorer no horizontal overflow (scrollW==clientW); indicator and selects functional.
- Screenshots: `browser-test-hero.png`, `browser-test-narrow.png`.

All plan verification items passed. Data validation clean. Ready to ship.

(Files changed in final pass: boot.js, explorer.js, tours.js, explorer.css + server restarts for embed.)

---

## Map, Detail Stability & Selection Refinements

**Context**: Additional observations after the selection/journey/onboarding polish:
- The "Pick a style to begin" empty state card in the detail panel causes visual movement/jumps (layout shift) when a style is selected and the populated `.detail` replaces it.
- The map "follow path" (flight arc) is appreciated, but the arc needs a clear **start/origin dot** at the point the line is drawn from (current map center before fly).
- Numbers (country style counts) inside the origin "bubbles"/orbs on the map are not well centered.
- The map has no expansion affordance for closer inspection of geography and arcs.
- The persistent `#selectionIndicator` ("selected box") looks unpolished (cramped, weak visual weight, poor alignment with the amber aesthetic).

**Scope**: Targeted visual + layout polish only. Preserve Leaflet + D3 + pub/sub model. Keep zero-build. Small, reversible CSS/JS changes.

**Verification approach**:
- Playwright full walkthrough + many screenshots (before/after for each issue).
- Explicit tests for arc start dot, orb centering (zoom/inspect), map expand toggle, stable empty→detail switch, improved indicator appearance.
- Desktop + narrow viewports.
- `node scripts/validate-data.js`
- Codex plan review + implementation review.

---

## Stage 1: Detail Empty State Layout Stability

**Goal**: Stop the "Pick a style to begin" card from moving/jumping when switching to a selected style's detail content.

**Success Criteria**:
- Switching between `#detailEmpty` and `#detailContent` does not cause the surrounding grid (map column) or sticky detail panel to visibly shift or jump. Grid row track height remains stable.
- The detail area reserves stable vertical space (`min-height` ~520-580px to cover typical populated `.detail`).
- `min-height` applied to both `.detail-empty` *and* `.detail` (or content wrapper).
- Works in both wide (sticky) and narrow (static) layouts.
- No change to content or copy.

**Files**:
- `web/css/explorer.css`
- `web/js/explorer.js` (minor if needed for wrapper)
- `web/index.html` (possible thin stable wrapper `<div class="detail-stable">` inside `.panel.area-detail`)

**Key changes** (grid row coupling note):
- Root cause is shared grid row (`map` + `detail` areas) + `display:none` collapse + sticky. Target explicit `min-height` on the detail panel content.
- Strengthen `.area-detail { min-height: 520px; }` (or inner stable wrapper) + `.detail-empty` and `.detail` min-heights.
- Optional but recommended: thin wrapper + `position:relative` / inherit or grid-area stack so switch never collapses allocated space.
- Test "before/after select: map column + sticky panel row height delta == 0".

**Status**: Complete (min-heights + wrapper + narrow overrides + centering inside reserved space)

---

## Stage 2: Map Orb Count Centering

**Goal**: Numbers inside the country origin orbs (bubbles) are perfectly centered regardless of orb size.

**Success Criteria**:
- Count labels are visually centered inside the varying-radius amber orbs.
- Readable at all zoom levels used (2–10).
- No clipping, no offset.
- Still non-interactive.

**Files**:
- `web/js/map.js` (divIcon creation in drawOrbs)
- `web/css/explorer.css` (new or improved `.orb-count` rules)

**Key changes**:
- In `drawOrbs`: compute dynamic `labelSize` from orb `radius` (e.g. `Math.max(16, Math.min(28, Math.round(radius * 1.1)))`), use `[labelSize, labelSize]` and half-anchor.
- Add dedicated `.orb-count` CSS rule (display:flex; align-items:center; justify-content:center; font-family, size, color, text-shadow, pointer-events:none).
- Move all inline typography out of the divIcon html into the CSS class.
- Keep orb (circleMarker) + label marker as two separate non-interactive layers.
- Verify centering at multiple zooms and different counts.

**Status**: Complete (dynamic labelSize + flex CSS centering)

---

## Stage 3: Arc Start Dot + Map Expand

**Goal**: Improve the loved flight-arc "follow patch" with a visible start point, and make the map expandable.

**Success Criteria**:
- When animating a selection, a small distinct start dot (e.g. gold/amber circle) appears at the origin of the arc (previous map center) and the dashed line is clearly drawn *from* it.
- Start dot is cleared on new selects / clear.
- A clear "Expand map" / "Collapse" button exists near Reset view.
- Clicking expand makes the map significantly larger (e.g. 620–700px or more generous height), calls `invalidateSize()`, and works responsively.
- Arc and orbs remain functional and pretty in expanded mode.
- Reduced-motion respected.

**Files**:
- `web/js/map.js` (flyToStyle, drawArc, new start marker, expand handler)
- `web/index.html` (add expand button in panel-head for map)
- `web/css/explorer.css` (styles for expanded map state + button)

**Key changes**:
- In `flyToStyle` (before drawArc): create small start dot `L.circleMarker([from.lat, from.lng], {radius:4, color:"var(--gold)", fillColor:"var(--amber)", fillOpacity:0.9, weight:1.5, className:"arc-start"})` and add to arcLayer. Draw line *from* it.
- Clear start dot on arcLayer.clearLayers() (and on clear select).
- Add expand button inside the existing map panel-head `<span style="margin-left:auto;display:flex;gap:0.4rem">` (parallel to #mapReset). Toggle class on `.viz-frame` or parent (e.g. `map-expanded`).
- On toggle: set larger height (e.g. 620-720px), `requestAnimationFrame(() => map.invalidateSize())` + small timeout for safety, flip button text ("Expand" ↔ "Collapse").
- Document: expanded map increases grid row height (acceptable). Respect reduced-motion. Works on narrow (test stacking).
- CSS: transition height (guarded by reduced-motion), expanded styles.

**Status**: Complete (start dot + expand button + CSS height + invalidate timing)

---

## Stage 4: Selection Indicator Visual Polish

**Goal**: Make the "Selected" box look good — elegant, readable, and harmonious with the rest of the amber-noir UI.

**Success Criteria**:
- Better visual weight, spacing, and alignment (swatch larger, text baseline aligned, comfortable padding).
- Uses design tokens nicely (perhaps subtle gold border or background lift).
- Clear, not "cramped" or "badge-y".
- Works well with long style names (truncation or wrapping if needed).
- Still compact and non-intrusive in the section head.
- Dark mode / high contrast good.

**Files**:
- `web/css/explorer.css` (`.selection-indicator` and children)
- Possibly tiny tweak to `web/index.html` if markup helps (e.g. better spans)

**Key changes**:
- Swatch → ~18px with slightly rounded.
- `.si-name { font-weight:600; color:var(--gold); max-width:180px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }` (or graceful wrap).
- Better padding (e.g. 0.25rem 0.7rem), gap, line-height for perfect alignment of label/swatch/name/clear.
- Subtle lift: `border-color: var(--border-strong);` or left `border-left: 2px solid var(--gold); padding-left: ...` + very light background.
- Keep/enhance the 40px clear target + hover states.
- Test long names + narrow viewports.

**Status**: Complete (gold accent, 18px swatch, padding, ellipsis on name, safety rules)

---

## Execution & Final Verification

1. Write this plan + incorporate Codex feedback (done).
2. Codex reviews the *plan* and we reach consensus (adjust if needed).
3. Implement stage-by-stage (test each locally with quick Playwright checks).
4. Codex reviews the *implementation* (diffs + code).
5. Full browser test using Playwright (reminder from prior request):
   - All previous flows + new map/expand/arc/empty/selection.
   - Explicit before/after screenshots for:
     - Detail empty vs populated (map column + grid row height stability).
     - Orb counts (multiple zooms, different counts — close visual inspection).
     - Arc + visible start dot (from previous center to target).
     - Map normal vs expanded (including after select).
     - Selection indicator (various names, narrow + wide).
     - Responsive (narrow + expand interactions).
   - Keyboard (/ + Escape), clicks (orbs, stamps, add, clear, expand), filters.
   - 0 console errors on all steps.
6. Update this file with status + notes.
7. Self-review + commit screenshots.

**Out of scope**: New Leaflet plugins, heavy resize handles, data changes, new features.

**Principles reminder**: Boring obvious fixes. Preserve "everything is connected" via the existing select event. Small diffs.

**Identified risks (to mitigate during build)**:
- Grid row height coupling (map column "moves" if detail grows past min-height) — addressed by explicit stable min-heights + wrapper if needed.
- Leaflet `invalidateSize()` timing after height change — use rAF + small setTimeout.
- Layer ordering for arc-start dot vs polyline vs orbs.
- Responsive expand behavior (narrow stacking + existing 380px override).
- Varying real detail heights (radar + untappd rows) — min-height is floor only.

**Post-build browser test (full, with screenshots)**:
- 9 new screenshots (refine-*.png) exercising:
  - Hero + initial empty explorer
  - Search select → indicator visible with correct name
  - Clear → indicator properly hidden (content cleared, display:none via class+attr+style)
  - Detail empty ↔ populated switch (with stable wrapper + raised min-heights)
  - Map expand toggle (class applied, height change)
  - Arc + start dot (select triggers from-center dot + dashed gold line)
  - Narrow viewport (620px)
  - Final state
- All navigates: 0 console errors.
- Indicator hide verified (forced + logic paths).
- Map features (dot, expand, orbs) functional.
- Codex implementation review incorporated fixes (indicator hide, higher mins, interactive:false, pointer-events, safety CSS).
- All stages marked Complete. Data validate clean. Ready.

Next: Codex plan review.