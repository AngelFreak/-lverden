/* ==========================================================================
   ØLVERDEN — The Beer Atlas
   data.js — the complete dataset. All specs follow BJCP 2021 style guidelines.
   Untappd ratings are curated static snapshots (no live API).

   Exposes: window.OLVERDEN_DATA = { styles, families, regions, timeline,
                                     tours, articles }
            window.srmToColor(srm) -> hex color on the true beer scale
   ========================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------ */
  /* SRM → color. Approximates the Standard Reference Method beer scale. */
  /* Anchor stops sampled from the widely-used SRM color chart, then      */
  /* interpolated in sRGB. SRM ~1 (pale straw) → ~40+ (opaque black).     */
  /* ------------------------------------------------------------------ */
  var SRM_STOPS = [
    [1,  [0xFF, 0xE6, 0x99]],
    [2,  [0xFF, 0xD8, 0x78]],
    [3,  [0xFF, 0xCA, 0x5A]],
    [4,  [0xFB, 0xB1, 0x17]],
    [6,  [0xF8, 0xA3, 0x03]],
    [8,  [0xEA, 0x8F, 0x00]],
    [10, [0xE0, 0x80, 0x00]],
    [13, [0xC8, 0x69, 0x00]],
    [17, [0xA1, 0x4C, 0x00]],
    [20, [0x8E, 0x3C, 0x00]],
    [24, [0x6B, 0x2D, 0x00]],
    [29, [0x4C, 0x1E, 0x00]],
    [35, [0x27, 0x11, 0x00]],
    [40, [0x14, 0x0A, 0x00]],
    [50, [0x09, 0x06, 0x03]]
  ];

  function lerp(a, b, t) { return a + (b - a) * t; }

  function srmToColor(srm) {
    if (srm == null || isNaN(srm)) srm = 5;
    if (srm <= SRM_STOPS[0][0]) return rgbHex(SRM_STOPS[0][1]);
    var last = SRM_STOPS[SRM_STOPS.length - 1];
    if (srm >= last[0]) return rgbHex(last[1]);
    for (var i = 0; i < SRM_STOPS.length - 1; i++) {
      var lo = SRM_STOPS[i], hi = SRM_STOPS[i + 1];
      if (srm >= lo[0] && srm <= hi[0]) {
        var t = (srm - lo[0]) / (hi[0] - lo[0]);
        return rgbHex([
          Math.round(lerp(lo[1][0], hi[1][0], t)),
          Math.round(lerp(lo[1][1], hi[1][1], t)),
          Math.round(lerp(lo[1][2], hi[1][2], t))
        ]);
      }
    }
    return rgbHex(last[1]);
  }

  function rgbHex(c) {
    return "#" + c.map(function (v) {
      var h = v.toString(16);
      return h.length === 1 ? "0" + h : h;
    }).join("");
  }

  /* Midpoint helper for a [min,max] range. */
  function mid(range) { return (range[0] + range[1]) / 2; }

  /* ------------------------------------------------------------------ */
  /* FAMILIES — the taxonomy tree structure + descriptions.             */
  /* branch[0] must match a family key here; branch[1] is a sub-group.  */
  /* ------------------------------------------------------------------ */
  var families = [
    {
      key: "lager", name: "Lager", color: "#F8A303",
      blurb: "Bottom-fermenting yeast, cold conditioning. Clean, crisp, precise. The world's most-consumed beer family and, industrially, its youngest.",
      groups: ["Pale Lager", "Amber Lager", "Dark Lager", "Bock", "Strong Lager"]
    },
    {
      key: "pale-ale", name: "Pale Ale", color: "#E08000",
      blurb: "Top-fermenting ales built on pale malt and expressive hops, from English bitters to American pale ales. The bridge between tradition and the hop revolution.",
      groups: ["British Bitter", "Pale Ale", "Amber & Brown Ale"]
    },
    {
      key: "ipa", name: "IPA", color: "#D97706",
      blurb: "India Pale Ale — the hop-forward juggernaut of craft beer. From a colonial export legend to hazy, juicy, and everything between.",
      groups: ["IPA"]
    },
    {
      key: "stout-porter", name: "Stout & Porter", color: "#3B1E08",
      blurb: "Dark, roasted, and layered — from London's porters to Ireland's dry stouts to imperial barrel monsters. Coffee, chocolate, and burnt sugar.",
      groups: ["Porter", "Stout", "Strong Stout"]
    },
    {
      key: "wheat", name: "Wheat", color: "#F5C542",
      blurb: "Beers brewed with a large proportion of wheat. Cloudy, refreshing, spritzy — Bavarian banana-clove, Belgian orange-coriander, tart Berlin.",
      groups: ["German Wheat", "Belgian Wheat", "Sour Wheat"]
    },
    {
      key: "belgian", name: "Belgian & French", color: "#C86900",
      blurb: "The great anomaly. Expressive yeast, monastic tradition, and farmhouse creativity. Fruity, spicy, dry, and gloriously idiosyncratic.",
      groups: ["Abbey & Trappist", "Strong Belgian", "Farmhouse"]
    },
    {
      key: "sour-wild", name: "Sour & Wild", color: "#B03A2E",
      blurb: "Fermented or aged with wild yeast and bacteria. Tart, funky, complex, alive. Lambic, gueuze, Flanders red — beer at its most vinous.",
      groups: ["Lambic & Gueuze", "Flanders", "American Wild"]
    },
    {
      key: "strong", name: "Strong & Historical", color: "#7A2E00",
      blurb: "Big beers and living fossils. Barleywines, old ales, smoke beers, and styles that survived from a pre-industrial world.",
      groups: ["Barleywine & Old Ale", "Historical & Smoke"]
    }
  ];

  /* ------------------------------------------------------------------ */
  /* STYLES — the atlas. Authored in family batches below.              */
  /* ------------------------------------------------------------------ */
  var styles = [];

  window.OLVERDEN_DATA = {
    families: families,
    styles: styles,       // populated by data-styles.js batches
    regions: [],          // populated by data-meta.js
    timeline: [],         // populated by data-meta.js
    tours: [],            // populated by data-meta.js
    articles: [],         // populated by data-meta.js
    _mid: mid
  };
  window.srmToColor = srmToColor;
})();
