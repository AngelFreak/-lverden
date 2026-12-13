/* ØLVERDEN — explorer.js
   Search + suggestions, filter controls, and the detail panel. */
(function () {
  "use strict";
  var OL = window.OL, D = OL.data;

  /* ============================ SEARCH ============================ */
  var input = document.getElementById("searchInput");
  var sugBox = document.getElementById("suggestions");
  var searchShell = document.getElementById("searchShell");
  var activeIdx = -1;
  var currentMatches = [];

  function scoreMatch(s, q) {
    var name = s.name.toLowerCase();
    if (name === q) return 100;
    if (name.indexOf(q) === 0) return 80;
    if (name.indexOf(q) !== -1) return 60;
    var hay = (s.family + " " + s.branch.join(" ") + " " + s.origin.country + " " +
               s.origin.place + " " + s.tags.join(" ")).toLowerCase();
    if (hay.indexOf(q) !== -1) return 40;
    if (s.description.toLowerCase().indexOf(q) !== -1) return 20;
    return 0;
  }

  function search(q) {
    q = q.trim().toLowerCase();
    if (!q) return [];
    return D.styles
      .map(function (s) { return { s: s, score: scoreMatch(s, q) }; })
      .filter(function (m) { return m.score > 0; })
      .sort(function (a, b) { return b.score - a.score || a.s.name.localeCompare(b.s.name); })
      .slice(0, 8)
      .map(function (m) { return m.s; });
  }

  function renderSuggestions(matches) {
    currentMatches = matches;
    activeIdx = -1;
    if (!matches.length) {
      sugBox.innerHTML = '<div class="search-empty">No styles match. Try “stout”, “Belgium”, or “hoppy”.</div>';
      sugBox.classList.remove("hidden");
      input.setAttribute("aria-expanded", "true");
      return;
    }
    sugBox.innerHTML = matches.map(function (s, i) {
      var srm = OL.mid(s.srm);
      var pale = srm < 6 ? " pale" : "";
      return '<div class="suggestion" role="option" data-id="' + s.id + '" data-i="' + i + '">' +
        '<span class="swatch' + pale + '" style="background:' + OL.srm(srm) + '"></span>' +
        '<div style="min-width:0"><div class="s-name">' + s.name + '</div>' +
        '<div class="s-meta">' + OL.familyMeta(s.family).name + ' · ' + s.origin.place + '</div></div>' +
        '<span class="flag">' + s.origin.flag + '</span>' +
        '<span class="s-abv">' + OL.fmtRange(s.abv, "%", 1) + '</span>' +
      '</div>';
    }).join("");
    sugBox.classList.remove("hidden");
    input.setAttribute("aria-expanded", "true");
  }

  function closeSuggestions() {
    sugBox.classList.add("hidden");
    input.setAttribute("aria-expanded", "false");
    activeIdx = -1;
  }

  function highlight(idx) {
    var items = sugBox.querySelectorAll(".suggestion");
    items.forEach(function (el, i) { el.classList.toggle("is-active", i === idx); });
    if (items[idx]) items[idx].scrollIntoView({ block: "nearest" });
  }

  input.addEventListener("input", function () {
    var q = input.value;
    OL.setFilter("query", q);          // filter also drives tree/map/table live
    if (q.trim()) renderSuggestions(search(q));
    else closeSuggestions();
  });

  input.addEventListener("keydown", function (e) {
    if (sugBox.classList.contains("hidden")) return;
    if (e.key === "ArrowDown") { e.preventDefault(); activeIdx = Math.min(activeIdx + 1, currentMatches.length - 1); highlight(activeIdx); }
    else if (e.key === "ArrowUp") { e.preventDefault(); activeIdx = Math.max(activeIdx - 1, 0); highlight(activeIdx); }
    else if (e.key === "Enter") {
      e.preventDefault();
      var pick = currentMatches[activeIdx] || currentMatches[0];
      if (pick) { OL.selectStyle(pick.id, "search"); input.blur(); closeSuggestions(); }
    } else if (e.key === "Escape") {
      // Mark handled so the global Escape handler (boot.js) doesn't ALSO clear
      // the current selection on the same keystroke — one Esc = one action.
      e.preventDefault();
      closeSuggestions();
      input.blur();
    }
  });

  sugBox.addEventListener("click", function (e) {
    var row = e.target.closest(".suggestion");
    if (row) { OL.selectStyle(row.dataset.id, "search"); input.blur(); closeSuggestions(); }
  });

  document.addEventListener("click", function (e) {
    if (!searchShell.contains(e.target)) closeSuggestions();
  });

  /* ============================ FILTERS ============================ */
  var famRow = document.getElementById("familyFilters");
  var rangeRow = document.getElementById("rangeFilters");
  var countrySelect = document.getElementById("countryFilter");
  var resultCount = document.getElementById("resultCount");

  // Family chips
  D.families.forEach(function (f) {
    var count = D.styles.filter(function (s) { return s.family === f.key; }).length;
    var chip = document.createElement("button");
    chip.className = "chip";
    chip.dataset.family = f.key;
    chip.setAttribute("aria-pressed", "false");
    chip.innerHTML = '<span class="swatch" style="background:' + f.color + '"></span>' + f.name +
                     ' <span class="count">' + count + '</span>';
    chip.addEventListener("click", function () { OL.toggleFamily(f.key); });
    famRow.appendChild(chip);
  });

  // Range sliders (ABV, IBU, SRM)
  var RANGES = [
    { key: "abv", label: "ABV", min: 0, max: 15, step: 0.5, unit: "%" },
    { key: "ibu", label: "IBU", min: 0, max: 120, step: 5, unit: "" },
    { key: "srm", label: "SRM (colour)", min: 0, max: 45, step: 1, unit: "" }
  ];
  var rangeState = {};
  RANGES.forEach(function (r) {
    rangeState[r.key] = [r.min, r.max];
    var g = document.createElement("div");
    g.className = "range-group";
    g.innerHTML =
      '<div class="rg-head"><span>' + r.label + '</span><span class="rg-val" id="rgval-' + r.key + '">all</span></div>' +
      '<div class="dual-range" data-key="' + r.key + '">' +
        '<div class="track"></div><div class="track-fill" id="fill-' + r.key + '"></div>' +
        '<input type="range" min="' + r.min + '" max="' + r.max + '" step="' + r.step + '" value="' + r.min + '" data-b="lo" aria-label="' + r.label + ' minimum">' +
        '<input type="range" min="' + r.min + '" max="' + r.max + '" step="' + r.step + '" value="' + r.max + '" data-b="hi" aria-label="' + r.label + ' maximum">' +
      '</div>';
    rangeRow.appendChild(g);

    var inputs = g.querySelectorAll("input[type=range]");
    var lo = inputs[0], hi = inputs[1];
    function update() {
      var a = parseFloat(lo.value), b = parseFloat(hi.value);
      if (a > b) { if (this === lo) a = b; else b = a; lo.value = a; hi.value = b; }
      rangeState[r.key] = [a, b];
      var isAll = (a === r.min && b === r.max);
      document.getElementById("rgval-" + r.key).textContent = isAll ? "all" :
        (r.key === "abv" ? a + "–" + b + r.unit : a + "–" + b + r.unit);
      var fill = document.getElementById("fill-" + r.key);
      var pctA = (a - r.min) / (r.max - r.min) * 100;
      var pctB = (b - r.min) / (r.max - r.min) * 100;
      fill.style.left = pctA + "%"; fill.style.width = (pctB - pctA) + "%";
      OL.setFilter(r.key, isAll ? null : [a, b]);
    }
    lo.addEventListener("input", update);
    hi.addEventListener("input", update);
    // init fill
    var fill = document.getElementById("fill-" + r.key);
    fill.style.left = "0%"; fill.style.width = "100%";
  });

  // Country select
  var countries = Array.from(new Set(D.styles.map(function (s) { return s.origin.country; }))).sort();
  countries.forEach(function (c) {
    var o = document.createElement("option");
    o.value = c; o.textContent = c;
    countrySelect.appendChild(o);
  });
  countrySelect.addEventListener("change", function () { OL.setFilter("country", countrySelect.value); });

  document.getElementById("clearFilters").addEventListener("click", function () {
    OL.clearFilters();
    input.value = "";
    closeSuggestions();
  });

  // React to filter changes: update count + reset UI on clear
  OL.on("filters", function () {
    var n = OL.filteredStyles().length;
    resultCount.innerHTML = '<b>' + n + '</b> of ' + D.styles.length + ' styles';
    // sync family chip pressed states
    famRow.querySelectorAll(".chip").forEach(function (chip) {
      var on = OL.state.filters.families.has(chip.dataset.family);
      chip.setAttribute("aria-pressed", on ? "true" : "false");
      chip.classList.toggle("is-active", on);
    });
    countrySelect.value = OL.state.filters.country;
  });

  OL.on("filters-reset", function () {
    RANGES.forEach(function (r) {
      var g = rangeRow.querySelector('[data-key="' + r.key + '"]');
      var inputs = g.querySelectorAll("input[type=range]");
      inputs[0].value = r.min; inputs[1].value = r.max;
      rangeState[r.key] = [r.min, r.max];
      document.getElementById("rgval-" + r.key).textContent = "all";
      var fill = document.getElementById("fill-" + r.key);
      fill.style.left = "0%"; fill.style.width = "100%";
    });
  });

  /* ============================ DETAIL PANEL ============================ */
  var detailEmpty = document.getElementById("detailEmpty");
  var detailContent = document.getElementById("detailContent");

  function statBar(label, range, unit, dec, cls, scaleMax) {
    var a = range[0], b = range[1];
    var loPct = Math.min(a / scaleMax * 100, 100);
    var wPct = Math.min((b - a) / scaleMax * 100, 100 - loPct);
    return '<div class="stat-bar-row">' +
      '<div class="stat-bar-head"><span class="sl">' + label + '</span>' +
      '<span class="sv">' + OL.fmtRange(range, unit, dec) + '</span></div>' +
      '<div class="stat-track"><div class="stat-fill ' + cls + '" style="left:' + loPct + '%;width:' + Math.max(wPct, 3) + '%"></div></div>' +
    '</div>';
  }

  function srmRamp(range) {
    // gradient across full SRM scale, marker band for this style
    var stops = [];
    for (var i = 1; i <= 45; i += 2) stops.push(OL.srm(i) + " " + ((i - 1) / 44 * 100) + "%");
    var loPct = (range[0]) / 45 * 100, hiPct = (range[1]) / 45 * 100;
    var mid = (range[0] + range[1]) / 2;
    return '<div class="srm-ramp"><div class="rl"><span>Colour · SRM</span><span class="rv">' + OL.fmtRange(range, "", 1) + '</span></div>' +
      '<div class="srm-scale" style="background:linear-gradient(90deg,' + stops.join(",") + ')">' +
      '<div class="srm-marker" style="left:' + (mid / 45 * 100) + '%"></div>' +
      '</div></div>';
  }

  // Serving guidance: temperature (°C + °F) and glassware.
  var GLASS_NAMES = {
    pilsner: "Pilsner glass", willi: "Willi Becher", weizen: "Weizen glass",
    pint: "Pint glass", nonic: "Nonic pint", shaker: "Shaker pint",
    chalice: "Chalice", tulip: "Tulip", snifter: "Snifter", teku: "Teku",
    stange: "Stange", flute: "Flute", thistle: "Thistle glass",
    tumbler: "Tumbler", ipa: "IPA glass"
  };
  function serveRow(style) {
    var c = style.servingC;
    var parts = [];
    if (c && c.length === 2) {
      var f = [Math.round(c[0] * 9 / 5 + 32), Math.round(c[1] * 9 / 5 + 32)];
      parts.push('<span class="serve-item"><span class="serve-k">Serve</span> ' + c[0] + '–' + c[1] + '°C · ' + f[0] + '–' + f[1] + '°F</span>');
    }
    var gname = GLASS_NAMES[style.glass];
    if (gname) parts.push('<span class="serve-item"><span class="serve-k">Glass</span> ' + gname + '</span>');
    if (!parts.length) return "";
    return '<div class="serve-row">' + parts.join("") + '</div>';
  }

  function flavorRadar(flavor) {
    var axes = [
      { k: "malt", label: "Malt" }, { k: "hop", label: "Hop" },
      { k: "bitter", label: "Bitter" }, { k: "sweet", label: "Sweet" },
      { k: "acid", label: "Acid" }, { k: "funk", label: "Funk" }
    ];
    var cx = 75, cy = 75, R = 52;
    var n = axes.length;
    var pts = [], labels = [], rings = "";
    // rings
    [0.33, 0.66, 1].forEach(function (frac) {
      var rp = axes.map(function (a, i) {
        var ang = -Math.PI / 2 + i * 2 * Math.PI / n;
        return (cx + Math.cos(ang) * R * frac).toFixed(1) + "," + (cy + Math.sin(ang) * R * frac).toFixed(1);
      });
      rings += '<polygon points="' + rp.join(" ") + '" fill="none" stroke="var(--border)" stroke-width="1"/>';
    });
    axes.forEach(function (a, i) {
      var ang = -Math.PI / 2 + i * 2 * Math.PI / n;
      var val = (flavor[a.k] || 0) / 5;
      var x = cx + Math.cos(ang) * R * val, y = cy + Math.sin(ang) * R * val;
      pts.push(x.toFixed(1) + "," + y.toFixed(1));
      var lx = cx + Math.cos(ang) * (R + 12), ly = cy + Math.sin(ang) * (R + 12);
      labels.push('<text class="radar-label" x="' + lx.toFixed(1) + '" y="' + (ly + 3).toFixed(1) + '" text-anchor="middle">' + a.label + '</text>');
      // axis line
      rings += '<line class="radar-axis" x1="' + cx + '" y1="' + cy + '" x2="' + (cx + Math.cos(ang) * R).toFixed(1) + '" y2="' + (cy + Math.sin(ang) * R).toFixed(1) + '"/>';
    });
    return '<svg class="radar" viewBox="0 0 150 150" aria-label="Flavor profile radar">' +
      rings + '<polygon class="radar-poly" points="' + pts.join(" ") + '"/>' + labels.join("") + '</svg>';
  }

  function untappdRows(style) {
    var ex = (style.untappd && style.untappd.examples) || [];
    var rows = ex.map(function (e) {
      return '<a class="untappd-row" href="' + e.url + '" target="_blank" rel="noopener" aria-label="Find ' + e.name + ' on Untappd">' +
        '<div style="min-width:0"><div class="ub-name">' + e.name + '</div>' +
        '<div class="ub-brewery">' + (e.brewery || "") + '</div></div>' +
        '<span class="ub-rating"><span class="ub-star">★</span>' + e.rating.toFixed(2) + '</span>' +
        '<span class="ub-link" aria-hidden="true">↗</span>' +
      '</a>';
    }).join("");
    var searchLink = style.untappd && style.untappd.styleSearch;
    return '<div class="untappd-block"><div class="detail-section" style="margin-top:0"><h4>Iconic examples · Untappd</h4>' +
      rows +
      (searchLink ? '<a class="untappd-row" href="' + searchLink + '" target="_blank" rel="noopener" style="justify-content:center;color:var(--amber)">Browse all ' + style.name + ' on Untappd ↗</a>' : '') +
      '<p class="untappd-note">Ratings are curated snapshots (0–5), not live Untappd data.</p></div></div>';
  }

  function relatedChips(style) {
    var rel = (style.related || []).map(function (id) {
      var r = OL.byId[id];
      if (!r) return "";
      var srm = OL.mid(r.srm);
      return '<button class="related-chip" data-related="' + id + '">' +
        '<span class="swatch' + (srm < 6 ? ' pale' : '') + '" style="background:' + OL.srm(srm) + '"></span>' + r.name + '</button>';
    }).join("");
    return rel ? '<div class="detail-section"><h4>Related styles</h4><div class="related-chips">' + rel + '</div></div>' : '';
  }

  function renderDetail(style) {
    var fam = OL.familyMeta(style.family);
    var srmMid = OL.mid(style.srm);
    var inJ = OL.inJourney(style.id);
    var inCompare = OL.state.compare.indexOf(style.id) !== -1;

    detailContent.innerHTML =
      '<div class="detail">' +
        '<div class="detail-top">' +
          '<div class="detail-glass">' + window.OLGlass.svg(style, { w: 62, h: 92 }) + '</div>' +
          '<div class="detail-title-wrap">' +
            '<div class="detail-family-tag"><span class="swatch" style="background:' + fam.color + '"></span>' + fam.name + ' · ' + style.branch[1] + '</div>' +
            '<h3>' + style.name + '</h3>' +
            '<div class="detail-origin"><span class="flag">' + style.origin.flag + '</span>' +
              style.origin.place + ', ' + style.origin.country +
              ' <span class="yr">c.' + fmtYear(style.origin.year) + '</span>' +
              (style.bjcp && style.bjcp !== "X" ? ' <span class="tag">BJCP ' + style.bjcp + '</span>' : ' <span class="tag">Emerging style</span>') +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="detail-main">' +
          '<p class="detail-desc">' + style.description + '</p>' +

          '<div class="stat-block">' +
            statBar("Alcohol · ABV", style.abv, "%", 1, "abv", 15) +
            statBar("Bitterness · IBU", style.ibu, "", 0, "ibu", 120) +
          '</div>' +
          srmRamp(style.srm) +
          serveRow(style) +

          '<div class="detail-section"><h4>History &amp; heritage</h4><p class="detail-history">' + style.history + '</p></div>' +

          '<div class="detail-section"><h4>Pairs with</h4><div class="pairings">' +
            style.pairings.map(function (p) { return '<span class="pairing">' + p + '</span>'; }).join("") +
          '</div></div>' +
        '</div>' +

        '<div class="detail-aside">' +
          '<div class="flavor-block">' +
            flavorRadar(style.flavor) +
            '<div class="tag-cloud">' + style.tags.map(function (t) { return '<span class="tag">' + t + '</span>'; }).join("") + '</div>' +
          '</div>' +
          relatedChips(style) +
          untappdRows(style) +
        '</div>' +

        '<div class="detail-actions">' +
          '<button class="btn btn-primary" data-add-journey="' + style.id + '">' + (inJ ? '✓ In your journey' : '+ Add to My Journey') + '</button>' +
          '<button class="btn btn-ghost" data-toggle-compare="' + style.id + '">' + (inCompare ? '✓ Comparing' : '⚖ Compare') + '</button>' +
          '<button class="btn btn-ghost" data-fly-map="' + style.id + '">📍 Show on map</button>' +
        '</div>' +
        (!inJ && OL.state.journey.length === 0 ? '<p class="journey-tip">Tip: Add styles you want to try — they become stamps in your passport.</p>' : '') +
      '</div>';

    detailEmpty.classList.add("hidden");
    detailContent.classList.remove("hidden");

    const detailPanel = document.getElementById("detailPanel");
    if (detailPanel) detailPanel.classList.remove("showing-empty");
  }

  function fmtYear(y) {
    return y < 0 ? Math.abs(y) + " BCE" : "" + y;
  }

  function syncPanelHeights() {
    // With map and detail now stacked full-width (independent cards),
    // we no longer force panel heights to match. Sizing is natural.
    // .detail-empty still uses --map-viz-height via CSS for visual parity with map viz.
  }
  window.syncPanelHeights = syncPanelHeights;

  // Selection -> render detail
  OL.on("select", function (p) {
    const detailPanel = document.getElementById("detailPanel");
    if (!p.id) {
      detailContent.classList.add("hidden");
      detailEmpty.classList.remove("hidden");
      if (detailPanel) detailPanel.classList.add("showing-empty");
      updateSelectionIndicator(null);
      // Clear any forced sizes (from previous populated state) so cards size naturally
      const mapP = document.querySelector(".area-map");
      const vizFrame = document.querySelector(".viz-frame");
      const mapEl = document.getElementById("map");
      const grid = document.querySelector(".explorer-grid");
      if (mapP) mapP.style.height = "";
      if (vizFrame) vizFrame.style.height = "";
      if (mapEl) mapEl.style.height = "";
      if (grid) grid.style.removeProperty("--map-viz-height");
      return;
    }

    // Preserve visual position inside the detail when its height changes (reduces upward jumps when switching styles)
    let preScrollY = window.scrollY;
    let distanceBelowDetailTop = 0;
    if (detailPanel) {
      const rect = detailPanel.getBoundingClientRect();
      distanceBelowDetailTop = preScrollY - (preScrollY + rect.top);
    }

    renderDetail(p.style);
    updateSelectionIndicator(p.style);
    if (detailPanel) {
      detailPanel.classList.remove("showing-empty");
      // Natural full height for the beer style card (now full-width below the map)
      detailPanel.style.height = "";
    }

    // Do NOT clear map heights or the --map-viz-height var here.
    // Map size is controlled by its own CSS (var + expand class) and should stay stable
    // when navigating between styles.

    // Restore the same distance below the top of the detail panel (after layout settles)
    if (detailPanel) {
      requestAnimationFrame(() => {
        const newRect = detailPanel.getBoundingClientRect();
        const target = preScrollY + newRect.top + distanceBelowDetailTop;
        if (Math.abs(target - window.scrollY) > 5) {
          window.scrollTo(0, target);
        }
      });
    }

    // scroll detail into view on small screens
    if (window.innerWidth < 1024 && p.source !== "boot" && p.source !== "tour") {
      setTimeout(function () { document.getElementById("detailPanel").scrollIntoView({ behavior: "smooth", block: "start" }); }, 60);
    }
  });

  window.addEventListener("resize", () => {
    // Cards are now stacked full-width; no cross-panel height syncing needed
  });

  // Persistent selection indicator (Stage 2 polish)
  var selInd = document.getElementById("selectionIndicator");
  function updateSelectionIndicator(style) {
    if (!selInd) return;
    var swatch = selInd.querySelector(".si-swatch");
    var nameEl = selInd.querySelector(".si-name");

    if (!style) {
      // Clear content + use both class and attribute for robust hide
      if (nameEl) nameEl.textContent = '';
      if (swatch) swatch.style.background = '';
      selInd.classList.add('hidden');
      selInd.setAttribute('hidden', '');
      selInd.style.display = 'none';
      return;
    }

    var srm = OL.mid(style.srm);
    if (swatch) swatch.style.background = OL.srm(srm);
    if (nameEl) nameEl.textContent = style.name;
    selInd.classList.remove('hidden');
    selInd.removeAttribute('hidden');
    selInd.style.display = '';

    // wire clear once
    if (!selInd._wired) {
      var clearBtn = selInd.querySelector(".si-clear");
      if (clearBtn) clearBtn.addEventListener("click", function () { OL.clearSelection(); });
      selInd._wired = true;
    }
  }

  // Re-render buttons when journey/compare changes (to update labels)
  OL.on("journey", function () {
    if (OL.state.selectedId) refreshActions();
    // Remove the first-use tip once the user has added something (Stage 3 polish)
    var tip = detailContent.querySelector(".journey-tip");
    if (tip && OL.state.journey.length > 0) tip.remove();
  });
  OL.on("compare", function () { if (OL.state.selectedId) refreshActions(); });
  function refreshActions() {
    var id = OL.state.selectedId;
    var addBtn = detailContent.querySelector("[data-add-journey]");
    var cmpBtn = detailContent.querySelector("[data-toggle-compare]");
    if (addBtn) addBtn.textContent = OL.inJourney(id) ? "✓ In your journey" : "+ Add to My Journey";
    if (cmpBtn) cmpBtn.textContent = OL.state.compare.indexOf(id) !== -1 ? "✓ Comparing" : "⚖ Compare";
  }

  // Detail panel click delegation
  detailContent.addEventListener("click", function (e) {
    var rel = e.target.closest("[data-related]");
    if (rel) { OL.selectStyle(rel.dataset.related, "detail"); return; }
    var add = e.target.closest("[data-add-journey]");
    if (add) {
      var id = add.dataset.addJourney;
      if (OL.inJourney(id)) {
        OL.removeFromJourney(id);
        window.toast("Removed from your journey", "✕");
      } else {
        OL.addToJourney(id);
        window.toast("Added to your journey", "🍺");
        // Immediately drop the tip on first add for crisp feedback
        var tip = detailContent.querySelector(".journey-tip");
        if (tip) tip.remove();
      }
      return;
    }
    var cmp = e.target.closest("[data-toggle-compare]");
    if (cmp) { OL.toggleCompare(cmp.dataset.toggleCompare); return; }
    var fly = e.target.closest("[data-fly-map]");
    if (fly) {
      document.getElementById("explorer").scrollIntoView({ behavior: "smooth" });
      OL.emit("fly-request", fly.dataset.flyMap);
      return;
    }
  });

  // No more cross-panel height sync (map and beer style detail are now stacked independent full-width cards)
})();
