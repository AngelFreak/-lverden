/* ØLVERDEN — map.js
   Leaflet dark map. Origin orbs per country (sized by style count),
   flight arc + glass marker on selection, ruby pins for the journey. */
(function () {
  "use strict";
  var OL = window.OL, D = OL.data;
  const sources = document.getElementById("map").dataset;
  let leaflet;
  function loadLeaflet() {
    if (!leaflet) leaflet = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = sources.leafletSrc;
      script.onload = () => window.L ? resolve() : reject(new Error("Leaflet unavailable"));
      script.onerror = () => reject(new Error("Leaflet failed to load"));
      document.head.appendChild(script);
    }).catch(error => {
      leaflet = null;
      throw error;
    });
    return leaflet;
  }

  var map, orbLayer, selLayer, journeyLayer, arcLayer;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // country -> {lat,lng,count,styles}. Aggregates from the given style set
  // (defaults to the filtered set so the map stays in sync with the explorer).
  function countryAggregates(styles) {
    var agg = {};
    styles.forEach(function (s) {
      var c = s.origin.country;
      if (!agg[c]) agg[c] = { country: c, flag: s.origin.flag, lat: 0, lng: 0, styles: [] };
      agg[c].styles.push(s);
    });
    Object.keys(agg).forEach(function (c) {
      var arr = agg[c].styles;
      agg[c].lat = d3avg(arr.map(function (s) { return s.origin.lat; }));
      agg[c].lng = d3avg(arr.map(function (s) { return s.origin.lng; }));
      agg[c].count = arr.length;
    });
    return agg;
  }
  function d3avg(a) { return a.reduce(function (x, y) { return x + y; }, 0) / a.length; }

  // Only the optimized build uses offsets. Reconstruct once for both renderers.
  function unpackMap(data) {
    for (const {geometry} of data.features) {
      const parts = geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates;
      for (const polygon of parts) {
        for (let r = 0; r < polygon.length; r++) {
          const deltas = polygon[r], ring = [];
          let x = 0, y = 0;
          for (let i = 0; i < deltas.length; i += 2) {
            x += deltas[i];
            y += deltas[i + 1];
            ring.push([x / 1000, y / 1000]);
          }
          polygon[r] = ring;
        }
      }
    }
    return data;
  }

  // The atlas and animated globe share one lazy request.
  let geography;
  function countries() {
    if (!geography) geography = fetch(sources.geoSrc).then(response => {
      if (!response.ok) throw new Error(response.statusText);
      return sources.geoSrc.includes(".delta.json")
        ? response.json().then(unpackMap) : response.json();
    }).catch(error => {
      geography = null;
      throw error;
    });
    return geography;
  }

  async function loadCountries() {
    try {
      const data = await countries();
      L.geoJSON(data, {
        pane: "countries", interactive: false,
        style: { className: "country-border", color: "#78634d", weight: 1,
                 fillColor: "#352d22", fillOpacity: 1 }
      }).addTo(map);

      const names = new Intl.DisplayNames([document.documentElement.lang], { type: "region" });
      const labels = L.layerGroup().addTo(map);
      function labelCountries() {
        labels.clearLayers();
        const bounds = map.getBounds().pad(0.1);
        const zoom = map.getZoom();
        data.features.forEach(function (feature) {
          const p = feature.properties;
          const point = [p.LABEL_Y, p.LABEL_X];
          if (!bounds.contains(point) || zoom < p.LABELRANK) return;
          const code = p.ISO_A2_EH;
          const name = /^[A-Z]{2}$/.test(code) ? names.of(code) : p.NAME;
          L.marker(point, {
            interactive: false, keyboard: false, pane: "countryNames",
            icon: L.divIcon({ className: "country-name", html: name, iconSize: [120, 20] })
          }).addTo(labels);
        });
      }
      labelCountries();
      map.on("moveend", labelCountries);
    } catch (error) {
      console.error("Map geography", error);
      window.toast(OLText("Could not load country borders"), "!");
    }
  }

  function init() {
    map = L.map("map", {
      center: [48, 8], zoom: 4, minZoom: 2, maxZoom: 10,
      maxBounds: [[-85, -180], [85, 180]], zoomControl: false, attributionControl: true
    });
    // Keep geography below all interactive layers, even if it arrives after a selection.
    L.control.zoom({ zoomInTitle: OLText("Zoom in"), zoomOutTitle: OLText("Zoom out") }).addTo(map);
    map.createPane("countries").style.zIndex = 250;
    map.createPane("countryNames").style.zIndex = 260;
    map.attributionControl.addAttribution("Natural Earth");
    loadCountries();
    new ResizeObserver(function () { map.invalidateSize({ pan: false }); }).observe(map.getContainer());

    orbLayer = L.layerGroup().addTo(map);
    selLayer = L.layerGroup().addTo(map);
    journeyLayer = L.layerGroup().addTo(map);
    arcLayer = L.layerGroup().addTo(map);

    drawOrbs();
    drawJourney();

    document.getElementById("mapReset").addEventListener("click", function () {
      map.setView([48, 8], 4, { animate: !reduceMotion });
    });

    // Map expand toggle (Stage 3)
    var expandBtn = document.getElementById("mapExpand");
    var mapFrame = document.getElementById("map").parentNode; // .viz-frame
    expandBtn.addEventListener("click", function () {
      var isExpanded = mapFrame.classList.toggle("map-expanded");
      expandBtn.textContent = isExpanded ? OLText("Collapse") : OLText("Expand");
      expandBtn.setAttribute("aria-expanded", isExpanded ? "true" : "false");
      // timing safety for Leaflet after CSS height change
      requestAnimationFrame(function () {
        setTimeout(function () {
          if (map) map.invalidateSize();
          // re-sync detail height if in empty state, since map size changed
          if (window.syncPanelHeights) window.syncPanelHeights();
        }, 60);
      });
    });
  }

  // Empty-state overlay shown when filters match no styles.
  function setEmptyState(show) {
    var frame = document.getElementById("map").parentNode; // .viz-frame
    var el = frame.querySelector(".map-empty");
    if (show && !el) {
      el = document.createElement("div");
      el.className = "map-empty";
      el.innerHTML = '<div><strong>' + OLText("No origins match") + '</strong><br>' + OLText("No styles fit these filters.") +
        ' <button class="link-btn" data-clear-filters>' + OLText("Clear filters") + '</button></div>';
      frame.appendChild(el);
    } else if (!show && el) {
      el.remove();
    }
  }

  function drawOrbs() {
    orbLayer.clearLayers();
    var styles = OL.filteredStyles();
    setEmptyState(styles.length === 0);
    var agg = countryAggregates(styles);
    Object.keys(agg).forEach(function (c) {
      var a = agg[c];
      var radius = 8 + Math.sqrt(a.count) * 4;
      var orb = L.circleMarker([a.lat, a.lng], {
        radius: radius,
        color: "var(--amber)",
        fillColor: "#EA8F00",
        fillOpacity: 0.28,
        weight: 1.5,
        className: "origin-orb"
      });
      orb.bindTooltip(a.flag + " " + c + " · " + a.count + OLText(" styles"), { direction: "top", opacity: 0.9 });
      orb.on("click", function () { openCountryPopup(a); });
      orb.addTo(orbLayer);

      // count label - dynamically sized + centered (Stage 2)
      var labelSize = Math.max(16, Math.min(28, Math.round(radius * 1.05)));
      L.marker([a.lat, a.lng], {
        icon: L.divIcon({
          className: "orb-count",
          html: '<div>' + a.count + '</div>',
          iconSize: [labelSize, labelSize],
          iconAnchor: [labelSize / 2, labelSize / 2]
        }),
        interactive: false
      }).addTo(orbLayer);
    });
  }

  function openCountryPopup(a) {
    var list = a.styles.slice().sort(function (x, y) { return x.name.localeCompare(y.name); }).map(function (s) {
      var srm = OL.mid(s.srm);
      return '<div class="pop-item" data-id="' + s.id + '"><span class="swatch' + (srm < 6 ? ' pale' : '') + '" style="background:' + OL.srm(srm) + '"></span>' + s.name + '</div>';
    }).join("");
    var html = '<div class="map-popup"><h4>' + a.flag + ' ' + a.country + '</h4>' +
      '<div style="font-size:0.78rem;color:var(--ink-dim)">' + a.count + OLText(" styles born here") + '</div>'  +
      '<div class="pop-list">' + list + '</div></div>';
    var popup = L.popup({ maxWidth: 260, className: "ol-popup" }).setLatLng([a.lat, a.lng]).setContent(html).openOn(map);
    // delegate clicks in popup
    setTimeout(function () {
      var el = document.querySelector(".ol-popup .pop-list");
      if (el) el.addEventListener("click", function (e) {
        var item = e.target.closest(".pop-item");
        if (item) { OL.selectStyle(item.dataset.id, "map"); map.closePopup(); }
      });
    }, 30);
  }

  // Glass marker as a Leaflet divIcon.
  // We ground the visual bottom of the glass exactly at the latlng by using a positioned wrapper
  // whose bottom edge is anchored, plus shapes that reach the viewBox bottom (y=92).
  function glassIcon(style) {
    var svg = window.OLGlass.svg(style, { w: 36, h: 52 });
    // The outer wrapper is the icon bounds. The inner absolutely positions the svg so its
    // bottom edge (where the glass drawing now ends) sits at the anchor point.
    var html = '<div style="position:relative;width:36px;height:52px;">' +
      '<div style="position:absolute;left:0;bottom:0;filter:drop-shadow(0 4px 8px rgba(0,0,0,.65));">' + svg + '</div>' +
      '</div>';
    return L.divIcon({
      className: "glass-marker",
      html: html,
      iconSize: [36, 52],
      iconAnchor: [18, 52]
    });
  }

  function flyToStyle(style, animate) {
    selLayer.clearLayers();
    arcLayer.clearLayers();
    var ll = [style.origin.lat, style.origin.lng];

    // pulse ring
    var ring = L.circleMarker(ll, { radius: 6, color: "var(--gold)", weight: 2, fillOpacity: 0, className: "sel-ring" }).addTo(selLayer);
    // glass marker
    var marker = L.marker(ll, { icon: glassIcon(style) }).addTo(selLayer);

    // flight arc from map center (great-circle-ish quadratic)
    if (animate && !reduceMotion) {
      var from = map.getCenter();
      // start dot: small visual origin that the arc is drawn *from* (Stage 3)
      L.circleMarker([from.lat, from.lng], {
        radius: 4,
        color: "var(--gold)",
        fillColor: "var(--amber)",
        fillOpacity: 0.95,
        weight: 1.5,
        className: "arc-start",
        interactive: false
      }).addTo(arcLayer);
      drawArc([from.lat, from.lng], ll);
      animateRing(ring);
    }
    map.flyTo(ll, Math.max(map.getZoom(), 5), { animate: animate && !reduceMotion, duration: 1 });
  }

  function drawArc(from, to) {
    // build a curved polyline via a lifted midpoint
    var latlngs = [];
    var steps = 40;
    var midLat = (from[0] + to[0]) / 2, midLng = (from[1] + to[1]) / 2;
    var dx = to[1] - from[1], dy = to[0] - from[0];
    var dist = Math.sqrt(dx * dx + dy * dy);
    var lift = dist * 0.25;
    // perpendicular offset for the control point
    var cLat = midLat + (-dx / (dist || 1)) * lift;
    var cLng = midLng + (dy / (dist || 1)) * lift;
    for (var i = 0; i <= steps; i++) {
      var t = i / steps;
      var lat = (1 - t) * (1 - t) * from[0] + 2 * (1 - t) * t * cLat + t * t * to[0];
      var lng = (1 - t) * (1 - t) * from[1] + 2 * (1 - t) * t * cLng + t * t * to[1];
      latlngs.push([lat, lng]);
    }
    var arc = L.polyline(latlngs, {
      color: "var(--gold)", weight: 2, opacity: 0.8, dashArray: "6 8", className: "flight-arc"
    }).addTo(arcLayer);
    // animate dash offset
    var path = arc.getElement();
    if (path) {
      path.style.strokeDashoffset = "200";
      path.style.transition = "stroke-dashoffset 1.1s cubic-bezier(0.16,1,0.3,1)";
      requestAnimationFrame(function () { path.style.strokeDashoffset = "0"; });
      setTimeout(function () { arc.setStyle({ opacity: 0.35 }); }, 1400);
    }
  }

  function animateRing(ring) {
    var r = 6, grow = true;
    var el = ring.getElement();
    // simple expanding pulse using Leaflet setRadius
    var count = 0;
    var iv = setInterval(function () {
      r += 3;
      ring.setRadius(r);
      ring.setStyle({ opacity: Math.max(0, 1 - r / 30) });
      if (r > 28) { r = 6; count++; ring.setStyle({ opacity: 1 }); }
      if (count >= 2) { clearInterval(iv); ring.setRadius(7); ring.setStyle({ opacity: 0.9 }); }
    }, 60);
  }

  function drawJourney() {
    journeyLayer.clearLayers();
    OL.state.journey.forEach(function (id) {
      var s = OL.byId[id];
      if (!s) return;
      var pin = L.circleMarker([s.origin.lat, s.origin.lng], {
        radius: 6, color: "var(--ruby-bright)", fillColor: "#B03A2E", fillOpacity: 0.85, weight: 2, className: "journey-pin"
      });
      pin.bindTooltip("🍺 " + s.name + OLText(" (in your journey)"), { direction: "top" });
      pin.on("click", function () { OL.selectStyle(id, "map"); });
      pin.addTo(journeyLayer);
    });
  }

  // Events
  OL.on("select", function (p) {
    var frame = document.getElementById("map").parentNode;
    if (p.id && map) {
      flyToStyle(p.style, p.source !== "boot");
      if (frame) frame.classList.add("has-selection");
    } else if (map) {
      selLayer.clearLayers();
      arcLayer.clearLayers();
      if (frame) frame.classList.remove("has-selection");
    }
  });
  OL.on("journey", function () { if (map) drawJourney(); });
  OL.on("fly-request", function (id) { var s = OL.byId[id]; if (s && map) flyToStyle(s, true); });
  // Keep orbs in sync with the explorer's active filters.
  OL.on("filters", function () { if (map) drawOrbs(); });

  // Clear-filters button inside the empty-state overlay.
  document.getElementById("map").parentNode.addEventListener("click", function (e) {
    if (e.target.closest("[data-clear-filters]")) OL.clearFilters();
  });

  window.OLMap = {
    // The globe uses Leaflet's line simplifier, but does not need a map instance.
    countries: () => Promise.all([countries(), loadLeaflet()]).then(([data]) => data),
    init: async function () {
      await loadLeaflet();
      if (map) return; // idempotent: boot starts it lazily, tours may ask again
      init();
      // Leaflet needs a size recalc if container was hidden/resized
      setTimeout(function () { if (map) map.invalidateSize(); }, 200);
      if (OL.state.selectedId) flyToStyle(OL.byId[OL.state.selectedId], false);
    },
    // Recalculate tile layout — used by the tour when it scrolls the map into view.
    invalidateSize: function () { if (map) map.invalidateSize(); }
  };
})();
