/* ØLVERDEN — datadig.js
   Charts (ABV×IBU scatter, per-country bars, origin-year histogram),
   sortable table, and the compare drawer. All respect active filters. */
(function () {
  "use strict";
  var OL = window.OL, D = OL.data;
  var hasD3 = typeof d3 !== "undefined";
  var tooltip = document.getElementById("vizTooltip");

  var currentDig = "scatter";

  /* ---------------------------- tabs ---------------------------- */
  var tabs = document.getElementById("digTabs");
  tabs.addEventListener("click", function (e) {
    var t = e.target.closest(".dig-tab");
    if (!t) return;
    currentDig = t.dataset.dig;
    tabs.querySelectorAll(".dig-tab").forEach(function (x) { x.classList.toggle("is-active", x === t); });
    document.querySelectorAll(".dig-panel").forEach(function (p) {
      p.classList.toggle("is-active", p.id === "dig-" + currentDig);
    });
    renderCurrent();
  });

  function renderCurrent() {
    if (currentDig === "scatter") renderScatter();
    else if (currentDig === "countries") renderCountries();
    else if (currentDig === "timeline") renderYears();
    else if (currentDig === "table") renderTable();
  }

  function activeStyles() { return OL.filteredStyles(); }
  function isFiltered() { return activeStyles().length !== D.styles.length; }

  function tipShow(html, event) {
    tooltip.innerHTML = html; tooltip.classList.add("show");
    var x = event.clientX + 14, y = event.clientY + 14;
    if (x + 250 > window.innerWidth) x = event.clientX - 250;
    tooltip.style.left = x + "px"; tooltip.style.top = y + "px";
  }
  function tipHide() { tooltip.classList.remove("show"); }
  // Position tooltip beside a focused element (keyboard, no pointer coords).
  function tipShowAtEl(el, html) {
    tooltip.innerHTML = html; tooltip.classList.add("show");
    var r = el.getBoundingClientRect();
    var x = r.right + 12, y = r.top;
    if (x + 250 > window.innerWidth) x = r.left - 260;
    tooltip.style.left = x + "px"; tooltip.style.top = y + "px";
  }

  // Empty-state overlay for a chart frame (the .chart-frame wrapping the SVG).
  function chartEmpty(svgId, show) {
    var frame = document.getElementById(svgId).closest(".chart-frame");
    if (!frame) return;
    frame.style.position = "relative";
    var el = frame.querySelector(".viz-empty");
    if (show && !el) {
      el = document.createElement("div");
      el.className = "viz-empty";
      el.innerHTML = '<div><strong>No styles match</strong><br>Nothing fits these filters. ' +
        '<button class="link-btn" data-clear-filters>Clear filters</button></div>';
      frame.appendChild(el);
    } else if (!show && el) { el.remove(); }
  }

  /* -------------------------- scatter --------------------------- */
  function renderScatter() {
    if (!hasD3) return;
    chartEmpty("scatterSvg", activeStyles().length === 0);
    var svg = d3.select("#scatterSvg");
    svg.selectAll("*").remove();
    var box = svg.node().getBoundingClientRect();
    var W = box.width || 700, H = 460;
    var m = { t: 20, r: 20, b: 48, l: 52 };
    var iw = W - m.l - m.r, ih = H - m.t - m.b;
    svg.attr("viewBox", [0, 0, W, H]);
    var g = svg.append("g").attr("transform", "translate(" + m.l + "," + m.t + ")");

    var x = d3.scaleLinear().domain([0, 13]).range([0, iw]).nice();
    var y = d3.scaleLinear().domain([0, 115]).range([ih, 0]).nice();

    // axes
    g.append("g").attr("class", "chart-axis").attr("transform", "translate(0," + ih + ")").call(d3.axisBottom(x).ticks(7).tickFormat(function (d) { return d + "%"; }));
    g.append("g").attr("class", "chart-axis").call(d3.axisLeft(y).ticks(6));
    g.append("text").attr("x", iw / 2).attr("y", ih + 40).attr("text-anchor", "middle").style("fill", "var(--ink-dim)").style("font-size", "12px").text("Alcohol (ABV %)");
    g.append("text").attr("transform", "rotate(-90)").attr("x", -ih / 2).attr("y", -38).attr("text-anchor", "middle").style("fill", "var(--ink-dim)").style("font-size", "12px").text("Bitterness (IBU)");

    var active = activeStyles();
    var activeIds = new Set(active.map(function (s) { return s.id; }));

    g.selectAll("circle")
      .data(D.styles)
      .join("circle")
      .attr("class", "chart-dot")
      .attr("cx", function (d) { return x(OL.mid(d.abv)); })
      .attr("cy", function (d) { return y(OL.mid(d.ibu)); })
      .attr("r", function (d) { return d.id === OL.state.selectedId ? 8 : 5; })
      .attr("fill", function (d) { return OL.srm(OL.mid(d.srm)); })
      .attr("stroke", function (d) { return d.id === OL.state.selectedId ? "var(--gold)" : "oklch(0.35 0.02 75)"; })
      .attr("stroke-width", function (d) { return d.id === OL.state.selectedId ? 2 : 0.6; })
      .attr("opacity", function (d) { return activeIds.has(d.id) ? 0.92 : 0.12; })
      .style("cursor", "pointer")
      // Only matching dots are focusable, to keep tab order sane on a dense chart.
      .attr("tabindex", function (d) { return activeIds.has(d.id) ? 0 : null; })
      .attr("role", function (d) { return activeIds.has(d.id) ? "button" : null; })
      .attr("aria-label", function (d) {
        return d.name + ", " + OL.fmtRange(d.abv, "% ABV", 1) + ", " + OL.fmtRange(d.ibu, " IBU", 0) + ". Select to view.";
      })
      .on("mouseenter", function (event, d) {
        tipShow('<div class="tt-name">' + d.name + '</div><div class="tt-meta">' + OL.fmtRange(d.abv, "%", 1) + ' · ' + OL.fmtRange(d.ibu, " IBU", 0) + ' · SRM ' + OL.fmtRange(d.srm, "", 0) + '</div>', event);
        d3.select(this).attr("r", 8);
      })
      .on("mousemove", function (event) { tipShow(tooltip.innerHTML, event); })
      .on("mouseleave", function (event, d) { tipHide(); d3.select(this).attr("r", d.id === OL.state.selectedId ? 8 : 5); })
      .on("focus", function (event, d) { tipShowAtEl(this, '<div class="tt-name">' + d.name + '</div><div class="tt-meta">' + OL.fmtRange(d.abv, "%", 1) + ' · ' + OL.fmtRange(d.ibu, " IBU", 0) + '</div>'); d3.select(this).attr("r", 8); })
      .on("blur", function (event, d) { tipHide(); d3.select(this).attr("r", d.id === OL.state.selectedId ? 8 : 5); })
      .on("click", function (event, d) { OL.selectStyle(d.id, "chart"); })
      .on("keydown", function (event, d) { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); OL.selectStyle(d.id, "chart"); } });
  }

  /* ------------------------- countries -------------------------- */
  function renderCountries() {
    if (!hasD3) return;
    var svg = d3.select("#countriesSvg");
    svg.selectAll("*").remove();
    var active = activeStyles();
    chartEmpty("countriesSvg", active.length === 0);
    var counts = {};
    active.forEach(function (s) { counts[s.origin.country] = (counts[s.origin.country] || 0) + 1; });
    var flags = {};
    D.styles.forEach(function (s) { flags[s.origin.country] = s.origin.flag; });
    var data = Object.keys(counts).map(function (c) { return { country: c, count: counts[c], flag: flags[c] }; })
      .sort(function (a, b) { return b.count - a.count; });

    var box = svg.node().getBoundingClientRect();
    var W = box.width || 700, H = Math.max(300, data.length * 30 + 40);
    var m = { t: 10, r: 40, b: 20, l: 150 };
    var iw = W - m.l - m.r, ih = H - m.t - m.b;
    svg.attr("viewBox", [0, 0, W, H]).style("height", H + "px");
    var g = svg.append("g").attr("transform", "translate(" + m.l + "," + m.t + ")");

    var x = d3.scaleLinear().domain([0, d3.max(data, function (d) { return d.count; }) || 1]).range([0, iw]);
    var y = d3.scaleBand().domain(data.map(function (d) { return d.country; })).range([0, ih]).padding(0.28);

    g.append("g").attr("class", "chart-axis").call(d3.axisLeft(y).tickFormat(function (c) {
      var d = data.find(function (x) { return x.country === c; });
      return d.flag + " " + c;
    }));

    function toggleCountry(d) {
      OL.setFilter("country", OL.state.filters.country === d.country ? "" : d.country);
      window.toast("Filtered to " + d.flag + " " + d.country, "🗺️");
    }
    g.selectAll("rect").data(data).join("rect")
      .attr("class", "chart-bar")
      .attr("y", function (d) { return y(d.country); })
      .attr("height", y.bandwidth())
      .attr("x", 0)
      .attr("width", function (d) { return x(d.count); })
      .attr("rx", 4)
      .attr("fill", "var(--amber)")
      .attr("opacity", 0.85)
      .style("cursor", "pointer")
      .attr("tabindex", 0)
      .attr("role", "button")
      .attr("aria-label", function (d) { return d.count + " " + d.country + " styles. Activate to filter the explorer to this country."; })
      .on("mouseenter", function () { d3.select(this).attr("opacity", 1); })
      .on("mouseleave", function () { d3.select(this).attr("opacity", 0.85); })
      .on("focus", function () { d3.select(this).attr("opacity", 1); })
      .on("blur", function () { d3.select(this).attr("opacity", 0.85); })
      .on("click", function (event, d) { toggleCountry(d); })
      .on("keydown", function (event, d) { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); toggleCountry(d); } });

    g.selectAll("text.val").data(data).join("text").attr("class", "val")
      .attr("x", function (d) { return x(d.count) + 6; })
      .attr("y", function (d) { return y(d.country) + y.bandwidth() / 2 + 4; })
      .style("fill", "var(--gold)").style("font-family", "var(--font-mono)").style("font-size", "12px")
      .text(function (d) { return d.count; });
  }

  /* -------------------------- years ----------------------------- */
  function renderYears() {
    if (!hasD3) return;
    var svg = d3.select("#yearSvg");
    svg.selectAll("*").remove();
    var active = activeStyles();
    chartEmpty("yearSvg", active.length === 0);
    // bucket by era
    var buckets = [
      { label: "Ancient", lo: -12000, hi: 999 },
      { label: "1000s", lo: 1000, hi: 1499 },
      { label: "1500s", lo: 1500, hi: 1699 },
      { label: "1700s", lo: 1700, hi: 1799 },
      { label: "1800s", lo: 1800, hi: 1899 },
      { label: "1900–79", lo: 1900, hi: 1979 },
      { label: "1980s", lo: 1980, hi: 1989 },
      { label: "1990s", lo: 1990, hi: 1999 },
      { label: "2000s", lo: 2000, hi: 2009 },
      { label: "2010s+", lo: 2010, hi: 3000 }
    ];
    buckets.forEach(function (b) { b.count = active.filter(function (s) { return s.origin.year >= b.lo && s.origin.year <= b.hi; }).length; });

    var box = svg.node().getBoundingClientRect();
    var W = box.width || 700, H = 420;
    var m = { t: 20, r: 20, b: 60, l: 40 };
    var iw = W - m.l - m.r, ih = H - m.t - m.b;
    svg.attr("viewBox", [0, 0, W, H]);
    var g = svg.append("g").attr("transform", "translate(" + m.l + "," + m.t + ")");

    var x = d3.scaleBand().domain(buckets.map(function (b) { return b.label; })).range([0, iw]).padding(0.22);
    var y = d3.scaleLinear().domain([0, d3.max(buckets, function (b) { return b.count; }) || 1]).range([ih, 0]).nice();

    g.append("g").attr("class", "chart-axis").attr("transform", "translate(0," + ih + ")").call(d3.axisBottom(x))
      .selectAll("text").attr("transform", "rotate(-35)").style("text-anchor", "end");
    g.append("g").attr("class", "chart-axis").call(d3.axisLeft(y).ticks(5));

    g.selectAll("rect").data(buckets).join("rect")
      .attr("x", function (b) { return x(b.label); })
      .attr("width", x.bandwidth())
      .attr("y", function (b) { return y(b.count); })
      .attr("height", function (b) { return ih - y(b.count); })
      .attr("rx", 4)
      .attr("fill", function (b, i) { return i >= 6 ? "var(--gold)" : "var(--copper)"; })
      .attr("opacity", 0.9);

    g.selectAll("text.val").data(buckets).join("text").attr("class", "val")
      .attr("x", function (b) { return x(b.label) + x.bandwidth() / 2; })
      .attr("y", function (b) { return y(b.count) - 6; })
      .attr("text-anchor", "middle")
      .style("fill", "var(--ink-muted)").style("font-family", "var(--font-mono)").style("font-size", "12px")
      .text(function (b) { return b.count || ""; });
  }

  /* --------------------------- table ---------------------------- */
  var sortKey = "name", sortDir = 1;
  var COLUMNS = [
    { key: "name", label: "Style", get: function (s) { return s.name; } },
    { key: "family", label: "Family", get: function (s) { return OL.familyMeta(s.family).name; } },
    { key: "country", label: "Origin", get: function (s) { return s.origin.country; } },
    { key: "year", label: "Year", get: function (s) { return s.origin.year; }, mono: true },
    { key: "abv", label: "ABV", get: function (s) { return OL.mid(s.abv); }, mono: true, fmt: function (s) { return OL.fmtRange(s.abv, "%", 1); } },
    { key: "ibu", label: "IBU", get: function (s) { return OL.mid(s.ibu); }, mono: true, fmt: function (s) { return OL.fmtRange(s.ibu, "", 0); } },
    { key: "srm", label: "SRM", get: function (s) { return OL.mid(s.srm); }, mono: true, fmt: function (s) { return OL.fmtRange(s.srm, "", 0); } },
    { key: "rating", label: "Top rating", get: function (s) { return topRating(s); }, mono: true, rating: true }
  ];
  function topRating(s) {
    var ex = (s.untappd && s.untappd.examples) || [];
    return ex.reduce(function (mx, e) { return Math.max(mx, e.rating || 0); }, 0);
  }

  function renderTable() {
    var active = activeStyles().slice();
    active.sort(function (a, b) {
      var col = COLUMNS.find(function (c) { return c.key === sortKey; });
      var va = col.get(a), vb = col.get(b);
      if (typeof va === "string") return va.localeCompare(vb) * sortDir;
      return (va - vb) * sortDir;
    });
    var table = document.getElementById("dataTable");
    var thead = table.querySelector("thead"), tbody = table.querySelector("tbody");
    thead.innerHTML = "<tr>" + COLUMNS.map(function (c) {
      var ind = c.key === sortKey ? ' <span class="sort-ind">' + (sortDir === 1 ? "▲" : "▼") + "</span>" : "";
      return '<th data-key="' + c.key + '">' + c.label + ind + '</th>';
    }).join("") + "</tr>";

    var note = document.getElementById("tableNote");
    if (active.length === 0) {
      tbody.innerHTML = '<tr><td colspan="' + COLUMNS.length + '" style="text-align:center;padding:2.5rem 1rem;color:var(--ink-muted)">' +
        '<strong style="font-family:var(--font-display);font-size:1.1rem">No styles match</strong><br>' +
        'Nothing fits these filters. <button class="link-btn" data-clear-filters>Clear filters</button></td></tr>';
      note.textContent = "";
      return;
    }

    var rows = active.slice(0, 120);
    tbody.innerHTML = rows.map(function (s) {
      var srm = OL.mid(s.srm);
      return '<tr data-id="' + s.id + '">' + COLUMNS.map(function (c) {
        if (c.key === "name") {
          return '<td class="td-name"><span class="swatch' + (srm < 6 ? ' pale' : '') + '" style="background:' + OL.srm(srm) + ';display:inline-block;vertical-align:-2px;margin-right:6px"></span>' + s.name + '</td>';
        }
        if (c.rating) {
          var r = topRating(s);
          return '<td class="td-rating">★ ' + r.toFixed(2) + '</td>';
        }
        if (c.key === "country") return '<td>' + s.origin.flag + ' ' + s.origin.country + '</td>';
        if (c.key === "year") return '<td class="td-mono">' + fmtYear(s.origin.year) + '</td>';
        var txt = c.fmt ? c.fmt(s) : c.get(s);
        return '<td class="' + (c.mono ? "td-mono" : "") + '">' + txt + '</td>';
      }).join("") + '</tr>';
    }).join("");

    note.textContent = active.length > 120
      ? "Showing 120 of " + active.length + " matching styles. Narrow with filters to see the rest."
      : active.length + " matching styles.";
  }

  function fmtYear(y) { return y < 0 ? Math.abs(y) + " BCE" : "" + y; }

  document.getElementById("dataTable").addEventListener("click", function (e) {
    if (e.target.closest("[data-clear-filters]")) { OL.clearFilters(); return; }
    var th = e.target.closest("th");
    if (th) {
      var k = th.dataset.key;
      if (k === sortKey) sortDir *= -1; else { sortKey = k; sortDir = (k === "name" || k === "family" || k === "country") ? 1 : -1; }
      renderTable();
      return;
    }
    var tr = e.target.closest("tr[data-id]");
    if (tr) OL.selectStyle(tr.dataset.id, "table");
  });

  /* -------------------------- compare --------------------------- */
  var compareBar = document.getElementById("compareBar");
  var compareInner = document.getElementById("compareInner");

  OL.on("compare", function (ids) {
    if (!ids.length) { compareBar.classList.remove("show"); return; }
    compareBar.classList.add("show");
    var slots = ids.map(function (id) {
      var s = OL.byId[id]; var srm = OL.mid(s.srm);
      return '<div class="compare-slot"><span class="swatch' + (srm < 6 ? ' pale' : '') + '" style="background:' + OL.srm(srm) + '"></span>' + s.name +
        ' <span class="rm" data-rm="' + id + '" role="button" aria-label="Remove ' + s.name + '">✕</span></div>';
    }).join("");
    compareInner.innerHTML =
      '<strong style="font-family:var(--font-mono);font-size:0.72rem;letter-spacing:0.1em;text-transform:uppercase;color:var(--amber)">Compare</strong>' +
      slots +
      (ids.length >= 2 ? '<button class="btn btn-primary btn-sm" id="compareShow" style="margin-left:auto">See comparison</button>' : '<span style="margin-left:auto;color:var(--ink-dim);font-size:0.8rem">Add ' + (2 - ids.length) + ' more to compare</span>') +
      '<button class="btn btn-ghost btn-sm" id="compareClear">Clear</button>';
  });

  compareInner.addEventListener("click", function (e) {
    var rm = e.target.closest("[data-rm]");
    if (rm) { OL.removeCompare(rm.dataset.rm); return; }
    if (e.target.id === "compareClear") { OL.clearCompare(); return; }
    if (e.target.id === "compareShow") { showCompareModal(); return; }
  });

  function showCompareModal() {
    var ids = OL.state.compare;
    var styles = ids.map(function (id) { return OL.byId[id]; });
    var backdrop = document.getElementById("backdrop");
    var modal = document.getElementById("articleModal");

    var cols = styles.map(function (s) {
      var srm = OL.mid(s.srm);
      return '<div>' +
        '<div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.6rem">' +
        window.OLGlass.svg(s, { w: 34, h: 50 }) +
        '<div><div style="font-family:var(--font-display);font-size:1.05rem">' + s.name + '</div>' +
        '<div style="font-size:0.75rem;color:var(--ink-dim)">' + s.origin.flag + ' ' + s.origin.country + '</div></div></div>' +
        compareRow("ABV", OL.fmtRange(s.abv, "%", 1)) +
        compareRow("IBU", OL.fmtRange(s.ibu, "", 0)) +
        compareRow("SRM", OL.fmtRange(s.srm, "", 0)) +
        compareRow("Family", OL.familyMeta(s.family).name) +
        compareRow("Year", fmtYear(s.origin.year)) +
        compareRow("Top Untappd", "★ " + topRating(s).toFixed(2)) +
      '</div>';
    }).join("");

    modal.innerHTML =
      '<button class="modal-close" aria-label="Close">✕</button>' +
      '<div class="modal-head"><span class="eyebrow">Side by side</span><h2 id="articleModalTitle" style="font-size:2rem">Comparison</h2></div>' +
      '<div class="modal-body"><div class="compare-drawer-grid">' + cols + '</div></div>';

    modal.setAttribute("tabindex", "-1");
    modal.classList.add("show");
    backdrop.classList.add("show");
    modal.querySelector(".modal-close").addEventListener("click", closeModal);
    if (window.OLTours && window.OLTours.openDialog) window.OLTours.openDialog(modal);
  }
  function compareRow(label, val) {
    return '<div style="display:flex;justify-content:space-between;padding:0.4rem 0;border-bottom:1px solid var(--border);font-size:0.85rem">' +
      '<span style="color:var(--ink-dim);font-family:var(--font-mono);font-size:0.72rem;text-transform:uppercase">' + label + '</span>' +
      '<span class="mono" style="color:var(--gold)">' + val + '</span></div>';
  }
  function closeModal() {
    document.getElementById("articleModal").classList.remove("show");
    document.getElementById("backdrop").classList.remove("show");
    if (window.OLTours && window.OLTours.closeDialog) window.OLTours.closeDialog();
  }

  // Clear-filters buttons inside chart empty-states.
  document.getElementById("dig").addEventListener("click", function (e) {
    if (e.target.closest("[data-clear-filters]")) OL.clearFilters();
  });

  // Re-render on filters/selection
  OL.on("filters", function () { renderCurrent(); });
  OL.on("select", function () {
    if (currentDig === "scatter") renderScatter();
    if (currentDig === "table") { /* keep sort, just re-highlight not needed */ }
  });

  window.OLDataDig = { init: function () { renderScatter(); } };
})();
