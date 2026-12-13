#!/usr/bin/env python3
"""End-to-end smoke test for a running Ølverden server.

Drives the real page in Chrome with the production Content-Security-Policy
(read from the Caddyfile) and fails on anything a unit test cannot see:
CSP violations, console errors, third-party requests on the critical path,
broken selection sync, horizontal overflow, and an unreachable nav.

usage:  python3 scripts/smoke_test.py http://localhost:8080
needs:  pip install playwright  (uses system Chrome if PLAYWRIGHT_CHROME is set)
"""
import os
import re
import sys
from pathlib import Path
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
CSP = re.search(r'Content-Security-Policy "([^"]+)"', (ROOT / "Caddyfile").read_text()).group(1)
ALLOWED_THIRD_PARTY = re.compile(r"^[a-d]\.basemaps\.cartocdn\.com$")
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

            third = sorted(x for x in hosts if x and x != host and not ALLOWED_THIRD_PARTY.match(x))
            check(not third, f"no third-party hosts besides map tiles (saw {third})")
            check(not errors, f"no console errors or CSP violations (saw {errors[:3]})")
            check(page.evaluate("typeof d3 === 'object' && typeof L === 'object'"), "D3 and Leaflet loaded")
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

            if w == 1440:
                # The map starts lazily; it must exist once scrolled near.
                page.evaluate("document.getElementById('map').scrollIntoView({block:'center'})")
                try:  # wait for Leaflet itself, not tiles: tiles need the network
                    page.wait_for_selector('#map.leaflet-container', state='attached', timeout=8000)
                    started = True
                except Exception:
                    started = False
                check(started, "map initializes when scrolled into view")
                page.evaluate("scrollTo(0,0)")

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

        # A guided tour started from the top of a fresh page must still drive the map.
        print("\ntour from a cold page")
        page = browser.new_page(viewport={"width": 1440, "height": 900})
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.add_init_script("localStorage.setItem('olverden.onboarded.v2','1')")
        page.goto(base, wait_until="networkidle")
        check(not page.evaluate("!!document.querySelector('#map.leaflet-container')"), "map not started before it is needed")
        page.click("header [data-tour-open]")
        for _ in range(3):
            page.wait_for_timeout(900)
            nxt = page.query_selector("#tourNext")
            if nxt:
                nxt.click()
        page.wait_for_timeout(1500)
        check(page.evaluate("!!document.querySelector('#map.leaflet-container .leaflet-marker-icon, #map.leaflet-container path.leaflet-interactive')"),
              "tour leaves the map started with markers")
        check(not errors, f"tour runs without errors (saw {errors[:3]})")
        page.close()
        browser.close()

    print(f"\n{'PASS' if not failures else 'FAIL'}: {len(failures)} failure(s)")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8080/"))
