/* ØLVERDEN — tours.js
   Walkthrough engine (drives map/tree/detail), Beerpedia article modals,
   timeline + region rendering, first-visit onboarding coach marks. */
(function () {
  "use strict";
  var OL = window.OL, D = OL.data;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Focus management for dialogs (open→focus in, trap Tab, close→return) ---- */
  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  var lastFocused = null;      // element to restore focus to on close
  var trapEl = null;           // container currently trapping focus

  function focusables(container) {
    return Array.prototype.slice.call(container.querySelectorAll(FOCUSABLE))
      .filter(function (el) { return el.offsetParent !== null || el === document.activeElement; });
  }
  function openDialog(container) {
    lastFocused = document.activeElement;
    trapEl = container;
    // move focus to the first focusable inside (or the container itself)
    var f = focusables(container);
    (f[0] || container).focus();
  }
  function closeDialog() {
    trapEl = null;
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
    lastFocused = null;
  }
  // Global Tab trap: keep focus inside the active dialog.
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Tab" || !trapEl) return;
    var f = focusables(trapEl);
    if (!f.length) { e.preventDefault(); return; }
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    else if (!trapEl.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
  }, true);

  /* ===================== RENDER STATIC CONTENT ===================== */
  // Tours: each is a tasting flight. Its stops are drawn as their real
  // glasses and SRM colours, so the list itself shows where a tour goes.
  var tourGrid = document.getElementById("tourGrid");
  tourGrid.className = "flight-list";
  tourGrid.innerHTML = D.tours.map(function (t) {
    var glasses = t.steps.map(function (st) {
      var s = OL.byId[st.style];
      return s ? window.OLGlass.svg(s, { w: 20, h: 30 }) : "";
    }).join("");
    var names = t.steps.map(function (st) { return OL.byId[st.style] ? OL.byId[st.style].name : ""; })
      .filter(Boolean).join(", ");
    return '<button type="button" class="flight" data-tour-open="' + t.id + '">' +
      '<span class="flight-paddle" aria-hidden="true">' + glasses + '</span>' +
      '<span class="flight-text">' +
        '<span class="flight-title">' + t.title + '</span>' +
        '<span class="flight-blurb">' + t.blurb + '</span>' +
        '<span class="sr-only">Stops: ' + names + '.</span>' +
      '</span>' +
      '<span class="flight-meta">' + t.steps.length + ' stops <span aria-hidden="true">→</span></span>' +
    '</button>';
  }).join("");

  // Articles: one lead story, the rest as an index.
  var articleGrid = document.getElementById("articleGrid");
  articleGrid.className = "story-list";
  articleGrid.innerHTML = D.articles.map(function (a, i) {
    return '<button type="button" class="story' + (i === 0 ? ' story-lead' : '') + '" data-article="' + a.id + '">' +
      '<span class="story-title">' + a.title + '</span>' +
      '<span class="story-dek">' + a.dek + '</span>' +
      '<span class="story-more">Read the story <span aria-hidden="true">→</span></span>' +
    '</button>';
  }).join("");

  // Timeline
  var timelineScroll = document.getElementById("timelineScroll");
  timelineScroll.innerHTML = D.timeline.map(function (e) {
    var yr = e.year < 0 ? Math.abs(e.year).toLocaleString() + " BCE" : e.year;
    return '<div class="timeline-event">' +
      '<div class="te-year">' + yr + '</div>' +
      '<div class="te-label">' + e.label + '</div>' +
      '<div class="te-text">' + e.text + '</div>' +
    '</div>';
  }).join("");

  // Regions
  var regionGrid = document.getElementById("regionGrid");
  regionGrid.innerHTML = D.regions.map(function (r) {
    var count = OL.stylesInCountry(r.country).length;
    return '<div class="region-card">' +
      '<h4><span class="rc-flag">' + r.flag + '</span>' + r.title + '</h4>' +
      '<p>' + r.blurb + '</p>' +
      '<div style="margin-top:0.7rem;font-family:var(--font-mono);font-size:0.72rem;color:var(--amber)">' + count + ' styles in the atlas</div>' +
    '</div>';
  }).join("");

  /* ===================== ARTICLE MODALS ===================== */
  var backdrop = document.getElementById("backdrop");
  var modal = document.getElementById("articleModal");

  function openArticle(id) {
    var a = D.articles.find(function (x) { return x.id === id; });
    if (!a) return;
    modal.innerHTML =
      '<button class="modal-close" aria-label="Close">✕</button>' +
      '<div class="modal-head">' +
      '<h2 id="articleModalTitle">' + a.title + '</h2>' +
      '<p class="m-dek">' + a.dek + '</p></div>' +
      '<div class="modal-body">' + a.body.map(function (p) { return '<p>' + p + '</p>'; }).join("") + '</div>';
    modal.setAttribute("tabindex", "-1");
    modal.classList.add("show");
    backdrop.classList.add("show");
    modal.querySelector(".modal-close").addEventListener("click", closeModal);
    modal.scrollTop = 0;
    openDialog(modal);
  }
  function closeModal() {
    if (!modal.classList.contains("show")) return;
    modal.classList.remove("show");
    if (!tourActive) backdrop.classList.remove("show");
    closeDialog();
  }

  document.addEventListener("click", function (e) {
    var art = e.target.closest("[data-article]");
    if (art) { openArticle(art.dataset.article); return; }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      // Native buttons already turn Enter into a click; handling it here too
      // would open the article or tour twice.
      if (e.target.tagName === "BUTTON") return;
      var art = e.target.closest && e.target.closest("[data-article]");
      if (art) { openArticle(art.dataset.article); }
      var tr = e.target.closest && e.target.closest("[data-tour-open]");
      if (tr) { startTour(tr.dataset.tourOpen); }
    }
  });

  /* ===================== TOUR ENGINE ===================== */
  var tourBox = document.getElementById("tourBox");
  var tourActive = false, currentTour = null, stepIdx = 0, tourReturnFocus = null;

  function startTour(id) {
    var t = D.tours.find(function (x) { return x.id === id; });
    if (!t) return;
    tourReturnFocus = document.activeElement;   // restore focus here on exit
    currentTour = t; stepIdx = 0; tourActive = true;
    closeModal();
    // Side-rail mode: shift the explorer into the remaining column so the tour
    // panel never overlaps the map/detail. Set the family accent for the chrome.
    document.body.classList.add("tour-mode");
    tourBox.style.setProperty("--tour-accent", t.accent || "#E9B84A");
    document.getElementById("explorer").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    renderStep();
    tourBox.classList.add("show");
    reflowExplorer();   // the content column just narrowed — refit map + tree
  }

  // The explorer column width changes when the rail opens/closes; nudge the map
  // and tree to refit by dispatching a resize (their handlers already listen).
  function reflowExplorer() {
    setTimeout(function () {
      if (window.OLMap && window.OLMap.invalidateSize) { try { window.OLMap.invalidateSize(); } catch (e) {} }
      window.dispatchEvent(new Event("resize"));
    }, 420);   // after the width transition settles
  }

  // Scroll a tour target so its TOP sits just below the sticky nav. For map steps
  // that frames the whole map; for the tall detail panel it keeps the style name +
  // stats in view (and out from behind the tour card at the bottom).
  function scrollTourTargetIntoView(el, view) {
    var navH = 62;                    // sticky nav height
    var margin = view === "detail" ? navH + 16 : navH + 12;
    var y = el.getBoundingClientRect().top + window.scrollY - margin;
    window.scrollTo({ top: Math.max(0, y), behavior: reduceMotion ? "auto" : "smooth" });
  }

  // Small inline stat bar (ABV / IBU) for the tour step.
  function tourStat(label, range, unit, dec, cls, scaleMax) {
    var lo = Math.min(range[0] / scaleMax * 100, 100);
    var w = Math.min((range[1] - range[0]) / scaleMax * 100, 100 - lo);
    var a = range[0].toFixed(dec).replace(/\.0$/, ""), b = range[1].toFixed(dec).replace(/\.0$/, "");
    return '<div class="ts-row"><span class="ts-k">' + label + '</span>' +
      '<span class="ts-track"><span class="ts-fill ' + cls + '" style="left:' + lo + '%;width:' + Math.max(w, 3) + '%"></span></span>' +
      '<span class="ts-v">' + a + '–' + b + unit + '</span></div>';
  }

  // Small 6-axis flavour radar for the tour step.
  function tourRadar(flavor) {
    var axes = ["malt", "hop", "bitter", "sweet", "acid", "funk"];
    var cx = 46, cy = 46, R = 34, n = axes.length, pts = [], rings = "";
    [0.5, 1].forEach(function (f) {
      var rp = axes.map(function (_, i) {
        var ang = -Math.PI / 2 + i * 2 * Math.PI / n;
        return (cx + Math.cos(ang) * R * f).toFixed(1) + "," + (cy + Math.sin(ang) * R * f).toFixed(1);
      });
      rings += '<polygon points="' + rp.join(" ") + '" fill="none" stroke="var(--border)" stroke-width="1"/>';
    });
    axes.forEach(function (k, i) {
      var ang = -Math.PI / 2 + i * 2 * Math.PI / n, v = (flavor[k] || 0) / 5;
      pts.push((cx + Math.cos(ang) * R * v).toFixed(1) + "," + (cy + Math.sin(ang) * R * v).toFixed(1));
    });
    return '<svg class="tour-radar" viewBox="0 0 92 92" aria-hidden="true">' + rings +
      '<polygon points="' + pts.join(" ") + '" fill="var(--tour-accent)" fill-opacity="0.28" stroke="var(--tour-accent)" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  }

  function renderStep() {
    var t = currentTour, step = t.steps[stepIdx];
    var s = OL.byId[step.style];
    var pct = ((stepIdx + 1) / t.steps.length) * 100;
    var srm = OL.mid(s.srm);
    var fam = OL.familyMeta(s.family);
    var viewHint = step.view === "map"
      ? '<span class="tour-view-hint">📍 Following on the map</span>'
      : '<span class="tour-view-hint">🍺 See the full style card</span>';

    // progress dots
    var dots = t.steps.map(function (_, i) {
      return '<i class="tour-dot' + (i === stepIdx ? " on" : (i < stepIdx ? " done" : "")) + '"></i>';
    }).join("");

    tourBox.innerHTML =
      '<div class="tour-head">' +
        '<span class="t-icon">' + t.icon + '</span>' +
        '<span class="t-title">' + t.title + '</span>' +
        '<button class="tour-x" id="tourExit" aria-label="Exit tour">✕</button>' +
      '</div>' +
      '<div class="tour-progress"><div class="tour-fill" style="width:' + pct + '%"></div></div>' +
      '<div class="tour-dots">' + dots + '<span class="tour-count">' + (stepIdx + 1) + ' / ' + t.steps.length + '</span></div>' +

      '<div class="tour-body" id="tourBody">' +
        '<div class="tour-glass">' + window.OLGlass.svg(s, { w: 76, h: 112 }) + '</div>' +
        '<div class="tour-stepname">' + step.title + '</div>' +
        '<div class="tour-style">' +
          '<span class="tour-style-name">' + s.name + '</span>' +
          '<span class="tour-style-origin">' + s.origin.flag + ' ' + s.origin.place + '</span>' +
        '</div>' +
        '<p class="tour-text">' + step.text + '</p>' +

        '<div class="tour-mini">' +
          '<div class="tour-stats">' +
            tourStat("ABV", s.abv, "%", 1, "abv", 15) +
            tourStat("IBU", s.ibu, "", 0, "ibu", 120) +
            '<div class="ts-row"><span class="ts-k">SRM</span>' +
              '<span class="ts-swatch" style="background:' + OL.srm(srm) + '"></span>' +
              '<span class="ts-v">' + fam.name + '</span></div>' +
          '</div>' +
          tourRadar(s.flavor) +
        '</div>' +
        viewHint +
      '</div>' +

      '<div class="tour-controls">' +
        (stepIdx > 0 ? '<button class="btn btn-ghost btn-sm" id="tourPrev">← Back</button>' : '<span class="spacer"></span>') +
        '<span class="spacer"></span>' +
        '<button class="btn btn-primary btn-sm" id="tourNext">' + (stepIdx === t.steps.length - 1 ? 'Finish ✓' : 'Next →') + '</button>' +
      '</div>';

    // animate the step body in
    var body = document.getElementById("tourBody");
    if (body && !reduceMotion) {
      body.classList.add("tour-enter");
      requestAnimationFrame(function () { body.classList.remove("tour-enter"); });
    }

    // drive the app: select style
    OL.selectStyle(step.style, "tour");

    // Focus the hinted view. The explorer is a tall vertical stack (tree → map →
    // detail), and selecting a style also triggers the map's flyTo + the detail's
    // own scroll — so we scroll the tour's target LAST (after those settle) and
    // align its TOP just under the sticky nav, leaving room for the tour card at
    // the bottom. 'center' is wrong here: the detail panel is ~900px tall, so
    // centering pushes its content behind the tour box.
    var focusTarget = (step.view === "map")
      ? document.querySelector(".area-map")
      : (step.view === "detail" ? document.querySelector(".area-detail") : null);

    if (focusTarget) {
      focusTarget.classList.add("tour-focus");
      setTimeout(function () { focusTarget.classList.remove("tour-focus"); }, 1600);
      // Scroll after the selection's own animations kick off, so we win the race.
      setTimeout(function () {
        scrollTourTargetIntoView(focusTarget, step.view);
        if (step.view === "map") {
          var mapEl = document.getElementById("map");
          if (mapEl && window.OLMap && window.OLMap.invalidateSize) {
            try { window.OLMap.invalidateSize(); } catch (e) {}
          }
        }
      }, 260);
    }

    // wire controls
    var nextBtn = document.getElementById("tourNext");
    document.getElementById("tourExit").addEventListener("click", endTour);
    nextBtn.addEventListener("click", nextStep);
    var prev = document.getElementById("tourPrev");
    if (prev) prev.addEventListener("click", prevStep);
    // keyboard: put focus on the primary action so Enter/Space advances
    nextBtn.focus();
  }

  function nextStep() {
    if (stepIdx >= currentTour.steps.length - 1) { endTour(); window.toast("Tour complete — now explore freely!", "🎉"); return; }
    stepIdx++; renderStep();
  }
  function prevStep() { if (stepIdx > 0) { stepIdx--; renderStep(); } }
  function endTour() {
    tourActive = false;
    tourBox.classList.remove("show");
    backdrop.classList.remove("show");
    document.body.classList.remove("tour-mode");
    reflowExplorer();   // content column widened back to full — refit map + tree
    if (tourReturnFocus && typeof tourReturnFocus.focus === "function") {
      tourReturnFocus.focus();
    }
    tourReturnFocus = null;
  }

  // Global tour-open delegation (nav button, hero, cards)
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-tour-open]");
    if (t) { startTour(t.dataset.tourOpen); }
  });

  // Backdrop click closes modal/tour
  backdrop.addEventListener("click", function () {
    if (modal.classList.contains("show")) closeModal();
    else if (tourActive) endTour();
  });

  /* ===================== ONBOARDING COACH MARKS ===================== */
  var coach = document.getElementById("coach");
  var coachSteps = [
    { target: "#searchShell", title: "Start with search", text: "Type any style, place, or flavour. Try “tripel” or “Bavaria”. Press / anytime to jump here." },
    { target: "#treeSvg", title: "Wander the tree", text: "Every style lives on this radial map of beer. Hover a node for a peek, click to dive in." },
    { target: "#journey", title: "Build your passport", text: "Add styles to My Journey and they’ll be stamped here and pinned on the world map." }
  ];
  var coachIdx = 0;
  var currentCoachResize = null;

  function positionCoach(targetRect) {
    var cw = 300; // slightly narrower for small viewports
    var top = window.scrollY + targetRect.bottom + 8;
    var left = window.scrollX + targetRect.left;

    // Prefer below, but flip above if not enough space below or on narrow screens
    var spaceBelow = window.innerHeight - (targetRect.bottom - window.scrollY);
    if (spaceBelow < 180 || window.innerWidth < 520) {
      top = window.scrollY + targetRect.top - 12 - 140; // rough coach height
    }

    if (left + cw > window.innerWidth - 12) left = window.innerWidth - cw - 12;
    if (left < 12) left = 12;

    coach.style.top = Math.max(12, top) + "px";
    coach.style.left = left + "px";
    coach.style.maxWidth = Math.min(cw, window.innerWidth - 24) + "px";
  }

  function showCoach() {
    // If the opening coach is about to appear but the visitor has already scrolled
    // into the page, don't pop an (off-screen) tooltip — just finish onboarding.
    // Belt-and-suspenders with the scroll check in maybeOnboard, so timing races
    // can't leave a coach lingering out of view.
    if (coachIdx === 0 && window.scrollY > 200) { finishCoach(); return; }
    var s = coachSteps[coachIdx];
    var target = document.querySelector(s.target);
    if (!target) { finishCoach(); return; }
    var rect = target.getBoundingClientRect();
    coach.innerHTML =
      '<h4>' + s.title + '</h4><p>' + s.text + '</p>' +
      '<div class="coach-foot"><span class="coach-dots">' +
      coachSteps.map(function (_, i) { return '<i class="' + (i === coachIdx ? "on" : "") + '"></i>'; }).join("") +
      '</span>' +
      '<button class="btn btn-ghost btn-sm" id="coachSkip">Skip</button>' +
      '<button class="btn btn-primary btn-sm" id="coachNext">' + (coachIdx === coachSteps.length - 1 ? "Got it" : "Next") + '</button></div>';

    positionCoach(rect);
    coach.classList.add("show");

    // Only scroll the target into view if it's actually off-screen. Never yank the
    // page for the first step (its target sits near the top) — that produced the
    // "scroll down, then jump back to top" glitch on first load.
    var vh = window.innerHeight;
    var fullyVisible = rect.top >= 0 && rect.bottom <= vh;
    if (coachIdx > 0 && !fullyVisible) {
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    }

    document.getElementById("coachSkip").addEventListener("click", finishCoach);
    document.getElementById("coachNext").addEventListener("click", function () {
      coachIdx++;
      if (coachIdx >= coachSteps.length) finishCoach();
      else setTimeout(showCoach, 300);
    });

    // Re-position on resize for narrow viewports (continuous while coach is visible)
    // Clean any prior listener first to avoid accumulation on step advance
    if (currentCoachResize) {
      window.removeEventListener("resize", currentCoachResize);
      currentCoachResize = null;
    }
    var reposition = function () {
      if (!coach.classList.contains("show")) return;
      var t = document.querySelector(s.target);
      if (t) positionCoach(t.getBoundingClientRect());
    };
    currentCoachResize = reposition;
    window.addEventListener("resize", reposition);
  }
  function finishCoach() {
    coach.classList.remove("show");
    if (currentCoachResize) {
      window.removeEventListener("resize", currentCoachResize);
      currentCoachResize = null;
    }
    OL.setOnboarded();
  }

  window.OLTours = {
    maybeOnboard: function () {
      if (OL.isOnboarded()) return;
      // Less aggressive: longer delay + only after user has seen the page a bit.
      setTimeout(function () {
        // If the visitor has already started exploring (scrolled past the hero),
        // don't interrupt them by popping a coach that scrolls the page. Mark
        // onboarded so it doesn't nag on the next load either.
        if (window.scrollY > 200) { OL.setOnboarded(); return; }
        showCoach();
      }, 2800);
    },
    start: startTour,
    // shared dialog focus helpers (used by the compare modal in datadig.js too)
    openDialog: openDialog,
    closeDialog: closeDialog
  };

  // Ensure Escape closes coach (in addition to buttons)
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && coach && coach.classList.contains("show")) {
      e.preventDefault();
      finishCoach();
    }
  });

  // Stage 4: reliable Escape for tour overlay and article modal (topmost priority)
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (modal && modal.classList.contains("show")) {
      e.preventDefault();
      closeModal();
    } else if (tourActive) {
      e.preventDefault();
      endTour();
    }
  });
})();
