/* ØLVERDEN — glass.js
   Layered SVG beer-glass illustrations. Liquid colour derives from SRM;
   foam cap on top. One function returns an <svg> string for a given style. */
(function () {
  "use strict";

  // Glass silhouettes: [viewBox, outerPath, liquidRect{x,y,w,h,r}, foamEllipse{cx,cy,rx,ry}]
  // Kept simple + readable; all share a 62x92 canvas.
  var SHAPES = {
    pilsner:  { body: "M20 14 L42 14 L38 92 L24 92 Z", lx: 22, ly: 30, lw: 18, lh: 60, foam: [31, 16, 12, 5] },
    willi:    { body: "M18 16 Q18 10 31 10 Q44 10 44 16 L40 92 L22 92 Z", lx: 21, ly: 30, lw: 20, lh: 60, foam: [31, 13, 14, 5] },
    weizen:   { body: "M22 12 L40 12 L44 50 L38 92 L24 92 L18 50 Z", lx: 21, ly: 28, lw: 20, lh: 62, foam: [31, 12, 13, 6] },
    pint:     { body: "M20 12 L42 12 L40 92 L22 92 Z", lx: 22, ly: 28, lw: 18, lh: 62, foam: [31, 12, 13, 5] },
    nonic:    { body: "M20 12 L42 12 L42 44 Q46 46 42 50 L40 92 L22 92 L20 50 Q16 46 20 44 Z", lx: 22, ly: 28, lw: 18, lh: 62, foam: [31, 12, 13, 5] },
    shaker:   { body: "M20 14 L42 14 L38 84 L24 84 Z", lx: 22, ly: 30, lw: 18, lh: 52, foam: [31, 15, 12, 4] },
    chalice:  { body: "M16 16 Q16 34 31 40 Q46 34 46 16 Z M31 40 L31 90 M22 92 L40 92", lx: 20, ly: 20, lw: 22, lh: 20, foam: [31, 16, 15, 4], goblet: true },
    tulip:    { body: "M20 14 Q16 26 24 32 Q16 40 22 60 L40 60 Q46 40 38 32 Q46 26 42 14 Z", lx: 22, ly: 30, lw: 18, lh: 30, foam: [31, 15, 13, 5] },
    snifter:  { body: "M15 18 Q15 2 31 2 Q47 2 47 18 Q49 38 39 52 L39 92 L23 92 L23 52 Q13 38 15 18 Z", lx: 17, ly: 20, lw: 28, lh: 70, foam: [31, 10, 14, 4] },
    teku:     { body: "M20 12 L42 12 Q44 30 34 40 L34 78 L28 78 L28 40 Q18 30 20 12 Z", lx: 22, ly: 22, lw: 18, lh: 18, foam: [31, 13, 13, 4] },
    stange:   { body: "M24 12 L38 12 L36 84 L26 84 Z", lx: 25, ly: 26, lw: 12, lh: 56, foam: [31, 13, 8, 3] },
    flute:    { body: "M25 12 L37 12 L34 78 L28 78 Z", lx: 26, ly: 26, lw: 10, lh: 52, foam: [31, 13, 7, 3] },
    thistle:  { body: "M22 26 Q18 12 31 12 Q44 12 40 26 Q46 34 38 44 L36 80 L26 80 L24 44 Q16 34 22 26 Z", lx: 23, ly: 30, lw: 16, lh: 30, foam: [31, 14, 13, 5] },
    tumbler:  { body: "M20 20 L42 20 L40 92 L22 92 Z", lx: 22, ly: 28, lw: 18, lh: 62, foam: [31, 17, 12, 5] },
    ipa:      { body: "M18 14 Q18 30 24 34 L22 60 Q22 68 20 74 L20 92 L42 92 L42 74 Q40 68 40 60 L38 34 Q44 30 44 14 Z", lx: 21, ly: 26, lw: 20, lh: 64, foam: [31, 14, 14, 5] }
  };

  var uid = 0;

  /* Build an SVG string. opts: { srm, glass, w, h } */
  function glassSVG(style, opts) {
    opts = opts || {};
    var srm = opts.srm != null ? opts.srm : ((style.srm[0] + style.srm[1]) / 2);
    var shapeKey = (style.glass && SHAPES[style.glass]) ? style.glass : "pint";
    var s = SHAPES[shapeKey];
    var liquid = window.srmToColor(srm);
    var liquidDark = window.srmToColor(Math.min(srm + 8, 50));
    var id = "g" + (uid++);
    var w = opts.w || 62, h = opts.h || 92;

    var foamCap = "";
    if (!s.goblet) {
      foamCap =
        '<ellipse cx="' + s.foam[0] + '" cy="' + s.foam[1] + '" rx="' + s.foam[2] + '" ry="' + s.foam[3] + '" fill="#F5F0E6"/>' +
        '<circle cx="' + (s.foam[0] - s.foam[2] * 0.5) + '" cy="' + (s.foam[1] - 1) + '" r="' + (s.foam[3] * 0.8) + '" fill="#fffdf5"/>' +
        '<circle cx="' + (s.foam[0] + s.foam[2] * 0.4) + '" cy="' + (s.foam[1] - 2) + '" r="' + (s.foam[3] * 0.9) + '" fill="#fffdf5"/>';
    }

    return (
      '<svg viewBox="0 0 62 92" width="' + w + '" height="' + h + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs>' +
          '<linearGradient id="' + id + 'liq" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0" stop-color="' + liquid + '"/>' +
            '<stop offset="1" stop-color="' + liquidDark + '"/>' +
          '</linearGradient>' +
          '<clipPath id="' + id + 'clip"><path d="' + s.body + '"/></clipPath>' +
        '</defs>' +
        // glass outline
        '<path d="' + s.body + '" fill="oklch(0.22 0.014 75 / 0.35)" stroke="#5a4d38" stroke-width="1.6" stroke-linejoin="round"/>' +
        // liquid, clipped to glass
        '<g clip-path="url(#' + id + 'clip)">' +
          '<rect x="' + s.lx + '" y="' + s.ly + '" width="' + s.lw + '" height="' + s.lh + '" fill="url(#' + id + 'liq)"/>' +
          '<rect x="' + s.lx + '" y="' + s.ly + '" width="' + (s.lw * 0.28) + '" height="' + s.lh + '" fill="#ffffff" opacity="0.12"/>' +
        '</g>' +
        foamCap +
      '</svg>'
    );
  }

  window.OLGlass = { svg: glassSVG, shapes: SHAPES };
})();
