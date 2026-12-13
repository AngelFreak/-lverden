#!/usr/bin/env python3
"""End-to-end smoke test for a running Ølverden server.

Drives the real page in Chrome with the production Content-Security-Policy
(read from the Caddyfile) and fails on anything a unit test cannot see:
CSP violations, console errors, third-party requests on the critical path,
broken selection sync, horizontal overflow, and an unreachable nav.

usage:  python3 scripts/smoke_test.py http://localhost:8080
needs:  pip install playwright  (uses system Chrome if PLAYWRIGHT_CHROME is set)
"""
import json
import os
import re
import sys
from pathlib import Path
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
CSP = re.search(r'Content-Security-Policy "([^"]+)"', (ROOT / "Caddyfile").read_text()).group(1)
WIDTHS = [(1440, 900), (1024, 768), (768, 1024), (390, 844)]

failures = []


def check(ok, msg):
    print(("  ok   " if ok else "  FAIL ") + msg)
    if not ok:
        failures.append(msg)


def with_csp(route):
    resp = route.fetch()
    headers = {**resp.headers, "content-security-policy": CSP}
    route.fulfill(response=resp, headers=headers)


def main(base):
    host = urlparse(base).hostname
    with sync_playwright() as p:
        kw = {"args": ["--no-sandbox"]}
        if os.environ.get("PLAYWRIGHT_CHROME"):
            kw["executable_path"] = os.environ["PLAYWRIGHT_CHROME"]
        browser = p.chromium.launch(**kw)

        for w, h in WIDTHS:
            print(f"\n{w}x{h}")
            page = browser.new_page(viewport={"width": w, "height": h})
            errors, hosts = [], set()
            page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("request", lambda r: hosts.add(urlparse(r.url).hostname))
            page.add_init_script("localStorage.setItem('olverden.onboarded.v2','1')")
            page.route(re.compile(r".*/$"), with_csp)  # document response only
            page.goto(base, wait_until="networkidle")
            page.wait_for_timeout(500)

            third = sorted(x for x in hosts if x and x != host)
            check(not third, f"no third-party hosts (saw {third})")
            check(not errors, f"no console errors or CSP violations (saw {errors[:3]})")
            check(page.evaluate("typeof d3 === 'object' && typeof L === 'undefined'"), "D3 ready and Leaflet deferred")
            # fonts.check() is true when no @font-face matches at all, so look for real loaded faces.
            fonts = page.evaluate("""async () => { await document.fonts.ready;
                const loaded = n => [...document.fonts].some(f => f.family.replace(/"/g, '') === n && f.status === 'loaded');
                return loaded('Young Serif') && loaded('Schibsted Grotesk'); }""")
            check(fonts, "display and UI fonts loaded")
            overflow = page.evaluate("document.documentElement.scrollWidth - innerWidth")
            check(overflow <= 0, f"no horizontal overflow (overflow {overflow}px)")

            # Every section must be reachable from the nav at every width.
            reachable = page.evaluate("""() => {
                const ids = ['explorer','dig','beerpedia','journey'];
                const vis = el => { const r = el.getBoundingClientRect(), s = getComputedStyle(el);
                  return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
                const toggle = document.querySelector('.nav-toggle');
                if (toggle && vis(toggle)) toggle.click();
                const ok = ids.every(id => [...document.querySelectorAll('header a[href="#'+id+'"]')].some(vis));
                if (toggle && vis(toggle)) toggle.click();
                return ok;
            }""")
            check(reachable, "every section reachable from the header nav")

            check(page.locator("html").get_attribute("lang") == "da" and
                  page.locator("[data-surprise]").inner_text().strip() == "Overrask mig", "Danish by default")
            page.click("[data-surprise]")
            page.wait_for_function("""() => {
                const heading = document.querySelector('#detailContent h3');
                if (!heading) return false;
                const r = heading.getBoundingClientRect();
                return r.top >= document.querySelector('header').offsetHeight && r.bottom < innerHeight;
            }""", timeout=6000)
            page.wait_for_timeout(600)
            check(page.evaluate("""() => {
                const heading = document.querySelector('#detailContent h3');
                const r = heading.getBoundingClientRect();
                return heading.textContent === OL.byId[OL.state.selectedId].name &&
                    r.top >= document.querySelector('header').offsetHeight && r.bottom < innerHeight;
            }"""), "Surprise me lands on the selected beer below the header")
            page.click("[data-fly-map]")
            page.wait_for_selector("#map .country-border", state="attached", timeout=8000)
            page.wait_for_timeout(1100)
            check(page.evaluate("performance.getEntriesByType('resource').filter(e => e.name.includes('leaflet-1.9.4.js')).length === 1"), "Leaflet loaded once")
            check(page.locator("#map .country-border").count() > 150 and
                  page.locator("#map .leaflet-tile").count() == 0, "local map geometry loaded")
            check(page.evaluate("""() => {
                const m = document.querySelector('#map');
                window.scrollBy({top:m.getBoundingClientRect().top, behavior:'instant'});
                const r = m.getBoundingClientRect();
                return !!document.elementFromPoint(r.left + 23, 24).closest('header');
            }"""), "sticky header stays above Leaflet controls")
            check(not (hosts - {host}) and not errors, f"local assets only, no errors ({errors[:3]})")

            if w == 1440:
                page.click(".import-panel summary")
                page.set_input_files("#checkins", {
                    "name": "checkins.csv", "mimeType": "text/csv",
                    "buffer": b'beer_name,beer_type\n"A, B",IPA - American\nC,IPA - American\nD,Unknown\nE,Belgian Tripel'
                })
                page.wait_for_selector("#importPreview input")
                check(page.locator("#importPreview input").count() == 2 and
                      not page.evaluate("OL.state.journey.length"), "import previews distinct known styles before saving")
                page.uncheck('#importPreview input[value="belgian-tripel"]')
                page.click("#importConfirm")
                check(page.evaluate("OL.state.journey") == ["american-ipa"], "only confirmed styles imported")
                page.click("#language")
                page.wait_for_selector('html[lang="en"]', state="attached")
                check(page.locator("[data-surprise]").inner_text().strip() == "Surprise me" and
                      page.evaluate("OL.state.journey") == ["american-ipa"], "English toggle preserves the passport")

                # Selection sync: search -> pick -> detail + chart + tree reflect it.
                page.fill("#searchInput", "tripel")
                page.wait_for_selector("#suggestions:not(.hidden) [role=option]")
                page.click("#suggestions [role=option] >> nth=0")
                page.wait_for_timeout(400)
                name = page.text_content("#detailContent h3, #detailContent h2") or ""
                check("Tripel" in name, f"search selects a style into the detail panel ({name.strip()[:40]!r})")
                sel = page.evaluate("window.OL && OL.state.selectedId")
                check(bool(sel), f"app state has a selection ({sel})")
                lit = page.evaluate("[...document.querySelectorAll('#treeSvg .leaf-label')].filter(t => t.style.fontWeight === '600').map(t => t.textContent)")
                check(len(lit) == 1 and "Tripel" in lit[0], f"tree highlights exactly the selected leaf ({lit})")
                page.fill("#searchInput", "")
                page.click("#clearFilters")
                page.wait_for_timeout(300)
                total = page.evaluate("OL.filteredStyles().length === OL.data.styles.length")
                check(total, "clearing filters restores every style")
                check(page.evaluate("OL.state.selectedId") == sel, "clearing filters keeps the selection")
                for tab in ["scatter", "countries", "timeline", "table"]:
                    page.click(f'.dig-tab[data-dig="{tab}"]')
                    page.wait_for_timeout(250)
                    marks = page.evaluate(f"document.querySelectorAll('#dig-{tab} svg *, #dig-{tab} tbody tr').length")
                    check(marks > 20, f"Deep Data '{tab}' renders ({marks} elements)")
                n = page.evaluate("OL.data.styles.length")
                page.click('.dig-tab[data-dig="countries"]')
                units = page.evaluate("document.querySelectorAll('#countriesSvg rect.unit').length")
                check(units == n, f"nation unit chart has one swatch per style ({units}/{n})")
                page.click('.dig-tab[data-dig="scatter"]')
                page.click('#scatterMode [data-mode="family"]')
                boxes = page.evaluate("document.querySelectorAll('#scatterSvg rect.range-box').length")
                check(boxes == n, f"family view draws every style's range box ({boxes}/{n})")
                page.click('.dig-tab[data-dig="timeline"]')
                page.focus('#yearSvg circle[tabindex] >> nth=3')
                page.keyboard.press("Enter")
                page.wait_for_timeout(300)
                kept = page.evaluate("document.activeElement.closest('#yearSvg') !== null && document.activeElement.__data__.id === OL.state.selectedId")
                check(kept, "keyboard focus stays on the selected mark after re-render")
                bands = page.evaluate("""() => [...document.querySelectorAll('#spectrumBar .spectrum-band')].map(b => {
                    const badge = +b.querySelector('.bn b').textContent;
                    const lo = +b.dataset.lo, hi = +b.dataset.hi, last = !b.nextElementSibling;
                    const n = OL.data.styles.filter(s => { const m = OL.mid(s.srm); return m >= lo && (last ? m <= hi : m <= hi - 0.01); }).length;
                    return badge === n; })""")
                check(all(bands), f"each SRM band's badge equals what its filter returns ({bands})")
                page.click('.dig-tab[data-dig="scatter"]')
                page.focus('#scatterSvg rect.range-box >> nth=5')  # boxes overlap, so use the keyboard path
                page.keyboard.press("Enter")
                page.wait_for_timeout(300)
                check(page.evaluate("OL.state.selectedId") != sel, "Enter on a focused range box selects that style")
                check(not errors, f"no errors after interaction (saw {errors[:3]})")
            page.close()

        # The tour owns its globe. It must not move or resize the underlying explorer.
        print("\nGuided tours")
        page = browser.new_page(viewport={"width": 1440, "height": 900})
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.route(re.compile(r".*/$"), with_csp)
        page.goto(base, wait_until="networkidle")
        check(not page.locator("#map.leaflet-container").count(), "map starts lazily")
        check(page.evaluate("typeof OLPlayer === 'undefined'"), "player deferred until the first tour")
        with page.expect_response("**/tour-player.js*") as player:
            page.hover("header [data-tour-open]")
        check(player.value.ok, "preloaded the tour player on hover")
        with page.expect_response("**/countries-50m*.json*") as geo:
            page.click("header [data-tour-open]")
        check(geo.value.ok and page.locator("#tourPlayer").is_visible(), "history opens with local geography")
        check(json.loads(page.evaluate("async () => JSON.stringify(await OLMap.countries())")) == json.loads(
            (ROOT / "web/vendor/countries-50m.json").read_text()), "all map coordinates and metadata match the source")
        page.click("#playerPlay")
        check("Afspil" in page.inner_text("#playerPlay"), "autoplay pauses")
        page.keyboard.press("ArrowRight")
        check(page.inner_text("#playerPlace") == "Nildalen", "keyboard advances the history route")
        page.click("#playerRail button:nth-child(8)")
        check(page.inner_text("#playerPlace") == "København" and page.inner_text("#playerDate") == "1883",
              "chapter selection reaches Carlsberg")
        page.click("#playerSave")
        check(page.evaluate("OL.inJourney('carlsberg-lager')"), "tour saves to the passport")
        page.keyboard.press("Escape")
        check(page.evaluate("scrollY === 0 && document.activeElement.matches('header [data-tour-open]')"),
              "closing returns focus without moving the page")
        page.emulate_media(reduced_motion="reduce")
        page.set_viewport_size({"width": 390, "height": 844})
        page.focus("#eraSlider")
        page.keyboard.press("End")
        check(page.inner_text("#eraYear") == "2020" and page.is_disabled("#eraNext"), "timeline reaches its final event")
        page.click("#eraPeriods button:first-child")
        check(page.is_disabled("#eraBack"), "timeline returns to antiquity")
        page.select_option("#cultureSelect", "3")
        check(page.inner_text("#cultureSubject") == "Malt over bøgerøg", "Bamberg opens the smoking kiln")
        check(page.locator("#cultureArt.paused").count() == 1, "brewing scenes respect reduced motion")
        page.click("#cultureMotion")
        check(page.evaluate("""() => document.querySelector('#cultureArt .brew-smoke').getAnimations()
            .some(a => a.playState === 'running' && a.effect.getTiming().duration > 100)"""),
            "manual play starts the smoke animation")
        page.click("#cultureMotion")
        check(page.evaluate("""() => {
            const select = document.getElementById('cultureSelect');
            const seen = new Set();
            for (const tab of document.querySelectorAll('[data-topic]')) {
                tab.click();
                for (let i=0; i<select.length; ++i) {
                    select.selectedIndex = i;
                    select.dispatchEvent(new Event('change'));
                    const glass = document.querySelector('#cultureArt .beer-glass');
                    if (!glass || !glass.querySelector('clipPath') ||
                        !document.getElementById('cultureSubject').textContent) return false;
                    seen.add(glass.querySelector('clipPath').id);
                }
            }
            return seen.size === 54 && document.documentElement.scrollWidth <= innerWidth;
        }"""), "all 54 brewing views render on mobile with unique glass IDs")
        page.click("#cultureBeer")
        check(page.evaluate("OL.state.selectedId === 'lambic'"), "culture opens the associated beer")
        for route in page.locator(".flight").all():
            route.click()
            route_id = route.get_attribute("data-tour-open")
            check("Afspil" in page.inner_text("#playerPlay"), route_id + " starts paused with reduced motion")
            if route_id != "history":
                page.click("#playerView")
                profile = page.locator(".player-chart svg")
                initial = profile.get_attribute("aria-label")
                page.click("#playerNext")
                check(profile.get_attribute("aria-label") != initial and
                      profile.get_attribute("aria-label").startswith(page.inner_text("#playerTitle")),
                      route_id + " updates its flavour profile")
            page.click("#playerRail button:last-child")
            page.click("#playerNext")
            check(not page.locator("#tourPlayer").is_visible(), route_id + " finishes")
        check(page.evaluate("performance.getEntriesByType('resource').filter(e => e.name.includes('tour-player.js')).length") == 1,
              "tour code downloaded only once")
        check(not errors, f"tour runs without errors (saw {errors[:3]})")
        page.close()
        browser.close()

    print(f"\n{'PASS' if not failures else 'FAIL'}: {len(failures)} failure(s)")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8080/"))
