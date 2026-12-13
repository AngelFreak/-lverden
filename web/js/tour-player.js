// The history tour maps events, not the origins of their modern tasting suggestions.
(function () {
  "use strict";
  const dialog = document.getElementById("tourPlayer");
  const part = name => document.getElementById("player" + name);
  const scene = dialog.querySelector(".player-scene");
  const canvas = dialog.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const projection = d3.geoOrthographic().translate([240, 240]).precision(0.7);
  const path = d3.geoPath(projection, ctx);
  const grid = d3.geoGraticule().step([15, 15])();
  const worldZoom = 1.28;
  const maxZoom = 64;
  let zoom, camera, legStart;
  const radius = 207;
  const duration = 15000;
  const flightDuration = 1450;
  let land, steps, index, running, elapsed, lastTime, frame;
  let center, travel, flightTime;
  const number = new Intl.NumberFormat(document.documentElement.lang);
  let historical;
  const year = step => step.year < 0 ? number.format(-step.year) : String(step.year);
  const date = step => year(step) + (step.year < 0 ? OLText(" BCE") : "");

  // Simplify a private copy once. Leaflet retains full resolution when zoomed.
  function globeLand(data) {
    const polygons = [], regions = [];
    for (const {geometry} of data.features) {
      regions.push({ geometry, bounds: d3.geoBounds(geometry) });
      const parts = geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates;
      for (const polygon of parts) {
        const ring = polygon[0].map(([x, y]) => L.point(x, y));
        const points = L.LineUtil.simplify(ring, .22);
        if (points.length < 4) continue;
        const coordinates = [points.map(p => [p.x, p.y])];
        // Simplifying narrow islands can reverse their winding. D3 would then
        // fill the entire globe except for the island.
        if (d3.geoArea({ type: "Polygon", coordinates }) < 2 * Math.PI) polygons.push(coordinates);
      }
    }
    return { world: { type: "MultiPolygon", coordinates: polygons }, regions };
  }

  // Move along a great circle while D3 interpolates the visible width in radians.
  // At rest the previous stop should be about 70% of the way to the rim.
  function planFlight(target) {
    legStart = center;
    const start = center || [target[0] - 47, target[1] - 15];
    travel = d3.geoInterpolate(start, target);
    const distance = travel.distance;
    if (!center) zoom = worldZoom;
    let destination = worldZoom;
    if (center && distance < Math.PI / 2) {
      // Consecutive tastings sometimes share a brewery. Hold a local view.
      destination = distance < 1e-6 ? Math.max(zoom, 16) :
        Math.min(maxZoom, Math.max(worldZoom, .7 / Math.sin(distance)));
    }
    camera = d3.interpolateZoom([0, 0, 2 / zoom], [distance, 0, 2 / destination]);
    // Put the label opposite the incoming route, especially on narrow phones.
    const arrival = projection.rotate([-target[0], -target[1]]);
    part("Place").classList.toggle("above", !!legStart && arrival(start)[1] > 240.01);
  }

  // Close views need real coastlines and finer grid lines. Limit high-resolution
  // drawing to the geographic window around the camera, including wraparound.
  function drawGeography() {
    const local = zoom > 3;
    const span = Math.asin(1 / zoom) * 180 / Math.PI;
    const latitude = Math.abs(center[1]);
    const width = latitude + span >= 90 ? 180 :
      Math.asin(1 / zoom / Math.cos(latitude * Math.PI / 180)) * 180 / Math.PI;
    const south = Math.max(-90, center[1] - span);
    const north = Math.min(90, center[1] + span);
    const west = center[0] - width, east = center[0] + width;
    if (land) {
      ctx.beginPath();
      if (local) {
        for (const {geometry, bounds: [[left, bottom], [right, top]]} of land.regions) {
          if (top < south || bottom > north) continue;
          if (left <= right && west >= -180 && east <= 180 && (right < west || left > east)) continue;
          path(geometry);
        }
      } else path(land.world);
      ctx.fillStyle = "#805126";
      ctx.fill();
      ctx.strokeStyle = "#bd8541";
      ctx.lineWidth = local ? 1 : .65;
      ctx.stroke();
    }
    ctx.beginPath();
    if (local) {
      const interval = zoom < 6 ? 5 : zoom < 14 ? 2 : zoom < 30 ? 1 : .5;
      path(d3.geoGraticule().extent([[west, south], [east, north]])
        .step([interval, interval]).precision(interval / 3)());
    } else path(grid);
    ctx.strokeStyle = "rgba(251,193,111,.25)";
    ctx.lineWidth = .8;
    ctx.stroke();
  }

  function circle(x, y, r, color, width = 0) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    if (width) {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    } else {
      ctx.fillStyle = color;
      ctx.fill();
    }
  }

  function moveCamera(t) {
    const [offset, , viewWidth] = camera(t);
    zoom = Math.max(1, 2 / viewWidth);
    center = t === 1 || travel.distance < 1e-6 ? steps[index].point : travel(offset / travel.distance);
  }

  function paint(progress) {
    const t = d3.easeSinInOut(progress);
    const target = steps[index].point;
    moveCamera(t);
    projection.rotate([-center[0], -center[1]]).scale(radius * zoom)
      .clipAngle(Math.asin(Math.min(1, 1.02 / zoom)) * 180 / Math.PI);
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    ctx.clearRect(0, 0, 480, 480);
    circle(240, 240, radius, "#17130f");
    ctx.save();
    ctx.clip();
    drawGeography();
    const shade = ctx.createRadialGradient(195, 175, 45, 240, 240, radius);
    shade.addColorStop(0, "rgba(255,176,50,.09)");
    shade.addColorStop(.8, "rgba(15,9,2,.22)");
    shade.addColorStop(1, "rgba(15,9,2,.78)");
    circle(240, 240, radius, shade);

    if (legStart && travel.distance > 1e-6) {
      const start = legStart;
      const end = travel(t);
      ctx.beginPath();
      path({ type: "LineString", coordinates: [start, end] });
      ctx.setLineDash([4, 5]);
      ctx.strokeStyle = "#ffda8e";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.setLineDash([]);
      if (d3.geoDistance(center, start) < Math.PI / 2) {
        circle(...projection(start), 5, "#ffda8e");
      }
    }
    if (d3.geoDistance(center, target) < Math.PI / 2) {
      const [x, y] = projection(target);
      circle(x, y, 24, "#ffb32933");
      circle(x, y, 16, "#ffca62", 1.5);
      circle(x, y, 8, "#fff3c8");
      circle(x, y, 5, "#ff9d00");
    }
    ctx.restore();
    circle(240, 240, radius, "#e0a14b", 1.5);
    circle(240, 240, radius + 6, "#865322", .8);
    ctx.save();
    ctx.translate(240, 240);
    for (let i = 0; i < 120; i++) {
      ctx.fillStyle = i % 5 ? "#735129" : "#f1b85c";
      ctx.fillRect(-.65, 217, 1.3, i % 5 ? 4 : 10);
      ctx.rotate(Math.PI / 60);
    }
    ctx.restore();
    part("Place").style.opacity = Math.max(0, (progress - .55) / .45);
  }

  // Keep the same six axes from one tasting stop to the next.
  const chart = dialog.querySelector(".player-chart");
  const svg = d3.select(chart.querySelector("svg"));
  const axes = ["malt", "hop", "bitter", "sweet", "acid", "funk"];
  const names = ["Malt", "Hop", "Bitter", "Sweet", "Acid", "Funk"].map(OLText);
  function polar(i, r) {
    const angle = i * Math.PI / 3;
    return [200 + Math.sin(angle) * r, 200 - Math.cos(angle) * r];
  }
  for (let ring = 1; ring <= 5; ring++) {
    svg.append("polygon").attr("points", axes.map((_, i) => polar(i, ring * 26)).join(" "))
      .attr("fill", "none").attr("stroke", "#785735");
  }
  const labels = axes.map((axis, i) => {
    const [x, y] = polar(i, 169);
    const [ex, ey] = polar(i, 130);
    svg.append("line").attr("x1", 200).attr("y1", 200).attr("x2", ex).attr("y2", ey)
      .attr("stroke", "#785735");
    const text = svg.append("text").attr("x", x).attr("y", y - 3)
      .attr("fill", "#f7e8ce").attr("text-anchor", "middle").text(names[i]);
    return text.append("tspan").attr("x", x).attr("dy", 23).attr("fill", "#ffba43");
  });
  const profile = svg.append("polygon").attr("fill", "#ff9d0044")
    .attr("stroke", "#ffba43").attr("stroke-width", 3);
  function updateChart() {
    const style = OL.byId[steps[index].style];
    const values = axes.map(axis => style.flavor[axis]);
    const points = values.map((value, i) => polar(i, value * 26)).join(" ");
    svg.attr("aria-label", style.name + " · " + names.map((name, i) => name + " " + values[i] + "/5").join(", "));
    labels.forEach((label, i) => label.text(values[i] + "/5"));
    profile.interrupt();
    if (motion.matches || !profile.attr("points")) profile.attr("points", points);
    else profile.transition().duration(600).ease(d3.easeCubicInOut).attr("points", points);
  }
  function showChart(visible) {
    chart.hidden = !visible;
    canvas.hidden = visible;
    part("Place").hidden = visible;
    part("View").textContent = OLText(visible ? "Show globe" : "Show flavour");
    if (visible) updateChart();
    else if (dialog.open) {
      flightTime = flightDuration;
      paint(1);
    }
  }
  part("View").onclick = () => showChart(chart.hidden);

  function controls() {
    const finished = elapsed >= duration && index === steps.length - 1;
    part("Play").textContent = running ? "Ⅱ  " + OLText("Pause") :
      finished ? "↻  " + OLText("Replay") : "▶  " + OLText("Play");
    part("Prev").disabled = index === 0;
    part("Next").textContent = index === steps.length - 1 ? OLText("Finish ✓") : OLText("Next →");
  }

  let counted = false;
  function finishTour() {
    if (!counted) window.dispatchEvent(new CustomEvent("fjord-tour", {detail: 2}));
    counted = true;
  }
  function tick(now) {
    const delta = Math.max(0, Math.min(now - lastTime, 250));
    lastTime = now;
    if (flightTime < flightDuration && !canvas.hidden) {
      flightTime = Math.min(flightDuration, flightTime + delta);
      paint(flightTime / flightDuration);
    }
    if (running) {
      elapsed = Math.min(duration, elapsed + delta);
      part("Rail").children[index].style.setProperty("--read", elapsed / duration);
      if (elapsed === duration) {
        if (index < steps.length - 1) return show(index + 1);
        finishTour();
        running = false;
        controls();
      }
    }
    if (running || (!canvas.hidden && flightTime < flightDuration)) frame = requestAnimationFrame(tick);
  }

  function schedule() {
    cancelAnimationFrame(frame);
    lastTime = performance.now();
    frame = requestAnimationFrame(tick);
    controls();
  }

  function show(next) {
    const step = steps[next];
    index = next;
    elapsed = 0;
    planFlight(step.point);
    if (!chart.hidden) moveCamera(1);
    flightTime = motion.matches ? flightDuration : 0;
    const style = OL.byId[step.style];
    part("Date").textContent = historical ? date(step) :
      OL.fmtRange(style.abv, "% ABV", 1) + "   ·   " + OL.fmtRange(style.ibu, " IBU", 0);
    part("Place").textContent = step.place;
    part("Count").textContent = (index + 1) + " / " + steps.length;
    part("Title").textContent = step.title;
    part("Text").textContent = step.text;
    part("Beer").textContent = (historical ? style.name : OLText("Open in atlas")) + " →";
    part("Beer").title = OLText(historical ? "Explore a related style" : "Open in atlas");
    updateSave();
    if (!chart.hidden) updateChart();
    part("Beer").style.setProperty("--beer", OL.srm(OL.mid(style.srm)));
    Array.from(part("Rail").children).forEach((button, i) => {
      button.setAttribute("aria-current", i === index ? "step" : "false");
      button.style.setProperty("--read", i < index ? 1 : 0);
    });
    scene.scrollTop = 0;
    if (!motion.matches) {
      const copy = dialog.querySelector(".player-copy");
      copy.getAnimations().forEach(animation => animation.cancel());
      copy.animate(
        [{ opacity: .25, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }],
        { duration: 450, easing: "ease-out" }
      );
    }
    if (!canvas.hidden) paint(flightTime / flightDuration);
    schedule();
  }

  function updateSave() {
    const saved = OL.inJourney(steps[index].style);
    part("Save").textContent = OLText(saved ? "✓ Saved" : "+ Save");
    part("Save").setAttribute("aria-pressed", saved);
    part("Save").setAttribute("aria-label", OLText(saved ? "✓ In your journey" : "+ Add to My Journey") +
      " · " + OL.byId[steps[index].style].name);
  }

  part("Save").onclick = () => {
    const id = steps[index].style;
    if (OL.inJourney(id)) OL.removeFromJourney(id);
    else OL.addToJourney(id);
    updateSave();
  };

  function move(delta) {
    const next = index + delta;
    if (next >= 0 && next < steps.length) show(next);
  }
  function toggle() {
    if (running) return pause();
    running = true;
    if (elapsed === duration) {
      center = null;
      show(0);
    } else schedule();
  }
  function pause() {
    if (!dialog.open) return;
    running = false;
    cancelAnimationFrame(frame);
    if (flightTime < flightDuration && !canvas.hidden) {
      flightTime = flightDuration;
      paint(1);
    }
    controls();
  }

  part("Close").onclick = () => dialog.close();
  part("Prev").onclick = () => move(-1);
  part("Next").onclick = () => index === steps.length - 1 ? (finishTour(), dialog.close()) : move(1);
  part("Play").onclick = toggle;
  part("Beer").onclick = () => {
    dialog.close();
    OL.selectStyle(steps[index].style, "player");
  };
  dialog.addEventListener("close", () => {
    if (dialog.open) return;
    cancelAnimationFrame(frame);
    profile.interrupt();
  });
  dialog.addEventListener("keydown", event => {
    event.stopPropagation();
    if (event.key === "ArrowRight") move(1);
    else if (event.key === "ArrowLeft") move(-1);
    else if (event.key.toLowerCase() === "p") toggle();
    else return;
    event.preventDefault();
  });
  document.addEventListener("visibilitychange", () => { if (document.hidden) pause(); });
  motion.addEventListener("change", pause);
  let touch;
  scene.addEventListener("touchstart", e => { touch = e.touches[0]; }, { passive: true });
  scene.addEventListener("touchend", e => {
    if (!touch) return;
    const dx = e.changedTouches[0].clientX - touch.clientX;
    const dy = e.changedTouches[0].clientY - touch.clientY;
    if (Math.abs(dx) > Math.max(55, 2 * Math.abs(dy))) move(dx < 0 ? 1 : -1);
    touch = null;
  });

  window.OLPlayer = {
    open(tour) {
      historical = tour.id === "history";
      dialog.classList.toggle("tasting", !historical);
      steps = tour.steps.map(step => {
        if (historical) return step;
        const style = OL.byId[step.style];
        const origin = style.origin;
        return { ...step, title: style.name, point: [origin.lng, origin.lat],
          place: origin.place + " · " + origin.year, year: origin.year };
      });
      part("Name").textContent = tour.title;
      part("Rail").replaceChildren(...steps.map((step, i) => {
        const button = document.createElement("button");
        button.title = (historical ? date(step) : step.place) + " · " + step.title;
        button.setAttribute("aria-label", button.title);
        button.textContent = historical ? (step.year < 0 ? "−" : "") + year(step) : String(i + 1).padStart(2, "0");
        button.onclick = () => { if (i !== index) show(i); };
        return button;
      }));
      center = null;
      running = !motion.matches;
      showChart(false);
      part("View").hidden = historical;
      dialog.showModal();
      counted = false;
      window.dispatchEvent(new CustomEvent("fjord-tour", {detail: 1}));
      show(0);
      if (!land) OLMap.countries().then(data => {
        land = globeLand(data);
        if (dialog.open && chart.hidden) paint(flightTime / flightDuration);
      }).catch(() => {
        if (dialog.open) part("Place").textContent += " · " + OLText("Could not load country borders");
      });
    }
  };
})();
