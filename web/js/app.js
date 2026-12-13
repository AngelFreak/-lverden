/* ØLVERDEN — app.js
   Central state store + pub/sub. Selecting a style anywhere publishes to every
   view (search, tree, map, detail, tour). This sync IS the product. */
(function () {
  "use strict";

  var DATA = window.OLVERDEN_DATA;

  // Index styles by id for O(1) lookup.
  var byId = {};
  DATA.styles.forEach(function (s) { byId[s.id] = s; });

  // ---- State ----
  var state = {
    selectedId: null,
    filters: {
      families: new Set(),      // empty = all
      country: "",
      abv: null,                // [min,max] or null
      ibu: null,
      srm: null,
      query: ""
    },
    journey: [],                // array of style ids
    compare: []                 // array of style ids (max 3)
  };

  // ---- Pub/sub ----
  var listeners = {};           // event -> [fn]
  function on(evt, fn) { (listeners[evt] = listeners[evt] || []).push(fn); }
  function emit(evt, payload) {
    (listeners[evt] || []).forEach(function (fn) {
      try { fn(payload); } catch (e) { console.error("[olverden] listener error on " + evt, e); }
    });
  }

  // ---- Selection (the heart) ----
  function selectStyle(id, source) {
    if (!byId[id]) return;
    state.selectedId = id;
    emit("select", { id: id, style: byId[id], source: source || "unknown" });
  }
  function clearSelection() {
    state.selectedId = null;
    emit("select", { id: null, style: null, source: "clear" });
  }

  // ---- Filtering ----
  function matchesFilters(s) {
    var f = state.filters;
    if (f.families.size && !f.families.has(s.family)) return false;
    if (f.country && s.origin.country !== f.country) return false;
    if (f.abv) { var a = mid(s.abv); if (a < f.abv[0] || a > f.abv[1]) return false; }
    if (f.ibu) { var b = mid(s.ibu); if (b < f.ibu[0] || b > f.ibu[1]) return false; }
    if (f.srm) { var c = mid(s.srm); if (c < f.srm[0] || c > f.srm[1]) return false; }
    if (f.query) {
      var q = f.query.toLowerCase();
      var hay = (s.name + " " + s.family + " " + s.branch.join(" ") + " " +
                 s.origin.country + " " + s.origin.place + " " + s.tags.join(" ") + " " +
                 s.description).toLowerCase();
      if (hay.indexOf(q) === -1) return false;
    }
    return true;
  }
  function filteredStyles() { return DATA.styles.filter(matchesFilters); }

  function setFilter(key, value) {
    state.filters[key] = value;
    emit("filters", state.filters);
  }
  function toggleFamily(fam) {
    var set = state.filters.families;
    if (set.has(fam)) set.delete(fam); else set.add(fam);
    emit("filters", state.filters);
  }
  function clearFilters() {
    state.filters.families = new Set();
    state.filters.country = "";
    state.filters.abv = null;
    state.filters.ibu = null;
    state.filters.srm = null;
    state.filters.query = "";
    emit("filters", state.filters);
    emit("filters-reset");
  }

  // ---- Journey (persisted) ----
  var LS_JOURNEY = "olverden.journey.v2";
  var LS_ONBOARD = "olverden.onboarded.v2";

  function loadJourney() {
    try {
      var raw = localStorage.getItem(LS_JOURNEY);
      if (raw) {
        var ids = JSON.parse(raw);
        state.journey = ids.filter(function (id) { return byId[id]; });
      }
    } catch (e) { state.journey = []; }
  }
  function saveJourney() {
    try { localStorage.setItem(LS_JOURNEY, JSON.stringify(state.journey)); } catch (e) {}
  }
  function inJourney(id) { return state.journey.indexOf(id) !== -1; }
  function addToJourney(id) {
    if (!byId[id] || inJourney(id)) return false;
    state.journey.push(id);
    saveJourney();
    emit("journey", state.journey);
    return true;
  }
  function removeFromJourney(id) {
    var i = state.journey.indexOf(id);
    if (i === -1) return false;
    state.journey.splice(i, 1);
    saveJourney();
    emit("journey", state.journey);
    return true;
  }
  function clearJourney() {
    state.journey = [];
    saveJourney();
    emit("journey", state.journey);
  }

  // ---- Compare ----
  function toggleCompare(id) {
    if (!byId[id]) return;
    var i = state.compare.indexOf(id);
    if (i !== -1) { state.compare.splice(i, 1); }
    else {
      if (state.compare.length >= 3) state.compare.shift();
      state.compare.push(id);
    }
    emit("compare", state.compare);
  }
  function removeCompare(id) {
    var i = state.compare.indexOf(id);
    if (i !== -1) { state.compare.splice(i, 1); emit("compare", state.compare); }
  }
  function clearCompare() { state.compare = []; emit("compare", state.compare); }

  // ---- Onboarding flag ----
  function isOnboarded() { try { return !!localStorage.getItem(LS_ONBOARD); } catch (e) { return true; } }
  function setOnboarded() { try { localStorage.setItem(LS_ONBOARD, "1"); } catch (e) {} }

  // ---- Utils ----
  function mid(range) { return (range[0] + range[1]) / 2; }
  function fmtRange(range, unit, dec) {
    dec = dec || 0;
    var a = range[0].toFixed(dec).replace(/\.0$/, "");
    var b = range[1].toFixed(dec).replace(/\.0$/, "");
    if (document.documentElement.lang === "da") { a = a.replace(".", ","); b = b.replace(".", ","); }
    return a + "–" + b + (unit || "");
  }
  function familyMeta(key) {
    return DATA.families.find(function (f) { return f.key === key; }) || { name: key, color: "#888" };
  }
  function stylesInCountry(country) {
    return DATA.styles.filter(function (s) { return s.origin.country === country; });
  }
  function star() { return "★"; }

  // ---- Public API ----
  window.OL = {
    data: DATA,
    byId: byId,
    state: state,
    on: on,
    emit: emit,
    // selection
    selectStyle: selectStyle,
    clearSelection: clearSelection,
    // filters
    matchesFilters: matchesFilters,
    filteredStyles: filteredStyles,
    setFilter: setFilter,
    toggleFamily: toggleFamily,
    clearFilters: clearFilters,
    // journey
    loadJourney: loadJourney,
    inJourney: inJourney,
    addToJourney: addToJourney,
    removeFromJourney: removeFromJourney,
    clearJourney: clearJourney,
    // compare
    toggleCompare: toggleCompare,
    removeCompare: removeCompare,
    clearCompare: clearCompare,
    // onboarding
    isOnboarded: isOnboarded,
    setOnboarded: setOnboarded,
    // utils
    mid: mid,
    fmtRange: fmtRange,
    familyMeta: familyMeta,
    stylesInCountry: stylesInCountry,
    srm: window.srmToColor
  };

  // ---- Toast helper (global) ----
  window.toast = function (msg, icon) {
    var stack = document.getElementById("toastStack");
    if (!stack) return;
    var el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = '<span class="t-ic">' + (icon || "🍺") + '</span><span>' + msg + '</span>';
    stack.appendChild(el);
    requestAnimationFrame(function () { el.classList.add("show"); });
    setTimeout(function () {
      el.classList.remove("show");
      setTimeout(function () { el.remove(); }, 300);
    }, 2600);
  };
})();
