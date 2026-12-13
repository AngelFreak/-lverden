/* ØLVERDEN — tree.js
   Horizontal taxonomy tree (left → right dendrogram): root → families →
   groups → styles. Full width, one row per leaf so every label reads clearly.
   Nodes SRM-filled, leaves sized by ABV. Click a style to select; the path
   from root lights up. Vertical scroll handled by the .tree-frame container. */
(function () {
  "use strict";
  var OL = window.OL, D = OL.data;
  if (typeof d3 === "undefined") { console.warn("[olverden] D3 missing, tree disabled"); return; }

  var svgEl = document.getElementById("treeSvg");
  var frameEl = svgEl.parentNode; // .tree-frame (scroll container)
  var tooltip = document.getElementById("vizTooltip");

  var ROW = 17;          // vertical px per leaf row
  var PAD_T = 26, PAD_B = 26;
  var svg, gLinks, gNodes, root, W = 0, H = 0;
  var nodeById = {};     // style id -> { node, d }
  var linkByTargetId = {}; // node data uid -> link path element (for path highlight)
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function buildHierarchy() {
    var famNodes = D.families.map(function (f) {
      var groups = {};
      f.groups.forEach(function (grp) { groups[grp] = { name: grp, type: "group", children: [] }; });
      D.styles.filter(function (s) { return s.family === f.key; }).forEach(function (s) {
        var grp = s.branch[1];
        if (!groups[grp]) groups[grp] = { name: grp, type: "group", children: [] };
        groups[grp].children.push({ name: s.name, type: "style", id: s.id, style: s });
      });
      var kids = Object.keys(groups).map(function (k) { return groups[k]; })
        .filter(function (gr) { return gr.children.length; });
      return { name: f.name, type: "family", key: f.key, color: f.color, children: kids };
    });
    return { name: OLText("Beer"), type: "root", children: famNodes };
  }

  function init() {
    W = frameEl.clientWidth || svgEl.clientWidth || 900;

    root = d3.hierarchy(buildHierarchy());
    // sort: keep families in data order, styles alphabetical within a group
    root.sort(function (a, b) {
      if (a.depth !== b.depth) return 0;
      if (a.data.type === "style" && b.data.type === "style") return d3.ascending(a.data.name, b.data.name);
      return 0;
    });

    var leafCount = root.leaves().length;
    H = leafCount * ROW + PAD_T + PAD_B;

    // Column x-positions per depth (root, family, group, style).
    // Reserve room on the right for the long style labels; scale with width so
    // narrow screens still show most of each leaf name.
    var narrow = W < 560;
    var labelRoom = narrow ? Math.min(200, W * 0.55) : 250;
    var depthX = computeDepthX(W - labelRoom, narrow);

    // d3.tree lays out on [x=vertical, y=horizontal-depth]; we override y by depth.
    var tree = d3.tree().size([H - PAD_T - PAD_B, 1]).separation(function (a, b) {
      return a.parent === b.parent ? 1 : 1.15;
    });
    tree(root);
    root.each(function (d) { d.yPos = depthX[d.depth]; d.xPos = d.x + PAD_T; });

    svg = d3.select(svgEl)
      .attr("viewBox", [0, 0, W, H])
      .attr("width", W).attr("height", H)
      .style("height", H + "px");
    svg.selectAll("*").remove();
    var g = svg.append("g");
    gLinks = g.append("g");
    gNodes = g.append("g");

    // Links: horizontal curves
    var linkGen = d3.linkHorizontal().x(function (d) { return d.yPos; }).y(function (d) { return d.xPos; });
    linkByTargetId = {};
    gLinks.selectAll("path")
      .data(root.links())
      .join("path")
      .attr("class", "tree-link")
      .attr("stroke-width", function (d) { return d.target.data.type === "style" ? 0.8 : 1.6; })
      .attr("d", linkGen)
      .each(function (d) { linkByTargetId[uid(d.target)] = this; });

    // Nodes
    var node = gNodes.selectAll("g")
      .data(root.descendants())
      .join("g")
      .attr("class", "tree-node")
      .attr("transform", function (d) { return "translate(" + d.yPos + "," + d.xPos + ")"; });

    node.append("circle")
      .attr("r", nodeRadius)
      .attr("fill", nodeFill)
      .attr("stroke", function (d) { return d.data.type === "style" ? "oklch(0.4 0.02 75)" : "none"; })
      .attr("stroke-width", 0.6);

    // Labels — always visible, horizontal. Structural nodes to the LEFT of their
    // node, leaves to the RIGHT (into the reserved label room).
    node.append("text")
      .attr("class", function (d) { return d.data.type === "style" ? "leaf-label" : "struct-label"; })
      .attr("dy", "0.32em")
      .attr("x", function (d) { return d.data.type === "style" ? 9 : (d.data.type === "root" ? 10 : -9); })
      .attr("text-anchor", function (d) { return (d.data.type === "style" || d.data.type === "root") ? "start" : "end"; })
      .style("font-size", function (d) {
        return d.data.type === "root" ? "14px" : d.data.type === "family" ? "12.5px" : d.data.type === "group" ? "10.5px" : "10px";
      })
      .style("font-family", function (d) { return (d.data.type === "family" || d.data.type === "root") ? "var(--font-display)" : "var(--font-ui)"; })
      .style("fill", function (d) {
        return d.data.type === "root" ? "var(--gold)" : d.data.type === "family" ? "var(--ink)" : d.data.type === "group" ? "var(--ink-muted)" : "var(--ink-dim)";
      })
      .text(function (d) {
        if (d.data.type === "style") return d.data.style.name;
        return d.data.name;
      });

    // Interactions — style leaves: focusable buttons, mouse + keyboard.
    node.filter(function (d) { return d.data.type === "style"; })
      .style("cursor", "pointer")
      .attr("tabindex", 0)
      .attr("role", "button")
      .attr("aria-label", function (d) {
        var s = d.data.style;
        return s.name + ", " + OL.familyMeta(s.family).name + ", from " + s.origin.country +
          ", " + OL.fmtRange(s.abv, "% ABV", 1) + ". Select to view details.";
      })
      .on("mouseenter", function (event, d) { showTip(event, d.data.style); d3.select(this).select("circle").attr("r", nodeRadius(d) + 2.5); })
      .on("mousemove", moveTip)
      .on("mouseleave", function (event, d) { hideTip(); d3.select(this).select("circle").attr("r", nodeRadius(d)); })
      .on("focus", function (event, d) { showTipAtNode(this, d.data.style); })
      .on("blur", hideTip)
      .on("click", function (event, d) { OL.selectStyle(d.data.style.id, "tree"); })
      .on("keydown", function (event, d) {
        if (event.key === "Enter" || event.key === " ") { event.preventDefault(); OL.selectStyle(d.data.style.id, "tree"); }
      });

    // Family nodes: focusable buttons that toggle their family filter.
    node.filter(function (d) { return d.data.type === "family"; })
      .style("cursor", "pointer")
      .attr("tabindex", 0)
      .attr("role", "button")
      .attr("aria-label", function (d) { return "Filter to " + d.data.name + " family"; })
      .on("click", function (event, d) { OL.toggleFamily(d.data.key); })
      .on("keydown", function (event, d) {
        if (event.key === "Enter" || event.key === " ") { event.preventDefault(); OL.toggleFamily(d.data.key); }
      });

    // record leaves for selection sync
    nodeById = {};
    node.each(function (d) { if (d.data.id) nodeById[d.data.id] = { node: this, d: d }; });
  }

  // Assign an x for each depth. Root hugs the left; styles land just before label room.
  function computeDepthX(usableW, narrow) {
    // 0 root, 1 family, 2 group, 3 style
    // On narrow screens push families/groups tighter to the left so leaf text
    // (anchored at the style column) has as much room as possible.
    if (narrow) {
      return [8, Math.round(usableW * 0.12), Math.round(usableW * 0.40), Math.round(usableW * 0.92)];
    }
    return [14, Math.round(usableW * 0.18), Math.round(usableW * 0.46), Math.round(usableW * 0.82)];
  }

  function uid(d) {
    // stable-ish key per node for path highlight
    return d.data.id || (d.data.type + ":" + d.data.name + ":" + d.depth);
  }

  function nodeRadius(d) {
    if (d.data.type === "root") return 6;
    if (d.data.type === "family") return 5.5;
    if (d.data.type === "group") return 3.2;
    var abv = OL.mid(d.data.style.abv);
    return 2.6 + Math.min(abv / 12, 1) * 3.2;
  }
  function nodeFill(d) {
    if (d.data.type === "root") return "var(--gold)";
    if (d.data.type === "family") return d.data.color;
    if (d.data.type === "group") return "oklch(0.42 0.02 75)";
    return OL.srm(OL.mid(d.data.style.srm));
  }

  /* -------------------------- tooltip -------------------------- */
  function showTip(event, style) {
    var srm = OL.mid(style.srm);
    tooltip.innerHTML =
      '<div class="tt-name"><span class="swatch' + (srm < 6 ? ' pale' : '') + '" style="background:' + OL.srm(srm) + '"></span>' + style.name + '</div>' +
      '<div class="tt-meta">' + style.origin.flag + ' ' + style.origin.country + ' · ' +
      OL.fmtRange(style.abv, "%", 1) + ' · ' + OL.fmtRange(style.ibu, " IBU", 0) + '</div>';
    tooltip.classList.add("show");
    moveTip(event);
  }
  function moveTip(event) {
    var x = event.clientX + 14, y = event.clientY + 14;
    if (x + 250 > window.innerWidth) x = event.clientX - 250;
    tooltip.style.left = x + "px"; tooltip.style.top = y + "px";
  }
  // Position the tooltip beside a focused node (keyboard, no pointer coords).
  function showTipAtNode(nodeEl, style) {
    var srm = OL.mid(style.srm);
    tooltip.innerHTML =
      '<div class="tt-name"><span class="swatch' + (srm < 6 ? ' pale' : '') + '" style="background:' + OL.srm(srm) + '"></span>' + style.name + '</div>' +
      '<div class="tt-meta">' + style.origin.flag + ' ' + style.origin.country + ' · ' +
      OL.fmtRange(style.abv, "%", 1) + ' · ' + OL.fmtRange(style.ibu, " IBU", 0) + '</div>';
    tooltip.classList.add("show");
    var r = nodeEl.getBoundingClientRect();
    var x = r.right + 12, y = r.top;
    if (x + 250 > window.innerWidth) x = r.left - 260;
    tooltip.style.left = x + "px"; tooltip.style.top = y + "px";
  }
  function hideTip() { tooltip.classList.remove("show"); }

  /* --------------------- selection highlight ------------------- */
  function clearPath() {
    d3.select(svgEl).selectAll(".tree-link.on-path").classed("on-path", false);
  }
  function highlightSelected(id) {
    clearPath();
    Object.keys(nodeById).forEach(function (k) {
      var entry = nodeById[k];
      var sel = d3.select(entry.node);
      var on = (k === id);
      sel.select("circle")
        .attr("stroke", on ? "var(--gold)" : "oklch(0.4 0.02 75)")
        .attr("stroke-width", on ? 2.5 : 0.6);
      sel.select(".leaf-label").style("fill", on ? "var(--gold)" : "var(--ink-dim)").style("font-weight", on ? "600" : "400");
    });
    if (id && nodeById[id]) {
      // light up ancestor path
      var d = nodeById[id].d;
      var chain = d.ancestors(); // leaf .. root
      chain.forEach(function (n) {
        var el = linkByTargetId[uid(n)];
        if (el) el.classList.add("on-path");
      });
      if (!reduceMotion) pulse(nodeById[id]);
      scrollLeafIntoView(nodeById[id]);
    }
  }
  function pulse(entry) {
    var d = entry.d;
    var ring = d3.select(entry.node).append("circle")
      .attr("r", nodeRadius(d)).attr("fill", "none")
      .attr("stroke", "var(--gold)").attr("stroke-width", 2).attr("opacity", 0.9);
    ring.transition().duration(700).ease(d3.easeQuadOut)
      .attr("r", nodeRadius(d) + 16).attr("opacity", 0).attr("stroke-width", 0.5).remove();
  }
  function scrollLeafIntoView(entry) {
    // vertically center the selected leaf within the scroll frame
    var targetTop = entry.d.xPos - frameEl.clientHeight / 2;
    frameEl.scrollTo({ top: Math.max(0, targetTop), behavior: reduceMotion ? "auto" : "smooth" });
  }

  /* ----------------------- filter dimming ---------------------- */
  function applyFilterDim() {
    if (!nodeById) return;
    var anyMatch = false;
    Object.keys(nodeById).forEach(function (k) {
      var entry = nodeById[k];
      var match = OL.matchesFilters(entry.d.data.style);
      if (match) anyMatch = true;
      d3.select(entry.node).style("opacity", match ? 1 : 0.16);
    });
    setEmptyState(!anyMatch);
  }

  // Empty-state overlay when no style matches the active filters.
  function setEmptyState(show) {
    var el = frameEl.querySelector(".viz-empty");
    if (show && !el) {
      el = document.createElement("div");
      el.className = "viz-empty";
      el.innerHTML = '<div><strong>' + OLText("No styles match") + '</strong><br>' + OLText("Nothing in the tree fits these filters.") + ' ' +
        '<button class="link-btn" data-clear-filters>' + OLText("Clear filters") + '</button></div>';
      frameEl.appendChild(el);
    } else if (!show && el) { el.remove(); }
  }

  OL.on("select", function (p) { highlightSelected(p.id); });
  OL.on("filters", applyFilterDim);

  // Clear-filters button inside the tree empty-state.
  frameEl.addEventListener("click", function (e) {
    if (e.target.closest("[data-clear-filters]")) OL.clearFilters();
  });

  document.getElementById("treeReset").addEventListener("click", function () {
    frameEl.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  // Re-init on width change (debounced)
  var rt;
  window.addEventListener("resize", function () {
    clearTimeout(rt);
    rt = setTimeout(function () {
      var newW = frameEl.clientWidth;
      if (Math.abs(newW - W) > 40) {
        init();
        if (OL.state.selectedId) highlightSelected(OL.state.selectedId);
        applyFilterDim();
      }
    }, 200);
  });

  window.OLTree = { init: function () { init(); if (OL.state.selectedId) highlightSelected(OL.state.selectedId); } };
})();
