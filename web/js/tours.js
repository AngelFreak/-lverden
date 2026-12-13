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
      return s ? window.OLGlass.svg(s, { w: 27, h: 40 }) : "";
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
      '<span class="flight-meta">' + t.steps.length + OLText(" stops ") + '<span class="flight-play" aria-hidden="true">▶</span></span>' +
    '</button>';
  }).join("");

  // Articles: one lead story, the rest as an index.
  var articleGrid = document.getElementById("articleGrid");
  articleGrid.className = "story-list";
  articleGrid.innerHTML = D.articles.map(function (a, i) {
    return '<button type="button" class="story' + (i === 0 ? ' story-lead' : '') + '" data-article="' + a.id + '">' +
      '<span class="story-title">' + a.title + '</span>' +
      '<span class="story-dek">' + a.dek + '</span>' +
      '<span class="story-more">' + OLText("Read the story ") + '<span aria-hidden="true">→</span></span>' +
    '</button>';
  }).join("");

  /* ===================== ARTICLE MODALS ===================== */
  var backdrop = document.getElementById("backdrop");
  var modal = document.getElementById("articleModal");

  function openArticle(id) {
    var a = D.articles.find(function (x) { return x.id === id; });
    if (!a) return;
    modal.innerHTML =
      '<button class="modal-close" aria-label="' + OLText("Close") + '">✕</button>' +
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
    backdrop.classList.remove("show");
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

  // Native builds use the vendored D3. Production includes globe math in this module.
  const playerUrl = new URL(document.getElementById("tourPlayer").dataset.src, document.baseURI);
  // Warm the module on intent, without running any player code during page load.
  function preparePlayer(event) {
    if (!event.target.closest("[data-tour-open]") || window.OLPlayer) return;
    const link = document.createElement("link");
    link.rel = "modulepreload";
    link.href = playerUrl.href;
    document.head.appendChild(link);
    for (const type of intentEvents) document.removeEventListener(type, preparePlayer);
  }
  const intentEvents = ["pointerover", "pointerdown", "focusin"];
  for (const type of intentEvents) document.addEventListener(type, preparePlayer);

  let opening = false;
  async function startTour(id) {
    const tour = D.tours.find(t => t.id === id);
    if (!tour || opening) return;
    if (coach.classList.contains("show")) finishCoach();
    opening = true;
    const trigger = document.activeElement;
    try {
      if (!window.OLPlayer) {
        trigger.setAttribute("aria-busy", "true");
        await import(playerUrl.href);
      }
      window.OLPlayer.open(tour);
    } catch (error) {
      console.error("Tour player", error);
      window.toast(OLText("Could not load the tour. Please try again."), "!");
    } finally {
      trigger.removeAttribute("aria-busy");
      opening = false;
    }
  }

  // Global tour-open delegation (nav button, hero, cards)
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-tour-open]");
    if (t) { startTour(t.dataset.tourOpen); }
  });

  // Backdrop click closes modal/tour
  backdrop.addEventListener("click", function () {
    if (modal.classList.contains("show")) closeModal();
  });

  /* ===================== ONBOARDING COACH MARKS ===================== */
  var coach = document.getElementById("coach");
  var coachSteps = [
    { target: "#searchShell", title: OLText("Start with search"), text: OLText("Type any style, place, or flavour. Try “tripel” or “Bavaria”. Press / anytime to jump here.") },
    { target: "#treeSvg", title: OLText("Wander the tree"), text: OLText("Every style lives on this radial map of beer. Hover a node for a peek, click to dive in.") },
    { target: "#journey", title: OLText("Build your passport"), text: OLText("Add styles to My Journey and they’ll be stamped here and pinned on the world map.") }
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
      '<button class="btn btn-ghost btn-sm" id="coachSkip">' + OLText("Skip") + '</button>' +
      '<button class="btn btn-primary btn-sm" id="coachNext">' + (coachIdx === coachSteps.length - 1 ? OLText("Got it") : OLText("Next")) + '</button></div>';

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
        if (!opening && !document.getElementById("tourPlayer").open) showCoach();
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
    }
  });
})();
