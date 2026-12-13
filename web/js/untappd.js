// Client-side import. Only confirmed atlas IDs enter the passport.
(function () {
  "use strict";
  const input = document.getElementById("checkins");
  const status = document.getElementById("importStatus");
  const preview = document.getElementById("importPreview");
  const confirm = document.getElementById("importConfirm");
  const normalize = value => value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const aliases = {
    "IPA - American": "american-ipa", "IPA - English": "ipa-english",
    "IPA - New England / Hazy": "hazy-ipa", "IPA - Imperial / Double": "double-ipa",
    "IPA - Session": "session-ipa", "IPA - West Coast": "west-coast-ipa",
    "IPA - Black / Cascadian Dark Ale": "black-ipa", "IPA - Milkshake": "milkshake-ipa",
    "IPA - Rye": "rye-ipa", "IPA - Triple": "triple-ipa", "IPA - Cold": "cold-ipa",
    "Pale Ale - American": "american-pale-ale", "Pale Ale - English": "english-pale-ale",
    "Pale Ale - New England / Hazy": "hazy-pale-ale", "Red Ale - Irish": "irish-red",
    "Pilsner - Czech / Bohemian": "czech-pilsner", "Pilsner - German": "german-pils",
    "Pilsner - Italian": "italian-pilsner", "Lager - Helles": "munich-helles",
    "Lager - Vienna": "vienna-lager", "Lager - American": "american-lager",
    "Lager - Japanese Rice": "japanese-rice-lager", "Bock - Doppelbock": "doppelbock",
    "Wheat Beer - Hefeweizen": "hefeweizen", "Wheat Beer - Witbier / Blanche": "witbier",
    "Wheat Beer - Dunkelweizen": "dunkelweizen", "Farmhouse Ale - Saison": "saison",
    "Stout - Irish Dry": "irish-stout", "Stout - Oatmeal": "oatmeal-stout",
    "Stout - Imperial / Double": "imperial-stout", "Stout - Milk / Sweet": "sweet-stout",
    "Stout - American": "american-stout", "Stout - Coffee": "coffee-stout",
    "Porter - Baltic": "baltic-porter", "Porter - English": "english-porter",
    "Porter - American": "american-porter", "Sour - Berliner Weisse": "berliner-weisse",
    "Sour - Traditional Gose": "gose", "Lambic - Gueuze": "gueuze",
    "Lambic - Fruit": "fruit-lambic", "Belgian Quadrupel": "quadrupel"
  };
  const lookup = new Map();
  for (const style of OL.data.styles) {
    lookup.set(normalize(style.name), style.id);
    lookup.set(normalize(style.id), style.id);
  }
  for (const [name, id] of Object.entries(aliases)) lookup.set(normalize(name), id);

  function reset() {
    preview.replaceChildren();
    status.textContent = "";
    confirm.hidden = true;
  }
  input.addEventListener("change", async function () {
    reset();
    const file = input.files[0];
    if (!file) return;
    try {
      const csv = await file.text();
      if (file !== input.files[0]) return;
      // parseRows handles escaped quotes and embedded newlines under the strict CSP.
      const rows = d3.csvParseRows(csv);
      const column = rows.shift().findIndex(h => ["beer type", "beer style", "style"].includes(normalize(h)));
      if (column < 0) throw new Error("Missing style column");
      const matched = new Set();
      let missing = 0;
      for (const row of rows) {
        const id = lookup.get(normalize(row[column] || ""));
        if (id) matched.add(id);
        else missing++;
      }
      const ids = [...matched].filter(id => !OL.inJourney(id));
      status.textContent = [OLText("New styles") + ": " + ids.length,
        OLText("Already collected") + ": " + (matched.size - ids.length),
        OLText("Unmatched check-ins") + ": " + missing].join(" · ");
      for (const id of ids) {
        const label = document.createElement("label");
        const box = document.createElement("input");
        box.type = "checkbox";
        box.checked = true;
        box.value = id;
        label.append(box, " " + OL.byId[id].name);
        preview.append(label);
      }
      confirm.hidden = !ids.length;
      confirm.disabled = false;
    } catch {
      reset();
      status.textContent = OLText("Choose a check-in CSV with a beer_type or style column.");
    }
  });
  preview.addEventListener("change", () => { confirm.disabled = !preview.querySelector(":checked"); });
  confirm.addEventListener("click", () => {
    let count = 0;
    for (const box of preview.querySelectorAll(":checked")) {
      if (OL.addToJourney(box.value)) count++;
    }
    reset();
    input.value = "";
    status.textContent = OLText("Styles added") + ": " + count;
  });
})();
