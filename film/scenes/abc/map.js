/* The argument's dependency map: the article's Figure 1 (our organization of the manuscripts' argument), drawn on a
   3 x 5 grid. Boxes are raised paper with a 2 px outline; the two shared estimates have a double outline; shared
   inputs are dashed arrows. ABC.map(layer, svg) -> {set(state)}, state = {id: k} with k in [0, 1] the box's opacity
   and "lit" ids drawn with an ink outline (the beat's subject). */
(function (root) {
  const K = root.KIT;
  const NODES = [
    {id: "list", c: 0, r: 0, text: "Separated triples with a radical deficit"},
    {id: "probes", c: 0, r: 1, text: "Probe savings and jet certificates"},
    {id: "witt", c: 1, r: 1, text: "Witt monomial count (Lemma 3.2)", shared: true},
    {id: "oneprobe", c: 2, r: 1, text: "Target probes and jet certificates (Vojta companion, App. A)"},
    {id: "target", c: 2, r: 0, text: "One triple with a large radical deficit"},
    {id: "obstruction", c: 0, r: 2, text: "Finite obstruction for separated triples"},
    {id: "tensor", c: 1, r: 2, text: "Polarization, transport and tensor comparison", shared: true},
    {id: "compare", c: 2, r: 2, text: "One-target obstruction with auxiliary blocks"},
    {id: "count", c: 0, r: 3, text: "Classical $abc$ and the count in Theorem D"},
    {id: "threshold", c: 2, r: 3, text: "Height cutoff (Theorem A)"},
    {id: "optimum", c: 2, r: 4, text: "Finite search for the optimum"},
  ];
  const EDGES = [["list", "probes"], ["probes", "obstruction"], ["obstruction", "count"], ["target", "oneprobe"],
    ["oneprobe", "compare"], ["compare", "threshold"], ["threshold", "optimum"]];
  const INPUTS = [["witt", "probes"], ["witt", "oneprobe"], ["tensor", "obstruction"], ["tensor", "compare"]];
  const GX = [150, 700, 1250], GW = 500, GY = [110, 252, 394, 536, 678], GH = 104;
  function map(layer, svg, o) {
    const opt = o || {};
    const dy = opt.dy || 0;
    const box = {};
    const arrows = [];
    function arrow(a, b, dashed) {
      const A = NODES.find(n => n.id === a), B = NODES.find(n => n.id === b);
      let x1, y1, x2, y2;
      if (A.c === B.c) { x1 = x2 = GX[A.c] + GW / 2; y1 = GY[A.r] + GH + dy; y2 = GY[B.r] + dy; if (B.r < A.r) { y1 = GY[A.r] + dy; y2 = GY[B.r] + GH + dy; } }
      else { y1 = y2 = GY[A.r] + GH / 2 + dy; x1 = A.c < B.c ? GX[A.c] + GW : GX[A.c]; x2 = A.c < B.c ? GX[B.c] : GX[B.c] + GW; }
      const back = B.c < A.c ? 1 : -1;
      const dx = A.c === B.c ? 0 : back * 10, dyy = A.c === B.c ? (y2 > y1 ? -10 : 10) : 0;
      const g = K.svgEl(svg, "g", {opacity: 0});
      K.svgEl(g, "line", {x1, y1, x2: x2 + dx * 0.6, y2: y2 + dyy * 0.6, stroke: "var(--ink-muted)", "stroke-width": 2, "stroke-dasharray": dashed ? "7 6" : "none"});
      const px = A.c === B.c ? 6 : 0, py = A.c === B.c ? 0 : 6;
      K.svgEl(g, "path", {d: `M ${x2} ${y2} L ${x2 + dx - px} ${y2 + dyy - py} L ${x2 + dx + px} ${y2 + dyy + py} Z`, fill: "var(--ink-muted)"});
      arrows.push({g, a, b});
    }
    NODES.forEach(n => {
      const x = GX[n.c], y = GY[n.r] + dy;
      const g = K.svgEl(svg, "g", {opacity: 0});
      const rect = K.svgEl(g, "rect", {x, y, width: GW, height: GH, rx: 6, fill: "var(--paper-raised)", stroke: "var(--ink-muted)", "stroke-width": 1.5});
      if (n.shared) K.svgEl(g, "rect", {x: x + 5, y: y + 5, width: GW - 10, height: GH - 10, rx: 4, fill: "none", stroke: "var(--ink-muted)", "stroke-width": 1});
      const t = K.text(layer, "map-" + n.id, n.text, {x: x + 20, y: y + 14, w: GW - 40, kind: "label", nowrap: false, align: "center", group: "map-" + n.id});
      t.style.height = (GH - 20) + "px";
      const inner = document.createElement("div");
      while (t.firstChild) inner.appendChild(t.firstChild);
      t.appendChild(inner);
      t.style.display = "flex"; t.style.alignItems = "center"; t.style.justifyContent = "center";
      box[n.id] = {g, rect, t};
    });
    EDGES.forEach(([a, b]) => arrow(a, b, false));
    INPUTS.forEach(([a, b]) => arrow(a, b, true));
    const note = K.text(layer, "map-note", "the article's Figure 1; double outline, dashed arrows: shared estimates",
      {x: 150, y: GY[4] + GH + dy - 30, w: 1000, kind: "aux"});
    function set(state, lit) {
      const sv = (e, k) => e.setAttribute("opacity", k <= 0.001 ? 0 : k >= 0.999 ? 1 : k.toFixed(4));
      NODES.forEach(n => {
        const k = state[n.id] || 0;
        sv(box[n.id].g, k); K.op(box[n.id].t, k);
        const on = lit && lit.indexOf(n.id) >= 0;
        box[n.id].rect.setAttribute("stroke", on ? "var(--ink)" : "var(--ink-muted)");
        box[n.id].rect.setAttribute("stroke-width", on ? 3.5 : 1.5);
      });
      arrows.forEach(a => sv(a.g, Math.min(state[a.a] || 0, state[a.b] || 0)));
      K.op(note, state.note || 0);
    }
    return {set, NODES};
  }
  root.ABC = Object.assign(root.ABC || {}, {map});
})(typeof globalThis !== "undefined" ? globalThis : this);
