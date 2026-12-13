// The brewing stage shows one scene at a time. Coordinates share a 480 × 400 plate.
(function () {
  "use strict";
  const repeat = (count, draw) => Array.from({length: count}, (_, i) => draw(i)).join("");
  const gradient = (id, stops) => `<linearGradient id="brew-${id}">${stops.map((colour, i) =>
    `<stop offset="${i / (stops.length - 1)}" stop-color="${colour}"/>`).join("")}</linearGradient>`;
  const defs = `<defs>
    ${gradient("copper", ["#5e2715","#dd7c38","#ffd28b","#ba5522","#7c3017","#3f190d","#ac5320"])}
    ${gradient("brass", ["#b46c26","#ffdc90","#9e5724","#e3983f","#603518"])}
    ${gradient("wood", ["#452611","#ad6733","#76411b","#48230f","#311c0f"])}
    ${gradient("bottle", ["#251406","#874318","#422006","#180d06","#0d0804","#553317"])}
    ${gradient("leaf", ["#334229","#9caa4a","#bccc64","#6d873c","#354425"])}
    <g id="brew-grain">
      <path d="M0 -21 Q22 -2 0 21 Q-22 2 0 -21Z" fill="currentColor" stroke="#43230f" stroke-width="1.5"/>
      <path d="M0 -18 Q-5 0 0 18" fill="none" stroke="#4a210f" stroke-width="2"/>
      <path d="M2 -14 Q11 0 3 12" fill="none" stroke="#fff4b1" stroke-opacity=".48" stroke-width="2"/>
    </g>
    <g id="brew-hop" stroke="#253318" stroke-width="1.3">
      <path d="M0 -36Q-5 -54 8 -64" fill="none" stroke="#83924a" stroke-width="4"/>
      ${repeat(5, row => `<g transform="translate(0 ${27-row*16}) scale(${[.58,.85,1,.97,.72][row]})">
        <path d="M0 -11Q-29 -14 -29 14Q-9 13 0 -11M0 -11Q29 -14 29 14Q9 13 0 -11" fill="url(#brew-leaf)"/>
        <path d="M0 -17Q-24 0 0 25Q24 0 0 -17Z" fill="url(#brew-leaf)"/>
        <path d="M0 -9V17" stroke="#eced92" opacity=".65"/></g>`)}
    </g>
    <g id="brew-sprig">
      <path d="M0 0Q-3 -55 0 -122" fill="none" stroke="#ab743e" stroke-width="4"/>
      ${repeat(12, i => `<path d="M0 ${-i*9}l${i%2 ? -27 : 27} -34L0 ${-i*9-9}Z" fill="${i%3 ? "#87964c" : "#c2b95c"}"/>`)}
      ${repeat(4, i => `<circle cx="${i%2 ? -7 : 6}" cy="${-35-i*16}" r="7" fill="#435271" stroke="#94a1ba"/>`)}
    </g>
    <g id="brew-cherry">
      <path d="M0 0Q16 -18 13 -40" fill="none" stroke="#a3a944" stroke-width="3"/>
      <circle r="17" fill="#a32423" stroke="#e7754c" stroke-width="2"/>
      <path d="M-11 -3Q-10 -10 -3 -10" fill="none" stroke="#ffb28c" stroke-width="3" stroke-linecap="round"/>
    </g>
  </defs>`;

  const steam = repeat(3, i => `<path class="brew-steam" style="--delay:-${i * 1.4}s"
    d="M${145 + i*47} 191c-43 -41 37 -48 1 -99" stroke="#ffe8be" stroke-width="6" fill="none" stroke-linecap="round"/>`);

  function hopVine(aged) {
    return `<g class="brew-sway" style="${aged ? "filter:sepia(.94)" : ""}">
      <path d="M206 324C182 234 110 169 213 57M167 167Q195 109 265 121M186 96Q124 90 107 136" fill="none" stroke="#788047" stroke-width="6"/>
      <path d="M204 72Q229 27 289 58Q245 97 204 72M155 212Q72 278 62 206Q113 182 155 212" fill="url(#brew-leaf)"/>
      <use href="#brew-hop" transform="translate(120 155) rotate(21) scale(1.05)"/>
      <use href="#brew-hop" transform="translate(258 154) rotate(-17) scale(1.22)"/>
      <use href="#brew-hop" transform="translate(190 223) rotate(-9) scale(1.62)"/>
    </g>`;
  }

  function barley(x, angle, scale) {
    return `<g transform="translate(${x} 330) rotate(${angle}) scale(${scale})">
      <path d="M0 0V-259M0 -42Q-26 -115 -52 -117Q-24 -104 0 -18M0 -24Q8 -98 35 -126Q14 -81 0 0"
        stroke="#cc8536" stroke-width="3" fill="#996523"/>
      ${repeat(7, i => repeat(2, n => `<g transform="translate(${n ? -10 : 10} ${-120-i*18-n*6}) rotate(${n ? -32 : 32})">
        <path d="M0 -10L${n ? 14 : -14} -67" stroke="#e8aa58" stroke-width="1.4"/>
        <use href="#brew-grain" color="${i%2 ? "#f8c162" : "#d68b38"}"/>
      </g>`))}
    </g>`;
  }

  function malt(shade) {
    return `<g class="brew-sway">${barley(165,-16,.88)}${barley(164,6,1)}${barley(186,25,.89)}</g>
      ${repeat(24, i => `<use href="#brew-grain" color="${shade}" transform="translate(${85+(i*43)%214} ${317-Math.sin(i*1.6)*11}) rotate(${i*71}) scale(.9)"/>`)}
      ${repeat(5, i => `<g class="brew-fall" style="--delay:-${i*.93}s">
        <use href="#brew-grain" transform="translate(${87+i*48} ${295-i%2*17}) rotate(${i*23}) scale(.67)" color="${shade}"/>
      </g>`)}`;
  }

  function cask(mode) {
    const chilled = mode === "cold";
    return `<g>
      <path d="M82 142Q62 220 86 320Q180 352 274 320Q298 220 278 142Z" fill="url(#brew-wood)" stroke="#d79248" stroke-width="2"/>
      ${repeat(9, i => `<path d="M${94+i*21} 149q${(i-4)*5} 87 0 174" fill="none" stroke="#2f170c" stroke-width="2"/>`)}
      ${[165,195,278,306].map((y,i) => `<path d="M${i===0||i===3 ? 79 : 74} ${y}Q180 ${y+28} ${i===0||i===3 ? 281 : 286} ${y}" stroke="url(#brew-brass)" stroke-width="10" fill="none"/>`).join("")}
      <ellipse cx="180" cy="142" rx="98" ry="17" fill="#613614" stroke="#d59654" stroke-width="5"/>
      <ellipse cx="180" cy="142" rx="84" ry="11" fill="#311d0f" stroke="#a56d38" stroke-width="2"/>
      <circle cx="180" cy="243" r="22" fill="#3c2413" stroke="#c08442" stroke-width="4"/>
      <circle cx="180" cy="243" r="12" fill="url(#brew-brass)"/>
      ${chilled ? repeat(10,i => `<path class="brew-chill" style="--delay:-${i*.63}s" transform="translate(${69+(i*81)%223} ${57+(i*23)%74})" d="M-8 0H8M-4 -7L4 7M-4 7L4 -7" stroke="#e1f4ff" stroke-width="2"/>`) :
      repeat(6,i => `<circle class="brew-rise" style="--delay:-${i*.7}s" cx="${120+i*24}" cy="132" r="${3+i%3}" stroke="#fbc76f" fill="none"/>`)}
      ${mode === "juniper" ? '<use href="#brew-sprig" transform="translate(153 333) rotate(-48) scale(1.35)"/>' : ""}
    </g>`;
  }

  function lens() {
    // A magnified view of the lager yeast behind the Copenhagen story.
    return `<circle cx="171" cy="188" r="118" fill="url(#brew-brass)" stroke="#ffcd75" stroke-width="2"/>
      <circle cx="171" cy="188" r="106" fill="#32200d" stroke="#351c0a" stroke-width="4"/>
      ${repeat(15,i => {
        const angle = 2.4 * i;
        const r = 21 * Math.sqrt(i);
        const x = 171 + Math.cos(angle) * r;
        const y = 188 + Math.sin(angle) * r;
        return `<g transform="translate(${x} ${y}) rotate(${i * 43})">
          <g class="brew-cell" style="--delay:-${i*.87}s">
            <ellipse rx="12" ry="17" stroke="#ffcc72" stroke-width="2" fill="#a4571d"/>
            <ellipse cx="-3" cy="3" rx="6" ry="8" fill="#ffc971" opacity=".7"/>
            <circle cx="6" cy="-7" r="2" fill="#fff5c3"/>
            ${i%3 ? "" : '<ellipse cx="9" cy="-14" rx="7" ry="8" stroke="#ffe0a2" fill="#cb8031"/>'}
          </g>
        </g>`;
      })}
      <path d="M92 156Q107 107 166 100" fill="none" stroke="#fff5ca" stroke-width="7" opacity=".37" stroke-linecap="round"/>`;
  }

  function bottle() {
    return `<g>
      <path d="M143 52H193L199 137Q200 150 220 164Q234 174 234 197V316Q234 332 168 332T102 316V197Q102 174 116 164Q136 150 137 137Z"
        fill="url(#brew-bottle)" stroke="#c27f35" stroke-width="3"/>
      <rect x="139" y="46" width="58" height="17" rx="5" fill="url(#brew-brass)"/>
      <path d="M151 79L147 137Q148 151 126 169Q116 176 116 198V295" fill="none" stroke="#fff0b0" stroke-width="5" opacity=".6"/>
      ${repeat(14,i => `<circle class="brew-rise" style="--delay:-${i*.37}s" cx="${126+i*37%87}" cy="${194+i*11%114}" r="${1+i%3}" fill="#f3c36a"/>`)}
      <path d="M103 217Q168 224 233 217V282Q168 289 103 282Z" fill="#efd29a"/>
      <use href="#brew-hop" transform="translate(168 252) scale(.5)"/>
    </g>`;
  }

  function kiln(shade, smoked) {
    // Cutaway: a layer of grain rests on the perforated floor above the heat.
    return `<path d="M75 143L112 90H247L285 143V330H75Z" fill="#331b11" stroke="#ba7436" stroke-width="4"/>
      <path d="M157 92V49H203V92" fill="url(#brew-copper)" stroke="#d88f46" stroke-width="3"/>
      <path d="M68 145L111 86H249L292 145Z" fill="url(#brew-copper)" stroke="#efa85b" stroke-width="4"/>
      <path d="M123 92L92 138M232 92L258 138" stroke="#6b351b" stroke-width="4"/>
      <rect x="83" y="158" width="194" height="148" fill="#20150c"/>
      ${repeat(3, i => `<path class="brew-smoke" style="--delay:-${i * 1.6}s"
        d="M${120+i*57} 290q-27 -25 0 -51t0 -56" fill="none" stroke="${smoked ? "#e1cba5" : "#fc962d"}" stroke-width="8" stroke-linecap="round"/>`)}
      ${repeat(36,i=>`<use href="#brew-grain" color="${shade}" transform="translate(${96+i%12*15} ${190+Math.floor(i/12)*10}) rotate(${60+i*37%55}) scale(.46)"/>`)}
      <path d="M84 220H275" stroke="#e49c54" stroke-width="5" stroke-dasharray="9 3"/>
      <rect x="74" y="304" width="212" height="26" fill="url(#brew-brass)"/>
      <g transform="translate(0 -31)">${fire()}</g>
      ${smoked ? '<g transform="translate(87 -43) scale(.5)">'+steam+'</g>' : ""}`;
  }

  function trough() {
    return `<path d="M52 255V331M290 255V331" stroke="#975225" stroke-width="22"/>
      <path d="M26 179H320L299 263H48Z" fill="url(#brew-wood)" stroke="#e7ac5b" stroke-width="4"/>
      <path d="M40 204H312M44 231H307" stroke="#371d0d" stroke-width="4"/>
      <ellipse cx="173" cy="180" rx="147" ry="25" fill="#301c0e" stroke="#e7ac5b" stroke-width="4"/>
      ${repeat(4,i=>`<use href="#brew-sprig" transform="translate(${115+i*42} 179) rotate(${-53+i*35}) scale(.84)"/>`)}
      ${repeat(16,i=>`<use href="#brew-grain" color="#bb7332" transform="translate(${69+i*14} ${180+i%3*3}) rotate(${50+i*55}) scale(.51)"/>`)}
      <path d="M172 266V305" class="brew-stream" stroke="#ffc14a" stroke-dasharray="14 5" stroke-width="6"/>
      <path d="M121 298H223L216 332H128Z" fill="url(#brew-copper)" stroke="#fdd79c" stroke-width="2"/>
      <ellipse cx="172" cy="299" rx="50" ry="6" fill="#f3a43f"/>`;
  }

  function kettle(mode, shade) {
    const item = mode === "fruit" ? "cherry" : mode === "hops" ? "hop" : "grain";
    const low = mode === "coolship";
    const addition = ["fruit","coffee","hops","mash"].includes(mode);
    return `<g>
      ${steam}
      <g transform="${low ? "translate(-26 112) scale(1.15 .47)" : ""}">
        <path d="M66 180H38V239H73M291 180H324V239H284" fill="none" stroke="#d18a45" stroke-width="11" stroke-linejoin="round"/>
        <path d="M60 167H300L287 292Q282 329 180 329Q78 329 73 292Z" fill="url(#brew-copper)" stroke="#fcba68" stroke-width="3"/>
        <path d="M67 198Q180 230 293 198M74 285Q180 317 286 285" fill="none" stroke="#653115" stroke-width="6"/>
        <path d="M67 194Q180 226 293 194M74 281Q180 313 286 281" fill="none" stroke="#f3bf78" stroke-width="3"/>
        ${repeat(10,i=>`<circle cx="${82+i*22}" cy="${222+Math.sin(i*Math.PI/9)*12}" r="3" fill="#ffc77e" stroke="#63250e"/>`)}
        <ellipse cx="180" cy="167" rx="122" ry="22" fill="#5b230f" stroke="#efac62" stroke-width="5"/>
        <ellipse cx="180" cy="170" rx="110" ry="14" fill="${mode==="fruit" ? "#b83236" : "#d67918"}"/>
        ${repeat(10,i=>`<ellipse class="brew-simmer" style="--delay:-${i*.37}s" cx="${100+i*18}" cy="${167+i%3*3}" rx="${4+i%4}" ry="3" fill="#ffda87"/>`)}
      </g>
      ${addition ? repeat(5, i=>`<g class="brew-drop" style="--delay:-${i*.85}s">
        <use href="#brew-${item}" color="${mode==="coffee" ? "#6d3416" : shade}" transform="translate(${111+i*35} 166) rotate(${i*44}) scale(${item==="hop" ? .55 : .8})"/>
      </g>`) : ""}
    </g>`;
  }
  function fire() {
    return repeat(7,i=>`<g transform="translate(${104+25*i} 333)"><path class="brew-flame" style="--delay:-${i*.37}s" d="M0 0Q-23 -7 0 -39Q0 -24 9 -20Q24 -2 0 0" fill="#e85114"/><path d="M0 0Q-11 -3 2 -19Q13 -2 0 0" fill="#ffd653"/></g>`);
  }

  function tap() {
    return `<rect x="59" y="302" width="213" height="27" rx="6" fill="url(#brew-brass)"/>
      <rect x="85" y="103" width="59" height="200" fill="url(#brew-brass)" stroke="#f8cb7d" stroke-width="3"/>
      <circle cx="114" cy="99" r="45" fill="url(#brew-brass)"/>
      <circle cx="114" cy="99" r="36" fill="#2b180e"/>
      <use href="#brew-hop" transform="translate(114 99) scale(.59)"/>
      <path d="M148 114H232V164" fill="none" stroke="#7f4624" stroke-width="32" stroke-linejoin="round"/>
      <path d="M148 110H232V162" fill="none" stroke="#eeb562" stroke-width="18" stroke-linejoin="round"/>
      <path d="M232 104L255 49" stroke="#bc894d" stroke-width="12"/>
      <rect x="244" y="27" width="24" height="47" rx="10" fill="#85401f" stroke="#efa854" stroke-width="3" transform="rotate(22 256 50)"/>
      <path class="brew-stream" d="M232 165V222" stroke="#f2bc65" stroke-width="9" stroke-dasharray="53 6"/>
      <path d="M194 206H270L259 306H205Z" fill="#552610" stroke="#fff3cd" stroke-width="3"/>
      <path d="M194 206H270L267 226Q232 235 197 226Z" fill="#ffe2ae"/>
      ${repeat(14,i => `<circle class="brew-cascade" style="--delay:-${i*.68}s" cx="${208+i*13%48}" cy="232" r="2" fill="#f3d9b8"/>`)}
      ${repeat(9,i => `<circle class="brew-rise" style="--delay:-${i*.57}s" cx="${212+i*5}" cy="299" r="1.7" fill="#ffca7c"/>`)}`;
  }

  window.OLBrewingArt = function (mode, shade, style) {
    let image;
    switch (mode) {
      case "aged": case "hop": image = hopVine(mode === "aged"); break;
      case "malt": image = malt(shade); break;
      case "cold": case "cask": case "juniper": image = cask(mode); break;
      case "lens": image = lens(); break;
      case "bottle": image = bottle(); break;
      case "kiln": image = kiln(shade, style.id === "rauchbier"); break;
      case "filter": image = trough(); break;
      case "tap": image = tap(); break;
      case "sprig": image = '<g class="brew-sway"><use href="#brew-sprig" transform="translate(155 323) rotate(12) scale(2)"/><use href="#brew-sprig" transform="translate(162 325) rotate(-27) scale(1.6)"/></g>'; break;
      default: image = kettle(mode, shade);
    }
    const beer = OLGlass.svg(style, {w: 168, h: 252});
    return `<svg viewBox="0 0 480 400" xmlns="http://www.w3.org/2000/svg">
      ${defs}
      <circle cx="232" cy="195" r="173" stroke="#906130" fill="none" stroke-dasharray="1 7" stroke-width="3"/>
      <circle cx="232" cy="195" r="165" stroke="#71411e" fill="none"/>
      <path d="M29 333H445M80 346H278M301 362H443" stroke="#975f27" stroke-width="2"/>
      ${image}
      <g transform="translate(277 113)">${beer}</g>
    </svg>`;
  };
})();
