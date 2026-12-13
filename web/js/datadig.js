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
    tipHide(); // a re-render removes the hovered/focused mark before it can blur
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
      el.innerHTML = '<div><strong>' + OLText("No styles match") + '</strong><br>' + OLText("Nothing fits these filters.") + ' ' +
        '<button class="link-btn" data-clear-filters>' + OLText("Clear filters") + '</button></div>';
      frame.appendChild(el);
    } else if (!show && el) { el.remove(); }
  }

  /* --------------------------- shared --------------------------- */
  // SRM is the data, so the fill is never lightened. Instead every mark gets a
  // keyline that contrasts with it: a light ring on dark beers (which would
  // otherwise vanish into the charcoal surface), a dark ring on pale ones.
  function keyline(srm) { return srm > 16 ? "oklch(0.80 0.03 80 / 0.7)" : "oklch(0.12 0.01 75 / 0.85)"; }
  function styleTip(d) {
    return '<div class="tt-name">' + d.name + '</div><div class="tt-meta">' +
      OL.fmtRange(d.abv, "%", 1) + ' · ' + OL.fmtRange(d.ibu, " IBU", 0) + ' · SRM ' + OL.fmtRange(d.srm, "", 0) +
      '<br>' + d.origin.flag + ' ' + d.origin.place + ', ' + fmtYear(d.origin.year) + '</div>';
  }
  // Wire hover/focus tooltip, click + Enter/Space to select, on any style mark.
  function bindStyleMarks(sel, onHover) {
    sel.style("cursor", "pointer")
      .on("mouseenter", function (event, d) { tipShow(styleTip(d), event); if (onHover) onHover(d, true, this); })
      .on("mousemove", function (event) { tipShow(tooltip.innerHTML, event); })
      .on("mouseleave", function (event, d) { tipHide(); if (onHover) onHover(d, false, this); })
      .on("focus", function (event, d) { tipShowAtEl(this, styleTip(d)); if (onHover) onHover(d, true, this); })
      .on("blur", function (event, d) { tipHide(); if (onHover) onHover(d, false, this); })
      .on("click", function (event, d) { OL.selectStyle(d.id, "chart"); })
      .on("keydown", function (event, d) { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); OL.selectStyle(d.id, "chart"); } });
  }
  function frameWidth(svg) { return svg.node().getBoundingClientRect().width || 700; }

  /* -------------------------- scatter --------------------------- */
  // Two readings of the same numbers. "All styles": midpoints, with the full
  // BJCP range box drawn for the hovered or selected style. "By family": small
  // multiples of range boxes, every other style in grey for context.
  var scatterMode = "all";
  var modeBar = document.getElementById("scatterMode");
  if (modeBar) modeBar.addEventListener("click", function (e) {
    var b = e.target.closest("[data-mode]");
    if (!b) return;
    scatterMode = b.dataset.mode;
    tipHide();
    modeBar.querySelectorAll("[data-mode]").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
    renderScatter();
  });
  var ABV_MAX = 14, IBU_MAX = 120;
  D.styles.forEach(function (s) { ABV_MAX = Math.max(ABV_MAX, s.abv[1]); IBU_MAX = Math.max(IBU_MAX, s.ibu[1]); });

  function axes(g, x, y, iw, ih, ticks, labels) {
    g.append("g").attr("class", "chart-axis").attr("transform", "translate(0," + ih + ")")
      .call(d3.axisBottom(x).ticks(ticks).tickSize(-ih).tickFormat(function (d) { return d + "%"; }))
      .call(function (a) { a.select(".domain").remove(); a.selectAll(".tick line").attr("stroke-opacity", 0.35); });
    g.append("g").attr("class", "chart-axis")
      .call(d3.axisLeft(y).ticks(Math.max(3, ticks - 2)).tickSize(-iw))
      .call(function (a) { a.select(".domain").remove(); a.selectAll(".tick line").attr("stroke-opacity", 0.35); });
    if (!labels) return;
    g.append("text").attr("x", iw).attr("y", ih + 34).attr("text-anchor", "end").attr("class", "axis-title").text(OLText("Alcohol (ABV %) →"));
    g.append("text").attr("x", 0).attr("y", -10).attr("class", "axis-title").text(OLText("↑ Bitterness (IBU)"));
  }

  function rangeRect(sel, x, y) {
    return sel.attr("x", function (d) { return x(d.abv[0]); })
      .attr("y", function (d) { return y(d.ibu[1]); })
      .attr("width", function (d) { return Math.max(2, x(d.abv[1]) - x(d.abv[0])); })
      .attr("height", function (d) { return Math.max(2, y(d.ibu[0]) - y(d.ibu[1])); })
      .attr("rx", 3);
  }

  function renderScatter() {
    if (!hasD3) return;
    chartEmpty("scatterSvg", activeStyles().length === 0);
    var svg = d3.select("#scatterSvg");
    svg.selectAll("*").remove();
    if (scatterMode === "family") return renderFamilies(svg);
    var W = frameWidth(svg), H = 460;
    var m = { t: 28, r: 26, b: 44, l: 40 };
    var iw = W - m.l - m.r, ih = H - m.t - m.b;
    svg.attr("viewBox", [0, 0, W, H]).style("height", H + "px");
    var g = svg.append("g").attr("transform", "translate(" + m.l + "," + m.t + ")");
    var x = d3.scaleLinear().domain([0, ABV_MAX]).range([0, iw]).nice();
    var y = d3.scaleLinear().domain([0, IBU_MAX]).range([ih, 0]).nice();
    axes(g, x, y, iw, ih, 7, true);

    var activeIds = new Set(activeStyles().map(function (s) { return s.id; }));
    var focusLayer = g.append("g").attr("pointer-events", "none");
    function showRange(d) {
      focusLayer.selectAll("*").remove();
      if (!d) return;
      var srm = OL.mid(d.srm);
      rangeRect(focusLayer.append("rect").datum(d), x, y)
        .attr("fill", OL.srm(srm)).attr("fill-opacity", 0.2)
        .attr("stroke", "var(--gold)").attr("stroke-width", 1).attr("stroke-dasharray", "4 3");
      focusLayer.append("text").attr("class", "range-label")
        .attr("x", x(d.abv[1]) + 6).attr("y", y(d.ibu[1]) + 12)
        .attr("text-anchor", x(d.abv[1]) > iw - 160 ? "end" : "start")
        .attr("dx", x(d.abv[1]) > iw - 160 ? -(x(d.abv[1]) - x(d.abv[0])) - 12 : 0)
        .text(d.name + " · range");
    }
    var selected = OL.state.selectedId && OL.byId[OL.state.selectedId];
    showRange(selected);

    // Draw dark styles last so they sit on top of the dense pale cluster.
    var order = D.styles.slice().sort(function (a, b) { return OL.mid(a.srm) - OL.mid(b.srm); });
    var dots = g.append("g").selectAll("circle").data(order).join("circle")
      .attr("class", "chart-dot")
      .attr("cx", function (d) { return x(OL.mid(d.abv)); })
      .attr("cy", function (d) { return y(OL.mid(d.ibu)); })
      .attr("r", function (d) { return d.id === OL.state.selectedId ? 7.5 : 5; })
      .attr("fill", function (d) { return OL.srm(OL.mid(d.srm)); })
      .attr("stroke", function (d) { return d.id === OL.state.selectedId ? "var(--gold)" : keyline(OL.mid(d.srm)); })
      .attr("stroke-width", function (d) { return d.id === OL.state.selectedId ? 2.5 : 1; })
      .attr("opacity", function (d) { return activeIds.has(d.id) ? 1 : 0.12; })
      .attr("tabindex", function (d) { return activeIds.has(d.id) ? 0 : null; })
      .attr("role", function (d) { return activeIds.has(d.id) ? "button" : null; })
      .attr("aria-label", function (d) { return d.name + ", " + OL.fmtRange(d.abv, "% ABV", 1) + ", " + OL.fmtRange(d.ibu, " IBU", 0) + OLText(". Select to view."); });
    bindStyleMarks(dots, function (d, on, el) {
      d3.select(el).attr("r", on || d.id === OL.state.selectedId ? 7.5 : 5);
      showRange(on ? d : selected);
    });
    if (selected) dots.filter(function (d) { return d.id === selected.id; }).raise();
  }

  function renderFamilies(svg) {
    var W = frameWidth(svg);
    var cols = W > 980 ? 4 : W > 560 ? 2 : 1;
    var gap = 22, pw = (W - gap * (cols - 1)) / cols, ph = cols === 1 ? 230 : 210;
    var m = { t: 30, r: 8, b: 26, l: 30 };
    var fams = D.families;
    var rows = Math.ceil(fams.length / cols), H = rows * (ph + gap);
    svg.attr("viewBox", [0, 0, W, H]).style("height", H + "px");
    var iw = pw - m.l - m.r, ih = ph - m.t - m.b;
    var x = d3.scaleLinear().domain([0, ABV_MAX]).range([0, iw]).nice();
    var y = d3.scaleLinear().domain([0, IBU_MAX]).range([ih, 0]).nice();
    var activeIds = new Set(activeStyles().map(function (s) { return s.id; }));

    fams.forEach(function (f, i) {
      var g = svg.append("g").attr("transform", "translate(" + ((i % cols) * (pw + gap) + m.l) + "," + (Math.floor(i / cols) * (ph + gap) + m.t) + ")");
      var mine = D.styles.filter(function (s) { return s.family === f.key; });
      var shown = mine.filter(function (s) { return activeIds.has(s.id); }).length;
      g.append("text").attr("class", "panel-label").attr("x", 0).attr("y", -12)
        .text(f.name).append("tspan").attr("class", "panel-count")
        .text("  " + (shown === mine.length ? mine.length : shown + OLText(" of ") + mine.length));
      function strokeOpacity(d) { return activeIds.has(d.id) ? (d.id === OL.state.selectedId ? 1 : 0.5) : 0.12; }
      function fillOpacity(d) { return activeIds.has(d.id) ? 0.16 : 0.04; }
      axes(g, x, y, iw, ih, 4, false);
      // Context: every other style as a faint grey point.
      g.append("g").selectAll("circle").data(D.styles.filter(function (s) { return s.family !== f.key; })).join("circle")
        .attr("cx", function (d) { return x(OL.mid(d.abv)); }).attr("cy", function (d) { return y(OL.mid(d.ibu)); })
        .attr("r", 1.6).attr("fill", "var(--ink-dim)").attr("opacity", 0.28).attr("pointer-events", "none");
      var boxes = g.append("g").selectAll("rect").data(mine).join("rect").attr("class", "range-box");
      rangeRect(boxes, x, y)
        .attr("fill", function (d) { return OL.srm(OL.mid(d.srm)); })
        .attr("fill-opacity", fillOpacity)
        .attr("stroke", function (d) { return d.id === OL.state.selectedId ? "var(--gold)" : keyline(OL.mid(d.srm)); })
        .attr("stroke-opacity", strokeOpacity)
        .attr("stroke-width", function (d) { return d.id === OL.state.selectedId ? 2 : 1; })
        .attr("tabindex", function (d) { return activeIds.has(d.id) ? 0 : null; })
        .attr("role", function (d) { return activeIds.has(d.id) ? "button" : null; })
        .attr("aria-label", function (d) { return d.name + ": " + OL.fmtRange(d.abv, "% ABV", 1) + ", " + OL.fmtRange(d.ibu, " IBU", 0) + OLText(". Select to view."); });
      bindStyleMarks(boxes, function (d, on, el) {
        d3.select(el).raise().attr("fill-opacity", on ? 0.45 : fillOpacity(d)).attr("stroke-opacity", on ? 1 : strokeOpacity(d));
      });
      g.append("g").attr("pointer-events", "none").selectAll("circle").data(mine).join("circle")
        .attr("cx", function (d) { return x(OL.mid(d.abv)); }).attr("cy", function (d) { return y(OL.mid(d.ibu)); })
        .attr("r", 2.8).attr("fill", function (d) { return OL.srm(OL.mid(d.srm)); })
        .attr("stroke", function (d) { return keyline(OL.mid(d.srm)); }).attr("stroke-width", 0.8)
        .attr("opacity", function (d) { return activeIds.has(d.id) ? 1 : 0.15; });
    });
  }

  /* ------------------------- countries -------------------------- */
  // A unit chart: every swatch is one style in its own colour, so a row shows
  // both how many styles a nation gave the world and what they look like.
  function renderCountries() {
    if (!hasD3) return;
    var svg = d3.select("#countriesSvg");
    svg.selectAll("*").remove();
    var active = activeStyles();
    chartEmpty("countriesSvg", active.length === 0);
    var byC = {};
    active.forEach(function (s) { (byC[s.origin.country] = byC[s.origin.country] || []).push(s); });
    var data = Object.keys(byC).map(function (c) {
      return { country: c, flag: byC[c][0].origin.flag, styles: byC[c].sort(function (a, b) { return OL.mid(a.srm) - OL.mid(b.srm); }) };
    }).sort(function (a, b) { return b.styles.length - a.styles.length || a.country.localeCompare(b.country); });

    var W = frameWidth(svg), labelW = W < 560 ? 116 : 170, cell = 16, pad = 3, rowH = 26;
    var perRow = Math.max(4, Math.floor((W - labelW - 40) / (cell + pad)));
    var rowsOf = function (d) { return Math.ceil(d.styles.length / perRow); };
    var y = 6, layout = data.map(function (d) { var r = { d: d, y: y }; y += rowsOf(d) * (cell + pad) + (rowH - cell); return r; });
    var H = Math.max(120, y + 6);
    svg.attr("viewBox", [0, 0, W, H]).style("height", H + "px");

    function toggleCountry(d) {
      OL.setFilter("country", OL.state.filters.country === d.country ? "" : d.country);
      window.toast(OL.state.filters.country ? OLText("Filtered to ") + d.flag + " " + d.country : OLText("Showing every nation"), "🗺️");
    }
    var row = svg.selectAll("g.unit-row").data(layout).join("g").attr("class", "unit-row")
      .attr("transform", function (r) { return "translate(0," + r.y + ")"; });
    row.append("text").attr("class", "unit-label").attr("x", labelW - 12).attr("y", cell - 3).attr("text-anchor", "end")
      .attr("tabindex", 0).attr("role", "button")
      .attr("aria-label", function (r) { return r.d.country + ", " + r.d.styles.length + OLText(" styles. Activate to filter the explorer to this country."); })
      .text(function (r) { return r.d.flag + " " + r.d.country; })
      .on("click", function (e, r) { toggleCountry(r.d); })
      .on("keydown", function (e, r) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleCountry(r.d); } });
    row.append("text").attr("class", "unit-count")
      .attr("x", function (r) { return labelW + Math.min(r.d.styles.length, perRow) * (cell + pad) + 4; })
      .attr("y", cell - 3).text(function (r) { return r.d.styles.length; });
    var units = row.selectAll("rect").data(function (r) { return r.d.styles; }).join("rect")
      .attr("class", "unit")
      .attr("x", function (d, i) { return labelW + (i % perRow) * (cell + pad); })
      .attr("y", function (d, i) { return Math.floor(i / perRow) * (cell + pad); })
      .attr("width", cell).attr("height", cell).attr("rx", 3)
      .attr("fill", function (d) { return OL.srm(OL.mid(d.srm)); })
      .attr("stroke", function (d) { return d.id === OL.state.selectedId ? "var(--gold)" : keyline(OL.mid(d.srm)); })
      .attr("stroke-width", function (d) { return d.id === OL.state.selectedId ? 2.5 : 1; })
      .attr("aria-hidden", "true");
    bindStyleMarks(units);
  }

  /* -------------------------- years ----------------------------- */
  // One dot per style, one lane per family, on a plain linear axis: every style
  // in the atlas originates between the 1370s and today, so no axis break is
  // needed. (The 13,000-year story lives in the Beerpedia timeline.)
  function renderYears() {
    if (!hasD3) return;
    var svg = d3.select("#yearSvg");
    svg.selectAll("*").remove();
    var active = activeStyles();
    chartEmpty("yearSvg", active.length === 0);
    var activeIds = new Set(active.map(function (s) { return s.id; }));
    var W = frameWidth(svg), narrow = W < 640;
    var m = { t: 26, r: 14, b: 30, l: narrow ? 92 : 150 };
    var laneH = narrow ? 58 : 46, R = narrow ? 4 : 5, fams = D.families, H = m.t + m.b + fams.length * laneH;
    svg.attr("viewBox", [0, 0, W, H]).style("height", H + "px");
    var iw = W - m.l - m.r;
    var g = svg.append("g").attr("transform", "translate(" + m.l + "," + m.t + ")");
    var years = D.styles.map(function (s) { return s.origin.year; });
    var x = d3.scaleLinear().domain([Math.floor(d3.min(years) / 50) * 50, 2025]).range([0, iw]);
    var lane = d3.scaleBand().domain(fams.map(function (f) { return f.key; })).range([0, fams.length * laneH]);

    // The craft era, annotated: where the dots pile up.
    g.append("rect").attr("x", x(1975)).attr("width", iw - x(1975)).attr("y", -8).attr("height", fams.length * laneH + 8)
      .attr("fill", "var(--amber)").attr("opacity", 0.06);
    g.append("text").attr("class", "axis-title").attr("x", x(1975) + 6).attr("y", -12).text(OLText("craft era"));
    g.append("g").attr("class", "chart-axis").attr("transform", "translate(0," + fams.length * laneH + ")")
      .call(d3.axisBottom(x).ticks(narrow ? 5 : 12).tickFormat(d3.format("d")).tickSize(-fams.length * laneH))
      .call(function (a) { a.select(".domain").remove(); a.selectAll(".tick line").attr("stroke-opacity", 0.3); });
    g.selectAll("text.lane-label").data(fams).join("text").attr("class", "lane-label")
      .attr("x", -12).attr("y", function (f) { return lane(f.key) + laneH / 2 + 4; }).attr("text-anchor", "end")
      .text(function (f) { return narrow ? f.name.split(" ")[0] : f.name; });
    g.selectAll("line.lane").data(fams).join("line").attr("class", "lane")
      .attr("x1", 0).attr("x2", iw).attr("y1", function (f) { return lane(f.key) + laneH; }).attr("y2", function (f) { return lane(f.key) + laneH; })
      .attr("stroke", "var(--border)");

    // Beeswarm within each lane: a few hundred synchronous force ticks, no animation.
    var nodes = D.styles.map(function (s) { return { s: s, x: x(s.origin.year), y: lane(s.family) + laneH / 2 }; });
    var sim = d3.forceSimulation(nodes)
      .force("x", d3.forceX(function (n) { return x(n.s.origin.year); }).strength(1))
      .force("y", d3.forceY(function (n) { return lane(n.s.family) + laneH / 2; }).strength(0.25))
      .force("c", d3.forceCollide(R + 0.6)).stop();
    for (var i = 0; i < 160; i++) sim.tick();
    nodes.forEach(function (n) {
      var c = lane(n.s.family) + laneH / 2;
      n.y = Math.max(c - laneH / 2 + R + 1, Math.min(c + laneH / 2 - R - 1, n.y));
    });
    var dots = g.append("g").selectAll("circle").data(nodes.map(function (n) { n.s.__x = n.x; n.s.__y = n.y; return n.s; })).join("circle")
      .attr("class", "chart-dot")
      .attr("cx", function (d) { return d.__x; }).attr("cy", function (d) { return d.__y; })
      .attr("r", function (d) { return d.id === OL.state.selectedId ? R + 2 : R; })
      .attr("fill", function (d) { return OL.srm(OL.mid(d.srm)); })
      .attr("stroke", function (d) { return d.id === OL.state.selectedId ? "var(--gold)" : keyline(OL.mid(d.srm)); })
      .attr("stroke-width", function (d) { return d.id === OL.state.selectedId ? 2.5 : 1; })
      .attr("opacity", function (d) { return activeIds.has(d.id) ? 1 : 0.12; })
      .attr("tabindex", function (d) { return activeIds.has(d.id) ? 0 : null; })
      .attr("role", function (d) { return activeIds.has(d.id) ? "button" : null; })
      .attr("aria-label", function (d) { return d.name + ", " + d.origin.place + ", " + fmtYear(d.origin.year) + OLText(". Select to view."); });
    bindStyleMarks(dots, function (d, on, el) { d3.select(el).attr("r", on || d.id === OL.state.selectedId ? R + 2 : R); });
  }

  /* --------------------------- table ---------------------------- */
  var sortKey = "name", sortDir = 1;
  var COLUMNS = [
    { key: "name", label: OLText("Style"), get: function (s) { return s.name; } },
    { key: "family", label: OLText("Family"), get: function (s) { return OL.familyMeta(s.family).name; } },
    { key: "country", label: OLText("Origin"), get: function (s) { return s.origin.country; } },
    { key: "year", label: OLText("Year"), get: function (s) { return s.origin.year; }, mono: true },
    { key: "abv", label: "ABV", get: function (s) { return OL.mid(s.abv); }, mono: true, fmt: function (s) { return OL.fmtRange(s.abv, "%", 1); } },
    { key: "ibu", label: "IBU", get: function (s) { return OL.mid(s.ibu); }, mono: true, fmt: function (s) { return OL.fmtRange(s.ibu, "", 0); } },
    { key: "srm", label: "SRM", get: function (s) { return OL.mid(s.srm); }, mono: true, fmt: function (s) { return OL.fmtRange(s.srm, "", 0); } },
    { key: "rating", label: OLText("Top rating"), get: function (s) { return topRating(s); }, mono: true, rating: true }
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
        '<strong style="font-family:var(--font-display);font-size:1.1rem">' + OLText("No styles match") + '</strong><br>' +
        '' + OLText("Nothing fits these filters.") + ' <button class="link-btn" data-clear-filters>' + OLText("Clear filters") + '</button></td></tr>';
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
      : active.length + OLText(" matching styles.");
  }

  function fmtYear(y) { return y < 0 ? Math.abs(y) + OLText(" BCE") : "" + y; }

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
        ' <span class="rm" data-rm="' + id + '" role="button" aria-label="' + OLText("Remove ") + s.name + '">✕</span></div>';
    }).join("");
    compareInner.innerHTML =
      '<strong style="font-family:var(--font-mono);font-size:0.72rem;letter-spacing:0.1em;text-transform:uppercase;color:var(--amber)">' + OLText("Compare") + '</strong>' +
      slots +
      (ids.length >= 2 ? '<button class="btn btn-primary btn-sm" id="compareShow" style="margin-left:auto">' + OLText("See comparison") + '</button>' : '<span style="margin-left:auto;color:var(--ink-dim);font-size:0.8rem">' + OLText("Add one more to compare") + '</span>') +
      '<button class="btn btn-ghost btn-sm" id="compareClear">' + OLText("Clear") + '</button>';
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
        compareRow(OLText("Family"), OL.familyMeta(s.family).name) +
        compareRow(OLText("Year"), fmtYear(s.origin.year)) +
        compareRow("Top Untappd", "★ " + topRating(s).toFixed(2)) +
      '</div>';
    }).join("");

    modal.innerHTML =
      '<button class="modal-close" aria-label="' + OLText("Close") + '">✕</button>' +
      '<div class="modal-head"><span class="eyebrow">' + OLText("Side by side") + '</span><h2 id="articleModalTitle" style="font-size:2rem">' + OLText("Comparison") + '</h2></div>' +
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
  // Re-rendering replaces every mark, so carry keyboard focus over to the
  // new mark for the same style instead of dropping it to <body>.
  OL.on("select", function () {
    if (currentDig === "table") return;
    var el = document.activeElement;
    var id = el && el.closest && el.closest("#dig") && el.__data__ && el.__data__.id;
    renderCurrent();
    if (!id) return;
    var marks = document.querySelectorAll("#dig-" + currentDig + " [tabindex]");
    for (var i = 0; i < marks.length; i++) {
      if (marks[i].__data__ && marks[i].__data__.id === id) { marks[i].focus(); break; }
    }
  });

  window.OLDataDig = { init: function () { renderScatter(); } };
})();
