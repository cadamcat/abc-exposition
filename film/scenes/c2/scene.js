/* c2 · Radical and quality. 72 = 2^3 3^2 has radical 6; the quality q = log c / log rad(abc); every coprime triple
   with c <= 20 000 placed by c (log scale) and q, from abc/data.js (exact); the record 2 + 3^10 109 = 23^5;
   the line q = 1 + eps with eps = 0.2 as an example. */
const {op, powerOut, powerIn, sineInOut, swap} = KIT;
const C = ABC.chapter({n: 2, title: "Radical and quality", intro: 2.0, last: "c2b5"});
const L = C.content, S = C.svg;
const D = window.ABC_DATA;
const INTRO = need("c2b1", "lead", 2.25, "title card held 2 s, first picture 0.25 s before the first word");
const LEAD = 0.25;
const T = {
  rad72: cue("c2b1", "radical"), q: cue("c2b2", "quality"), here: beatStart("c2b3"), above: cue("c2b3", "Above"),
  ex: beatStart("c2b4"), its: cue("c2b4", "Its"), allows: beatStart("c2b5"), says: cue("c2b5", "says"),
};
const MOVE = need("c2b3", "Here", 1.5, "the definition of q moves to the rail while the plot arrives");

/* 1. 72 as prime tiles, centred; its radical 2 * 3 = 6 */
const G1 = KIT.layer(L);
const n72 = KIT.text(G1, "n72", "$72 = 2^3 \\cdot 3^2$", {x: 660, y: 250, w: 600, align: "center", kind: "statement"});
const T72 = ["2", "2", "2", "3", "3"].map((p, i) => ABC.tile(G1, "t72-" + i, 960 - 212 + i * 88, 380, 72, p, "--ink-muted"));
const rad72 = KIT.text(G1, "rad72", "$\\operatorname{rad}(72) = 2 \\cdot 3 = 6$", {x: 660, y: 540, w: 600, align: "center", kind: "statement", color: "--radical"});

/* 2. the definition of the quality, centred, then in the rail */
const QX0 = 660, QY0 = 360, QX1 = 1256, QY1 = 104;
/* drawn at its rail position; while centred it is only translated (no change of width or alignment) */
const qdef = KIT.text(L, "q-def", "$q = \\dfrac{\\log c}{\\log \\operatorname{rad}(abc)}$", {x: QX1, y: QY1, kind: "statement"});

/* 3. the plot: x = log10 c in [0, 7.2], y = q in [0, 1.8]; one scale for cells, dots and lines */
const PX = 240, PY = 140, PW = 940, PH = 620;
const ch = KIT.chart(L, S, {box: "plot", x: PX, y: PY, w: PW, h: PH, xr: [0, 7.2], yr: [0, 1.8],
  xTicks: [0, 2, 4, 6].map(v => ({v, text: v === 0 ? "1" : "10^" + v, tex: true})).map(o => (o.text = o.v === 0 ? "1" : "10^{" + o.v + "}", o)),
  yTicks: [0.5, 1, 1.5].map(v => ({v, text: String(v)}))});
const xLab = KIT.text(L, "x-label", "$c$, log scale", {x: PX + PW + 12, y: PY + PH - 16, kind: "aux"});
const yLab = KIT.text(L, "y-label", "quality $q$", {x: PX - 20, y: PY - 52, kind: "aux"});
/* density of the triples with q <= 1, painted once */
const map = magnitudeMap();
const LOGMAX = Math.log10(2e6);   // colour domain: 1 to 2 000 000 triples per cell (the largest cell holds 1 673 090)
const cv = document.createElement("canvas");
cv.className = "stage-abs";
cv.dataset.box = "density";
cv.dataset.group = "plot";
const dpr = window.devicePixelRatio || 1;
Object.assign(cv.style, {left: PX + "px", top: PY + "px", width: PW + "px", height: PH + "px", opacity: "0"});
cv.width = Math.round(PW * dpr); cv.height = Math.round(PH * dpr);
L.appendChild(cv);
{
  const g = cv.getContext("2d");
  g.scale(dpr, dpr);
  const sx = PW / 7.2, sy = PH / 1.8;
  D.cells.forEach(([ci, qi, n]) => {
    g.fillStyle = map.css(Math.min(1, Math.log10(n) / LOGMAX));
    g.fillRect(ci * D.cbin * sx, PH - (qi + 1) * D.qbin * sy, D.cbin * sx + 0.6, D.qbin * sy + 0.6);
  });
}
const legend = KIT.legend(L, {map, box: "legend", w: 360, label: "triples with q ≤ 1, per cell", unit: "",
  ticks: [{u: 0, text: "1"}, {u: 3 / LOGMAX, text: "1 000"}, {u: 1, text: "2 000 000"}]});
const edge = KIT.svgEl(S, "line", {x1: ch.X(Math.log10(20000)), y1: ch.Y(1.5), x2: ch.X(Math.log10(20000)), y2: PY + PH, stroke: "var(--ink-muted)", "stroke-width": 1.5, "stroke-dasharray": "3 5", opacity: 0});
const edgeLab = KIT.text(L, "edge-label", "every triple\nwith $c \\le 20\\,000$", {x: ch.X(Math.log10(20000)) + 12, y: PY + PH - 92, kind: "aux", group: "plot"});
/* the triples with c > rad(abc), as dots */
const dots = KIT.svgEl(S, "g", {opacity: 0});
D.hits.forEach(([a, b, c, r, q]) => KIT.svgEl(dots, "circle", {cx: ch.X(Math.log10(c)), cy: ch.Y(q), r: 4, fill: "var(--hit)"}));
/* q = 1 */
const one = KIT.svgEl(S, "line", {x1: PX, y1: ch.Y(1), x2: PX + PW, y2: ch.Y(1), stroke: "var(--ink)", "stroke-width": 2, opacity: 0});
const oneLab = KIT.text(L, "one-label", "$q = 1$", {x: PX + PW - 90, y: ch.Y(1) - 44, w: 90, align: "right", kind: "aux", group: "plot"});
const aboveLab = KIT.text(L, "above-label", "above $q = 1$: $c > \\operatorname{rad}(abc)$", {x: PX + 24, y: PY + 4, kind: "aux", group: "plot"});
/* the record example */
const R = D.ledger;
const rx = ch.X(Math.log10(R.c)), ry = ch.Y(R.q);
const ring = KIT.svgEl(S, "circle", {cx: rx, cy: ry, r: 9, fill: "none", stroke: "var(--num-c)", "stroke-width": 3, opacity: 0});
const rdot = KIT.svgEl(S, "circle", {cx: rx, cy: ry, r: 5, fill: "var(--num-c)", opacity: 0});
const rLab = KIT.text(L, "record", "$2 + 3^{10} \\cdot 109 = 23^5$", {x: rx - 470, y: ry - 22, w: 440, align: "right", kind: "label", group: "plot"});
const rRad = KIT.text(L, "record-rad", "$\\operatorname{rad}(abc) = 15\\,042$", {x: 1256, y: 300, kind: "label", color: "--radical"});
const rQ = KIT.text(L, "record-q", "$q \\approx 1.630$", {x: 1256, y: 352, kind: "label"});
/* q = 1 + eps, eps = 0.2 shown */
const EPS = 0.2;
const epsLine = KIT.svgEl(S, "line", {x1: PX, y1: ch.Y(1 + EPS), x2: PX + PW, y2: ch.Y(1 + EPS), stroke: "var(--ink)", "stroke-width": 2, "stroke-dasharray": "10 7", opacity: 0});
const epsLab = KIT.text(L, "eps-label", "$q = 1 + \\varepsilon$", {x: PX + PW - 160, y: ch.Y(1 + EPS) - 44, w: 160, align: "right", kind: "aux", group: "plot"});
const epsNote = KIT.text(L, "eps-note", "drawn for $\\varepsilon = 0.2$", {x: 1256, y: 584, kind: "aux"});
const conj = KIT.text(L, "conjecture", "for each $\\varepsilon > 0$, finitely many\ntriples with $q > 1 + \\varepsilon$", {x: 1256, y: 470, w: 544, kind: "label", nowrap: false});

const sv = (e, k) => e.setAttribute("opacity", k <= 0.001 ? 0 : k >= 0.999 ? 1 : k.toFixed(4));
window.setTime = function (t) {
  C.frame(t);
  const s1 = swap(t, T.q - LEAD);                 // 72 gives way to the definition of q
  op(n72, s1.oldK); T72.forEach(e => op(e, s1.oldK));
  op(rad72, powerOut(t, T.rad72 - LEAD, 0.4) * s1.oldK);
  op(qdef, s1.newK);
  const m = sineInOut(t, T.here - LEAD, MOVE - LEAD);
  const dx0 = 960 - qdef.offsetWidth / 2 - QX1, dy0 = QY0 - QY1;
  // snapped to whole device pixels at 4K (half CSS pixels): a sub-pixel move re-antialiases the fraction bar each frame
  const snap = v => Math.round(v * 2) / 2;
  qdef.style.transform = m >= 1 ? "none" : "translate(" + snap(dx0 * (1 - m)) + "px," + snap(dy0 * (1 - m)) + "px)";
  // the plot
  const p = powerOut(t, T.here - LEAD + 0.3, 0.5);
  ch.setK(p); op(cv, p); legend.setOpacity(p); op(xLab, p); op(yLab, p); sv(dots, p);
  sv(edge, p); op(edgeLab, p);
  const o = powerOut(t, T.above - LEAD, 0.4);
  sv(one, o); op(oneLab, o); op(aboveLab, o);
  const r = powerOut(t, T.ex - LEAD, 0.4);
  sv(ring, r); sv(rdot, r); op(rLab, r);
  const ri = KIT.textIn(t, T.its);
  op(rRad, ri); op(rQ, ri);
  const e = powerOut(t, T.says - LEAD, 0.4);
  sv(epsLine, e); op(epsLab, e); op(epsNote, e); op(conj, e);
};
window.setTime(0);
