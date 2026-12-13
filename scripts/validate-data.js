/* Node validation for the Ølverden dataset.
   Loads the browser data files in a minimal window shim and checks integrity.
   Run: node scripts/validate-data.js   (exit 0 = pass) */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const webJs = path.join(__dirname, "..", "web", "js");
const files = [
  "data.js",
  "data-styles-1.js",
  "data-styles-2.js",
  "data-styles-3.js",
  "data-styles-4.js",
  "data-meta.js"
];

const sandbox = { window: {}, console };
vm.createContext(sandbox);
for (const f of files) {
  const code = fs.readFileSync(path.join(webJs, f), "utf8");
  vm.runInContext(code, sandbox, { filename: f });
}

const D = sandbox.window.OLVERDEN_DATA;
const srmToColor = sandbox.window.srmToColor;
let errors = [];
let warns = [];

function err(m) { errors.push(m); }
function warn(m) { warns.push(m); }

// --- Basic presence ---
if (!D) { console.error("FATAL: OLVERDEN_DATA not defined"); process.exit(1); }
if (typeof srmToColor !== "function") err("srmToColor not defined");

const styles = D.styles;
console.log(`Styles: ${styles.length}`);
if (styles.length < 100) err(`Expected >=100 styles, got ${styles.length}`);

// --- Per-style schema checks ---
const ids = new Set();
const familyKeys = new Set(D.families.map(f => f.key));
const groupsByFamily = {};
D.families.forEach(f => { groupsByFamily[f.key] = new Set(f.groups); });
const HEX = /^#[0-9a-fA-F]{6}$/;

for (const s of styles) {
  const tag = s.id || s.name || "(unknown)";
  if (!s.id) err(`${tag}: missing id`);
  if (ids.has(s.id)) err(`Duplicate id: ${s.id}`);
  ids.add(s.id);

  ["name", "family", "branch", "origin", "abv", "ibu", "srm", "flavor",
   "glass", "description", "history", "pairings", "related", "untappd", "tags"
  ].forEach(k => { if (s[k] === undefined) err(`${tag}: missing field '${k}'`); });

  if (!familyKeys.has(s.family)) err(`${tag}: unknown family '${s.family}'`);

  if (!Array.isArray(s.branch) || s.branch.length !== 2) {
    err(`${tag}: branch must be [family, group]`);
  } else {
    const grp = s.branch[1];
    if (groupsByFamily[s.family] && !groupsByFamily[s.family].has(grp)) {
      err(`${tag}: group '${grp}' not in family '${s.family}' groups`);
    }
  }

  // ranges
  [["abv", 0, 20], ["ibu", 0, 130], ["srm", 0, 55]].forEach(([k, lo, hi]) => {
    const r = s[k];
    if (!Array.isArray(r) || r.length !== 2) { err(`${tag}: ${k} must be [min,max]`); return; }
    if (r[0] > r[1]) err(`${tag}: ${k} min>max (${r})`);
    if (r[0] < lo || r[1] > hi) warn(`${tag}: ${k} out of expected [${lo},${hi}] (${r})`);
  });

  // flavor axes
  ["malt", "hop", "bitter", "sweet", "acid", "funk"].forEach(ax => {
    const v = s.flavor && s.flavor[ax];
    if (typeof v !== "number" || v < 0 || v > 5) err(`${tag}: flavor.${ax} must be 0-5 (${v})`);
  });

  // origin
  const o = s.origin || {};
  if (typeof o.lat !== "number" || o.lat < -90 || o.lat > 90) err(`${tag}: bad lat ${o.lat}`);
  if (typeof o.lng !== "number" || o.lng < -180 || o.lng > 180) err(`${tag}: bad lng ${o.lng}`);
  if (typeof o.year !== "number") err(`${tag}: bad year ${o.year}`);
  if (!o.country) err(`${tag}: missing origin.country`);

  // untappd examples
  const ex = (s.untappd && s.untappd.examples) || [];
  if (ex.length < 1) err(`${tag}: needs >=1 untappd example`);
  ex.forEach(e => {
    if (!e.name || !e.url) err(`${tag}: untappd example missing name/url`);
    if (typeof e.rating !== "number" || e.rating < 0 || e.rating > 5) err(`${tag}: rating out of range for ${e.name}`);
    if (!/^https:\/\/untappd\.com\//.test(e.url || "")) err(`${tag}: untappd url not https untappd.com: ${e.url}`);
  });

  // description length sanity
  if ((s.description || "").length < 30) warn(`${tag}: very short description`);
  if ((s.history || "").length < 60) warn(`${tag}: very short history`);
  if (!Array.isArray(s.pairings) || s.pairings.length < 2) warn(`${tag}: <2 pairings`);
}

// --- related references resolve ---
for (const s of styles) {
  (s.related || []).forEach(r => {
    if (!ids.has(r)) err(`${s.id}: related '${r}' not found`);
  });
}

// --- srmToColor sanity ---
if (typeof srmToColor === "function") {
  [2, 5, 10, 20, 40].forEach(v => {
    const c = srmToColor(v);
    if (!HEX.test(c)) err(`srmToColor(${v}) not hex: ${c}`);
  });
  // pale should be lighter than dark
  const pale = parseInt(srmToColor(2).slice(1), 16);
  const dark = parseInt(srmToColor(40).slice(1), 16);
  if (pale <= dark) err("srmToColor: pale not lighter than dark");
}

// --- meta ---
console.log(`Families: ${D.families.length}, Regions: ${D.regions.length}, Timeline: ${D.timeline.length}, Tours: ${D.tours.length}, Articles: ${D.articles.length}`);
if (D.regions.length < 8) warn("fewer than 8 regions");
if (D.timeline.length < 20) warn("fewer than 20 timeline events");
if (D.tours.length < 4) err("need >=4 tours");
if (D.articles.length < 5) warn("fewer than 5 articles");

// tour steps must reference real styles
D.tours.forEach(t => {
  if (!t.steps || t.steps.length < 3) err(`tour ${t.id}: needs >=3 steps`);
  (t.steps || []).forEach((st, i) => {
    if (!ids.has(st.style)) err(`tour ${t.id} step ${i}: style '${st.style}' not found`);
    if (!st.text || !st.title) err(`tour ${t.id} step ${i}: missing title/text`);
  });
});

// region countries should have >=1 style
const styleCountries = new Set(styles.map(s => s.origin.country));
D.regions.forEach(r => {
  if (!styleCountries.has(r.country)) warn(`region ${r.country}: no styles from this country`);
});

// --- report ---
console.log("");
if (warns.length) {
  console.log(`⚠️  ${warns.length} warnings:`);
  warns.forEach(w => console.log("   - " + w));
  console.log("");
}
if (errors.length) {
  console.error(`❌ ${errors.length} ERRORS:`);
  errors.forEach(e => console.error("   - " + e));
  process.exit(1);
}
console.log(`✅ Dataset valid: ${styles.length} styles, all checks passed.`);

// family distribution
const byFam = {};
styles.forEach(s => { byFam[s.family] = (byFam[s.family] || 0) + 1; });
console.log("Distribution: " + Object.entries(byFam).map(([k, v]) => `${k}:${v}`).join("  "));
