/* ØLVERDEN — journey.js
   The passport: ruby stamps, persistence handled in app.js, share export. */
(function () {
  "use strict";
  var OL = window.OL, D = OL.data;

  var container = document.getElementById("journeyContainer");
  var progress = document.getElementById("journeyProgress");

  // Deterministic rotation jitter per id (so stamps look hand-placed but stable)
  function jitter(id) {
    var h = 0;
    for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0;
    return ((h % 14) - 7); // -7..+7 degrees
  }

  function render() {
    var ids = OL.state.journey;
    progress.innerHTML = '<b>' + ids.length + '</b>' + OLText(" of ") + D.styles.length + OLText(" styles collected");
    // Nothing to copy or clear in an empty passport.
    document.getElementById("journeyShare").disabled = !ids.length;
    document.getElementById("journeyClear").disabled = !ids.length;

    if (!ids.length) {
      container.innerHTML =
        '<div class="journey-empty">' +
        '<p style="font-family:var(--font-display);font-size:1.3rem;color:var(--ink-muted)">' + OLText("Your passport is empty") + '</p>' +
        '<p style="margin-top:0.5rem;font-size:0.9rem">' + OLText("Choose a style and add it to your passport to see it on the map.") + '</p>' +
        '<button class="btn btn-ghost btn-sm" style="margin-top:1rem" data-goto-explorer>' + OLText("Start exploring") + '</button>' +
        '</div>';
      return;
    }

    var stamps = ids.map(function (id) {
      var s = OL.byId[id];
      var srm = OL.mid(s.srm);
      var rot = jitter(id);
      var short = s.name.length > 20 ? s.name.slice(0, 19) + "…" : s.name;
      return '<div class="stamp" data-id="' + id + '" style="transform:rotate(' + rot + 'deg)" role="button" tabindex="0" aria-label="' + s.name + OLText(" — view") + '">' +
        '<span class="st-remove" data-rm="' + id + '" role="button" aria-label="' + OLText("Remove ") + s.name + '">✕</span>' +
        '<span class="st-srm" style="background:' + OL.srm(srm) + '"></span>' +
        '<span class="st-name">' + short + '</span>' +
        '<span class="st-region">' + s.origin.flag + ' ' + s.origin.country + '</span>' +
      '</div>';
    }).join("");

    container.innerHTML = '<div class="journey-scroll">' + stamps + '</div>';
  }

  container.addEventListener("click", function (e) {
    if (e.target.closest("[data-goto-explorer]")) {
      document.getElementById("explorer").scrollIntoView({ behavior: "smooth" });
      return;
    }
    var rm = e.target.closest("[data-rm]");
    if (rm) {
      e.stopPropagation();
      var s = OL.byId[rm.dataset.rm];
      OL.removeFromJourney(rm.dataset.rm);
      window.toast(OLText("Removed ") + (s ? s.name : "style"), "✕");
      return;
    }
    var stamp = e.target.closest(".stamp");
    if (stamp) { OL.selectStyle(stamp.dataset.id, "journey"); }
  });
  container.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      var stamp = e.target.closest(".stamp");
      if (stamp) OL.selectStyle(stamp.dataset.id, "journey");
    }
  });

  // Clear all (with confirm)
  document.getElementById("journeyClear").addEventListener("click", function () {
    if (!OL.state.journey.length) { window.toast(OLText("Passport is already empty"), "🍺"); return; }
    if (confirm(OLText("Clear your entire beer journey? This can't be undone."))) {
      OL.clearJourney();
      window.toast(OLText("Journey cleared"), "🧹");
    }
  });

  // Share as text
  document.getElementById("journeyShare").addEventListener("click", function () {
    var ids = OL.state.journey;
    if (!ids.length) { window.toast(OLText("Add some styles first"), "🍺"); return; }
    var text = OLText("My Ølverden beer journey (") + ids.length + OLText(" styles") + "):\n" +
      ids.map(function (id, i) {
        var s = OL.byId[id];
        return (i + 1) + ". " + s.name + " — " + s.origin.flag + " " + s.origin.country + " (" + OL.fmtRange(s.abv, "% ABV", 1) + ")";
      }).join("\n") + "\n\n" + OLText("Explored at Ølverden — The Beer Atlas 🍺");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { window.toast(OLText("Journey copied to clipboard"), "📋"); },
        function () { fallbackCopy(text); });
    } else fallbackCopy(text);
  });
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); window.toast(OLText("Journey copied"), "📋"); }
    catch (e) { window.toast(OLText("Copy failed — select manually"), "⚠️"); }
    ta.remove();
  }

  OL.on("journey", render);

  window.OLJourney = { init: render };
})();
