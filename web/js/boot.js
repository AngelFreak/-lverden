/* ØLVERDEN — boot.js
   Wires up hero (bubbles canvas, SRM spectrum, featured glasses), keyboard
   shortcuts, nav scroll-spy, surprise button, and initializes all modules. */
(function () {
  "use strict";
  var OL = window.OL, D = OL.data;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ===================== HERO: rising bubbles ===================== */
  function initBubbles() {
    var canvas = document.querySelector(".hero-bubbles");
    if (!canvas || reduceMotion) return;
    var ctx = canvas.getContext("2d");
    var bubbles = [];
    var running = true;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Canvas size is cached here, so the animation loop never forces layout.
    var size = { width: 0, height: 0 };
    function resize() {
      var r = canvas.getBoundingClientRect();
      size.width = r.width; size.height = r.height;
      canvas.width = r.width * dpr; canvas.height = r.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    var COUNT = Math.min(56, Math.floor(size.width / 22));
    for (var i = 0; i < COUNT; i++) bubbles.push(makeBubble(true));

    function makeBubble(init) {
      var r = size;
      return {
        x: Math.random() * r.width,
        y: init ? Math.random() * r.height : r.height + 10,
        radius: 1 + Math.random() * 3.5,
        speed: 0.2 + Math.random() * 0.7,
        drift: (Math.random() - 0.5) * 0.3,
        alpha: 0.15 + Math.random() * 0.3
      };
    }

    function tick() {
      if (!running) return;
      ctx.clearRect(0, 0, size.width, size.height);
      for (var i = 0; i < bubbles.length; i++) {
        var b = bubbles[i];
        b.y -= b.speed;
        b.x += b.drift;
        if (b.y < -10) { bubbles[i] = makeBubble(false); continue; }
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(236, 196, 90, " + b.alpha + ")";
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    tick();

    // pause when hero offscreen
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { if (!running) { running = true; tick(); } }
          else running = false;
        });
      });
      io.observe(canvas);
    }
  }

  /* ===================== HERO: SRM spectrum strip ===================== */
  function initSpectrum() {
    var bar = document.getElementById("spectrumBar");
    if (!bar) return;
    // Nine colour bands, each as wide as the number of styles it holds. Inside
    // a band, every style is one sliver painted with its own typical SRM, so
    // the strip is the real distribution of beer colour, not a decorative ramp.
    var bands = [
      { lo: 1, hi: 3, label: "Straw" },
      { lo: 3, hi: 5, label: "Pale" },
      { lo: 5, hi: 7, label: "Gold" },
      { lo: 7, hi: 10, label: "Amber" },
      { lo: 10, hi: 14, label: "Copper" },
      { lo: 14, hi: 18, label: "Brown" },
      { lo: 18, hi: 24, label: "Dark" },
      { lo: 24, hi: 30, label: "Deep" },
      { lo: 30, hi: 45, label: "Black" }
    ];
    var sorted = D.styles.slice().sort(function (a, b) { return OL.mid(a.srm) - OL.mid(b.srm); });
    bands.forEach(function (b, i) {
      var last = i === bands.length - 1;
      b.styles = sorted.filter(function (s) {
        var m = OL.mid(s.srm);
        return m >= b.lo && (last ? m <= b.hi : m < b.hi);
      });
    });
    bar.innerHTML = bands.filter(function (b) { return b.styles.length; }).map(function (b) {
      var slivers = b.styles.map(function (s) {
        return '<i style="background:' + OL.srm(OL.mid(s.srm)) + '"></i>';
      }).join("");
      var n = b.styles.length;
      return '<div class="spectrum-band" role="button" tabindex="0" data-lo="' + b.lo + '" data-hi="' + b.hi + '"' +
        ' style="flex-grow:' + n + '"' +
        ' aria-label="' + b.label + ': ' + n + ' styles, SRM ' + b.lo + ' to ' + b.hi + '. Filter the explorer.">' +
        slivers + '<span class="bn">' + b.label + ' <b>' + n + '</b></span></div>';
    }).join("");

    function activate(el) {
      var lo = parseFloat(el.dataset.lo), hi = parseFloat(el.dataset.hi);
      // Bands are half-open [lo, hi) like their counts, except the last; the
      // inclusive filter gets a hair under hi so the toast matches the badge.
      OL.setFilter("srm", [lo, el.nextElementSibling ? hi - 0.01 : hi]);
      // sync the range slider UI
      OL.emit("srm-external", [lo, hi]);
      document.getElementById("explorer").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      var n = OL.filteredStyles().length;
      window.toast(n + " styles in this colour range", "🎨");
    }
    bar.addEventListener("click", function (e) {
      var band = e.target.closest(".spectrum-band");
      if (band) activate(band);
    });
    bar.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        var band = e.target.closest(".spectrum-band");
        if (band) { e.preventDefault(); activate(band); }
      }
    });
  }

  // sync SRM slider when spectrum sets it externally
  OL.on("srm-external", function (range) {
    var g = document.querySelector('.dual-range[data-key="srm"]');
    if (!g) return;
    var inputs = g.querySelectorAll("input[type=range]");
    inputs[0].value = range[0]; inputs[1].value = range[1];
    var fill = document.getElementById("fill-srm");
    if (fill) { fill.style.left = (range[0] / 45 * 100) + "%"; fill.style.width = ((range[1] - range[0]) / 45 * 100) + "%"; }
    var val = document.getElementById("rgval-srm");
    if (val) val.textContent = range[0] + "–" + range[1];
  });

  /* ===================== HERO: featured glasses ===================== */
  function initHeroGlasses() {
    var wrap = document.getElementById("heroGlasses");
    if (!wrap) return;
    var featured = ["czech-pilsner", "hefeweizen", "imperial-stout", "belgian-tripel", "hazy-ipa"];
    wrap.innerHTML = featured.map(function (id) {
      var s = OL.byId[id];
      if (!s) return "";
      return '<div class="hero-glass" data-id="' + id + '" role="button" tabindex="0" aria-label="' + s.name + '">' +
        window.OLGlass.svg(s, { w: 46, h: 66 }) +
        '<span>' + s.name + '</span></div>';
    }).join("");
    wrap.addEventListener("click", function (e) {
      var g = e.target.closest(".hero-glass");
      if (g) { OL.selectStyle(g.dataset.id, "hero"); document.getElementById("explorer").scrollIntoView({ behavior: "smooth" }); }
    });
    wrap.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { var g = e.target.closest(".hero-glass"); if (g) OL.selectStyle(g.dataset.id, "hero"); }
    });
  }

  /* ===================== Surprise me ===================== */
  document.querySelectorAll("[data-surprise]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var s = D.styles[Math.floor(Math.random() * D.styles.length)];
      OL.selectStyle(s.id, "surprise");
      document.getElementById("explorer").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      window.toast("Meet the " + s.name, "🎲");
    });
  });

  /* ===================== Keyboard shortcuts ===================== */
  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
      e.preventDefault();
      var input = document.getElementById("searchInput");
      input.focus();
      document.getElementById("explorer").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    } else if (e.key === "Escape") {
      // If another Escape handler (modal, tour, coach, suggestions) already acted
      // on this keystroke, don't also clear the selection — one Esc = one action.
      if (e.defaultPrevented) return;
      var searchInput = document.getElementById("searchInput");
      if (document.activeElement === searchInput) {
        document.activeElement.blur();
        return; // do not clear when escaping search focus
      }
      // Check topmost overlays (their dedicated listeners in tours/explorer close them)
      var coachEl = document.getElementById("coach");
      var tourBox = document.getElementById("tourBox");
      var modalEl = document.getElementById("articleModal");
      var sug = document.getElementById("suggestions");
      var hasOverlay =
        (coachEl && coachEl.classList.contains("show")) ||
        (tourBox && tourBox.classList.contains("show")) ||
        (modalEl && modalEl.classList.contains("show")) ||
        (sug && !sug.classList.contains("hidden"));
      // Final fallback per polish plan: clear selection when nothing else is open
      if (!hasOverlay && window.OL && window.OL.state && window.OL.state.selectedId) {
        e.preventDefault();
        window.OL.clearSelection();
      }
    }
  });

  // One-time subtle hint for / search (if not yet onboarded)
  if (!OL.isOnboarded()) {
    setTimeout(function () {
      var shell = document.getElementById("searchShell");
      if (shell && !shell.querySelector(".search-hint") && !document.getElementById("searchInput").value && !OL.isOnboarded()) {
        var hint = document.createElement("div");
        hint.className = "search-hint";
        hint.textContent = "Press / to focus search";
        shell.appendChild(hint);
        // auto-hide after a few seconds, or on any interaction
        var hide = function () { if (hint.parentNode) hint.parentNode.removeChild(hint); };
        setTimeout(hide, 5500);
        shell.addEventListener("click", hide, { once: true });
        document.getElementById("searchInput").addEventListener("focus", hide, { once: true });
      }
    }, 3200);
  }

  /* ===================== Nav scroll-spy ===================== */
  function initScrollSpy() {
    var links = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));
    var sections = links.map(function (l) { return document.querySelector(l.getAttribute("href")); }).filter(Boolean);
    if (!("IntersectionObserver" in window) || !sections.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (l) { l.classList.toggle("is-active", l.getAttribute("href") === "#" + en.target.id); });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { io.observe(s); });
  }

  /* ===================== Hero counts (from data, not hardcoded) ===================== */
  function initHeroCounts() {
    var nationsEl = document.getElementById("heroCountries");
    document.querySelectorAll("[data-style-count]").forEach(function (el) { el.textContent = D.styles.length; });
    if (nationsEl) {
      var nations = new Set(D.styles.map(function (s) { return s.origin.country; }));
      nationsEl.textContent = nations.size;
    }
  }

  /* The map is below the fold: start Leaflet (and its 18 tile requests) only
     when the panel comes within 600px of the viewport. */
  function initMapWhenNear() {
    if (!window.OLMap) return;
    function start() { try { window.OLMap.init(); } catch (e) { console.error("map init", e); } }
    var el = document.getElementById("map");
    if (!el || !("IntersectionObserver" in window)) { start(); return; }
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) { io.disconnect(); start(); }
    }, { rootMargin: "600px 0px" });
    io.observe(el);
  }

  /* ===================== BOOT ===================== */
  function boot() {
    // guard against missing CDN libs
    if (typeof d3 === "undefined") console.warn("[olverden] D3 failed to load — tree/charts limited.");
    if (typeof L === "undefined") console.warn("[olverden] Leaflet failed to load — map disabled.");

    OL.loadJourney();

    initHeroCounts();
    initBubbles();
    initSpectrum();
    initHeroGlasses();
    initScrollSpy();

    if (window.OLTree) try { window.OLTree.init(); } catch (e) { console.error("tree init", e); }
    initMapWhenNear();
    if (window.OLDataDig) try { window.OLDataDig.init(); } catch (e) { console.error("datadig init", e); }
    if (window.OLJourney) try { window.OLJourney.init(); } catch (e) { console.error("journey init", e); }

    // emit initial filter state to populate counts
    OL.emit("filters", OL.state.filters);
    OL.emit("journey", OL.state.journey);

    // onboarding
    if (window.OLTours) window.OLTours.maybeOnboard();

    console.log("🍺 Ølverden ready — " + D.styles.length + " styles loaded.");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
