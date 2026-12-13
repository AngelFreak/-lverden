// Each bowl is drawn in a 100 × 150 viewBox. The same contour clips the beer,
// foam and reflections so even the narrow waist of a wheat glass stays filled.
(function () {
  "use strict";
  // rim y, rim half-width, bowl bottom, left contour from rim to centre of base.
  // Mirroring the contour keeps the stem and the bowl on the same axis.
  const shapes = {
    pilsner: [15, 29, 128, "C22 54 37 96 37 115 Q37 128 50 128"],
    willi:   [24, 33, 141, "C14 52 19 77 25 133 Q26 141 50 141"],
    weizen:  [14, 28, 141, "C6 52 40 89 30 134 Q28 141 50 141"],
    pint:    [24, 34, 141, "C12 58 22 107 25 135 Q26 141 50 141"],
    nonic:   [27, 35, 141, "L17 48 C17 53 7 62 19 72 L25 135 Q26 141 50 141"],
    shaker:  [30, 35, 141, "L26 135 Q27 141 50 141"],
    chalice: [37, 43, 98,  "C6 77 14 92 50 98"],
    tulip:   [24, 32, 107, "C29 51 9 54 10 76 Q11 104 50 107"],
    snifter: [47, 32, 115, "C9 68 3 81 9 94 Q16 115 50 115"],
    teku:    [19, 26, 96,  "C32 34 15 64 10 76 Q12 85 50 96"],
    stange:  [16, 20, 141, "V136 Q30 141 50 141"],
    flute:   [11, 19, 110, "C31 79 32 102 50 110"],
    thistle: [22, 31, 116, "C27 42 17 51 16 70 Q13 90 34 96 L37 108 Q38 116 50 116"],
    tumbler: [43, 37, 141, "L19 130 Q20 141 50 141"],
    ipa:     [14, 30, 141, "C8 56 13 77 30 89 Q24 95 30 100 Q24 106 30 111 Q24 117 30 122 Q24 128 30 134 Q31 141 50 141"]
  };
  let serial = 0;
  function glassSVG(style, opts = {}) {
    const key = opts.glass || style.glass;
    const [rim, half, base, curve] = shapes[key] || shapes.pint;
    const srm = opts.srm ?? (style.srm[0] + style.srm[1]) / 2;
    const id = "pour" + serial++;
    const color = window.srmToColor(srm);
    const foam = srm > 24 ? "#ecd1a3" : srm > 11 ? "#ffe8bd" : "#fff8de";
    const crown = Math.min(rim - 3, key === "weizen" ? 14 : srm > 24 ? 6 : 11);
    const level = rim + (key === "weizen" ? 24 : srm > 24 ? 13 : 17);
    const start = "M" + (50 - half) + " " + rim;
    const side = start + curve;
    // All coordinates in the contours above are absolute x,y pairs (except V).
    const mirror = key === "stange" ? "V136 Q70 141 50 141" :
      curve.replace(/(\d+) (\d+)/g, (_, x, y) => (100 - x) + " " + y);
    const outline = side + "V" + rim + "Z M" + (50 + half) + " " + rim + mirror + "V" + rim + "Z";
    const foot = base < 140;
    const detailed = opts.animated || (opts.h || 92) > 70;
    const bubbles = Array.from({length: detailed ? 18 : 4}, (_, i) => {
      const x = 50 + ((i * 13 + 5) % 31 - 15) * half / 22;
      const y = level + 5 + ((i * 7) % 19) / 19 * (base - level - 13);
      return `<circle cx="${x}" cy="${y}" r="${.55 + i % 4 * .22}"/>`;
    }).join("");
    const froth = detailed ? Array.from({length: 28}, (_, i) => {
      const x = 50 + half * .8 * ((i * 11 % 29) / 14 - 1);
      const y = rim + 3 + (i * 7 % 13) / 13 * (level - rim - 4);
      return `<circle cx="${x}" cy="${y}" r="${.3 + i%4*.21}"/>`;
    }).join("") : "";
    const rimPath = `M${50-half} ${rim}Q50 ${rim+5} ${50+half} ${rim}`;
    return `<svg class="beer-glass${detailed ? " lively" : ""}" viewBox="0 0 100 150" width="${opts.w || 62}" height="${opts.h || 92}" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <path id="${id}L" d="${side}"/>
        <clipPath id="${id}bowl"><path d="${outline}"/></clipPath>
        <linearGradient id="${id}beer" x2="0" y2="1">
          <stop stop-color="${window.srmToColor(srm * 1.35 + 2)}"/><stop offset=".52" stop-color="${color}"/>
          <stop offset="1" stop-color="${window.srmToColor(srm * .66)}"/>
        </linearGradient>
        <linearGradient id="${id}light">
          <stop stop-color="#310f00" stop-opacity=".85"/><stop offset=".14" stop-color="#ffcf86" stop-opacity=".3"/>
          <stop offset=".26" stop-color="#fff5bf" stop-opacity=".08"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/>
          <stop offset=".83" stop-color="#190900" stop-opacity=".46"/><stop offset="1" stop-color="#ffe4a8" stop-opacity=".45"/>
        </linearGradient>
        <linearGradient id="${id}crystal">
          <stop stop-color="#fff1d2"/><stop offset=".16" stop-color="#967650"/><stop offset=".38" stop-color="#fff7df"/>
          <stop offset=".55" stop-color="#694825"/><stop offset=".79" stop-color="#f8c785"/><stop offset="1" stop-color="#fff"/>
        </linearGradient>
      </defs>
      <ellipse cx="50" cy="144" rx="33" ry="3" fill="#000" opacity=".55"/>
      ${foot ? `<path d="M41 ${base-2} Q48 ${base+4} 46 128 C45 138 23 135 20 141 Q50 148 80 141 C77 135 55 138 54 128 Q52 ${base+4} 59 ${base-2}Z"
        fill="url(#${id}crystal)" stroke="#ffedc9" stroke-width="1.5"/>
        <path d="M26 141 Q50 144 74 141" stroke="#67472d" fill="none"/>` : ""}
      <g clip-path="url(#${id}bowl)">
        <rect x="4" y="${rim}" width="92" height="${base-rim}" fill="url(#${id}beer)"/>
        <rect x="5" y="${rim}" width="90" height="${base-rim}" fill="url(#${id}light)"/>
        <g fill="#fff5c3" opacity="${srm > 25 ? .22 : .64}" class="carbonation">${bubbles}</g>
        <path d="M0 ${base-12} Q50 ${base+1} 100 ${base-12}V145H0Z" fill="url(#${id}crystal)" opacity=".84"/>
        <path d="M0 ${rim-1}H100V${level}Q50 ${level+9} 0 ${level}Z" fill="#c69354"/>
        <path d="M0 ${rim-1}H100V${level-2}C82 ${level+4} 68 ${level-2} 50 ${level+1}S21 ${level+2} 0 ${level-2}Z" fill="${foam}"/>
        <g fill="#ad7236" opacity=".22">${froth}</g>
        <use href="#${id}L" transform="translate(7 -4)" stroke="white" opacity=".39" stroke-width="3.6" fill="none"/>
        <use href="#${id}L" transform="translate(94 -3) scale(-1 1)" stroke="#fff4cc" opacity=".65" stroke-width="2" fill="none"/>
      </g>
      <g fill="none" stroke="url(#${id}crystal)" stroke-width="2" stroke-linecap="round">
        <use href="#${id}L"/><use href="#${id}L" transform="translate(100 0) scale(-1 1)"/>
      </g>
      <g transform="translate(50 ${rim}) scale(${half/40} ${crown/12})">
        <path d="M-40 1Q-41 -7 -28 -6Q-23 -13 -14 -9Q-6 -15 5 -10Q16 -13 21 -7Q39 -10 40 1Q0 6 -40 1" fill="${foam}"/>
        <path d="M-31 -2Q-22 -8 -15 -5Q-6 -12 7 -6" stroke="white" stroke-width="2.5" opacity=".7" fill="none"/>
      </g>
      <path d="${rimPath}" stroke="#a57645" stroke-width="1.6" opacity=".55" fill="none"/>
      <path d="${rimPath}" transform="translate(0 1.5)" stroke="white" fill="none" opacity=".85"/>
    </svg>`;
  }
  window.OLGlass = {svg: glassSVG, shapes};
})();
