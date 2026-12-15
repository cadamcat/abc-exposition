/* c6 · Heights and a deficit. The plane H = log c, R = log rad(abc) with every triple c > rad(abc), c <= 20 000, and
   the record 2 + 3^10 109 = 23^5 (exact, abc/data.js); the lines R = H and R = (1 - eta) H for eps = 0.2;
   Proposition 4.1 as a schematic list of separated heights; the product formula for 72 and the article's imagined
   integer for the record triple, as bars on one scale (natural logarithms, exact). */
const {op, powerOut, powerIn, sineInOut, swap} = KIT;
const C = ABC.chapter({n: 6, title: "Heights and a deficit", intro: 2.0, last: "c6b6"});
const L = C.content, S = C.svg;
const D = window.ABC_DATA;
const INTRO = need("c6b1", "lead", 2.25, "title card held 2 s, first picture 0.25 s before the first word");
const LEAD = 0.25;
const T = {
  H: cue("c6b1", "H,"), R: cue("c6b1", "R,"), if: cue("c6b1", "If"), eta: cue("c6b1", "η"),
  deficit: beatStart("c6b2"), prop: beatStart("c6b3"), so: cue("c6b3", "So"),
  why: beatStart("c6b4"), product: cue("c6b4", "product"), imagine: beatStart("c6b5"), example: cue("c6b5", "For"),
  forbids: cue("c6b5", "forbids"), actual: beatStart("c6b6"), comparing: cue("c6b6", "Comparing"),
};
const SWAP1 = need("c6b3", "The", 0.6, "the plane gives way to the list of heights");
const SWAP2 = need("c6b4", "Why", 0.6, "the list of heights gives way to the bars");

/* 1. the (H, R) plane: one scale on both axes, 0..16.5, 38.8 px per unit */
const PX = 260, PY = 130, PS = 640, M = 16.5;
const X = h => PX + h / M * PS, Y = r => PY + PS - r / M * PS;
const axes = KIT.svgEl(S, "path", {d: `M ${PX} ${PY} L ${PX} ${PY + PS} L ${PX + PS} ${PY + PS}`, fill: "none", stroke: "var(--ink-muted)", "stroke-width": 2, opacity: 0});
const tick = [0, 5, 10, 15].map(v => v === 0 ? [KIT.text(L, "hx-0", "0", {x: PX - 70, y: PY + PS + 6, w: 56, align: "right", kind: "aux"})] : [
  KIT.text(L, "hx-" + v, String(v), {x: X(v) - 30, y: PY + PS + 10, w: 60, align: "center", kind: "aux"}),
  KIT.text(L, "ry-" + v, String(v), {x: PX - 70, y: Y(v) - 16, w: 56, align: "right", kind: "aux"}),
]).flat();
const hLab = KIT.text(L, "h-axis", "$H = \\log c$", {x: PX + PS - 220, y: PY + PS + 44, w: 220, align: "right", kind: "aux"});
const rLab = KIT.text(L, "r-axis", "$R = \\log \\operatorname{rad}(abc)$", {x: PX - 20, y: PY - 50, kind: "aux"});
const ETA = 0.2 / 1.2;
const diag = KIT.svgEl(S, "line", {x1: X(0), y1: Y(0), x2: X(M), y2: Y(M), stroke: "var(--ink)", "stroke-width": 2, opacity: 0});
const defl = KIT.svgEl(S, "line", {x1: X(0), y1: Y(0), x2: X(M), y2: Y((1 - ETA) * M), stroke: "var(--radical)", "stroke-width": 3, "stroke-dasharray": "10 7", opacity: 0});
const diagLab = KIT.text(L, "diag-label", "$R = H$", {x: X(M) + 10, y: Y(M) - 18, kind: "aux", group: "plane"});
const deflLab = KIT.text(L, "defl-label", "$R = (1-\\eta)H$\ndrawn for $\\varepsilon = 0.2$", {x: X(M) + 10, y: Y((1 - ETA) * M) - 18, kind: "aux", group: "plane"});
const dots = KIT.svgEl(S, "g", {opacity: 0});
D.hits.forEach(([a, b, c, r]) => KIT.svgEl(dots, "circle", {cx: X(Math.log(c)), cy: Y(Math.log(r)), r: 3.5, fill: "var(--hit)"}));
const Rd = D.ledger;
const rec = KIT.svgEl(S, "circle", {cx: X(Rd.H), cy: Y(Rd.R), r: 7, fill: "var(--num-c)", opacity: 0});
const recLab = KIT.text(L, "rec-label", "$2 + 3^{10}\\cdot 109 = 23^5$", {x: X(Rd.H) + 16, y: Y(Rd.R) - 16, kind: "aux", group: "plane"});
const gap = KIT.svgEl(S, "line", {x1: X(Rd.H), y1: Y(Rd.R) - 10, x2: X(Rd.H), y2: Y(Rd.H) + 4, stroke: "var(--radical)", "stroke-width": 3, opacity: 0});
const gapLab = KIT.text(L, "gap-label", "deficit $H - R$", {x: X(Rd.H) + 16, y: Y(Rd.R) - 68, kind: "aux", group: "plane"});
const dotsNote = KIT.text(L, "dots-note", "dots: every triple with $c > \\operatorname{rad}(abc)$\nand $c \\le 20\\,000$; the record in colour", {x: 1256, y: 770, w: 544, kind: "aux", nowrap: false});
const defH = KIT.text(L, "def-H", "$H = \\log c$", {x: 1256, y: 130, kind: "label", color: "--num-c"});
const defR = KIT.text(L, "def-R", "$R = \\log \\operatorname{rad}(abc)$", {x: 1256, y: 186, kind: "label", color: "--radical"});
const equiv = KIT.text(L, "equiv", "$c \\ge \\operatorname{rad}(abc)^{1+\\varepsilon}$\n$\\iff R \\le (1-\\eta)H$", {x: 1256, y: 280, w: 544, kind: "label", nowrap: false});
const etaDef = KIT.text(L, "eta-def", "$\\eta = \\varepsilon / (1+\\varepsilon)$", {x: 1256, y: 380, kind: "label"});
const fixed = KIT.text(L, "fixed", "a fixed proportional deficit in $R$", {x: 1256, y: 470, w: 544, kind: "label"});

/* 2. separated heights (schematic) */
const HL = 200, HR = 1720, HY = 500;
const hAxis = KIT.svgEl(S, "line", {x1: HL, y1: HY, x2: HR, y2: HY, stroke: "var(--ink-muted)", "stroke-width": 2, opacity: 0});
const hAxisLab = KIT.text(L, "h-axis-2", "height $H$ of triples with the deficit", {x: HR - 600, y: HY + 60, w: 600, align: "right", kind: "aux"});
const HS = [0.06, 0.13, 0.27, 0.55, 0.98];
const marks = HS.map((f, i) => {
  const x = HL + f * (HR - HL);
  return {x, line: KIT.svgEl(S, "line", {x1: x, y1: HY - 26, x2: x, y2: HY + 26, stroke: "var(--num-c)", "stroke-width": 4, opacity: 0}),
          lab: KIT.text(L, "hm-" + i, "$H_" + (i + 1) + "$", {x: x - 40, y: HY - 76, w: 80, align: "center", kind: "label"})};
});
const listTxt = KIT.text(L, "list", "a long enough list at sufficiently separated heights: forbidden", {x: 200, y: 250, w: 1520, align: "center", kind: "label"});
const listSrc = KIT.text(L, "list-src", "Proposition 4.1 of the manuscript; schematic, not to scale", {x: 200, y: 300, w: 1520, align: "center", kind: "aux"});
const bound = KIT.svgEl(S, "rect", {x: HL, y: HY + 110, width: 0.3 * (HR - HL), height: 14, rx: 4, fill: "var(--num-c)", opacity: 0});
const boundTxt = KIT.text(L, "bounded", "exceptional heights are bounded: finitely many triples, one multiplier", {x: HL, y: HY + 140, w: 1520, kind: "label"});

/* 3. product formula bars, one scale: 30 px per unit of natural logarithm, baseline y 480 */
const BASE = 500, U = 28;
function barGroup(prefix, x0, items, title, sub) {
  const g = {bars: [], title: KIT.text(L, prefix + "-title", title, {x: x0 - 20, y: 96, w: 700, kind: "label"}),
             sub: KIT.text(L, prefix + "-sub", sub, {x: x0 - 20, y: 156, w: 700, kind: "aux"})};
  g.axis = KIT.svgEl(S, "line", {x1: x0 - 20, y1: BASE, x2: x0 + items.length * 140 - 40, y2: BASE, stroke: "var(--ink-muted)", "stroke-width": 2, opacity: 0});
  items.forEach((it, i) => {
    const x = x0 + i * 140, h = it.v * U;
    const rect = KIT.svgEl(S, "rect", {x, y: h > 0 ? BASE - h : BASE, width: 80, height: Math.max(2, Math.abs(h)), fill: "var(" + (it.token || "--ink-muted") + ")", opacity: 0});
    const place = KIT.text(L, prefix + "-p" + i, it.place, {x: x - 20, y: h > 0 ? BASE + 10 : BASE - 46, w: 120, align: "center", kind: "label"});
    const val = KIT.text(L, prefix + "-v" + i, it.text, {x: x - 26, y: h > 0 ? BASE - h - 40 : BASE - h + 6, w: 132, align: "center", kind: "aux"});
    g.bars.push({rect, place, val});
  });
  return g;
}
const g72 = barGroup("u72", 200, [
  {place: "$\\infty$", v: Math.log(72), text: "$+\\log 72$"},
  {place: "$2$", v: -3 * Math.log(2), text: "$-3\\log 2$"},
  {place: "$3$", v: -2 * Math.log(3), text: "$-2\\log 3$"},
  {place: "sum", v: 0, text: "$= 0$", token: "--ink"},
], "product formula, for $u = 72$", "$\\log|u|_v$ at each place $v$; exact");
const exc = Rd.excess;
const gRec = barGroup("rec", 1080, [
  {place: "$\\infty$", v: Rd.arch, text: "$\\le +8.19$"},
  {place: "$3$", v: -exc["3"] / 2, text: "$\\le -4.94$", token: "--num-b"},
  {place: "$23$", v: -exc["23"] / 2, text: "$\\le -6.27$", token: "--num-c"},
  {place: "sum", v: Rd.net, text: "$\\le -3.03$", token: "--ink"},
], "imagined integer, $2 + 3^{10}\\cdot 109 = 23^5$", "size $\\le (H + \\log a)/2$; divisible, on that scale, by $3^{9/2}$, $23^{2}$");
const sumLine = KIT.text(L, "sum-line", "total $\\le (R - \\log b)/2 \\approx -3.03 < 0$: no such integer", {x: 990, y: 740, w: 810, kind: "label"});
const choose = KIT.text(L, "choose", "the construction: at each place, the smallest of three matrices", {x: 200, y: 740, w: 760, kind: "label", nowrap: false});
const another = KIT.text(L, "another", "comparing the choices needs another argument", {x: 200, y: 830, w: 760, kind: "aux"});
/* three matrices per place (schematic): sizes differ; the smallest is outlined */
const SQ = [["$\\infty$", [46, 30, 58]], ["$3$", [40, 54, 26]], ["$23$", [24, 48, 40]]];
const squares = SQ.map(([pl, sizes], j) => {
  const cx = 280 + j * 220;
  const min = Math.min(...sizes);
  const els = sizes.map((s, i) => KIT.svgEl(S, "rect", {x: cx - 90 + i * 64 + (58 - s) / 2, y: 560 + (58 - s) / 2, width: s, height: s, rx: 3,
    fill: "var(--paper-raised)", stroke: s === min ? "var(--ink)" : "var(--ink-muted)", "stroke-width": s === min ? 3.5 : 1.5, opacity: 0}));
  const lab = KIT.text(L, "sq-" + j, pl, {x: cx - 60, y: 640, w: 120, align: "center", kind: "label"});
  return {els, lab};
});
const sqNote = KIT.text(L, "sq-note", "schematic", {x: 200, y: 520, kind: "aux"});

const sv = (e, k) => e.setAttribute("opacity", k <= 0.001 ? 0 : k >= 0.999 ? 1 : k.toFixed(4));
window.setTime = function (t) {
  C.frame(t);
  const s1 = swap(t, T.prop, 0.3, SWAP1 - 0.3), s2 = swap(t, T.why, 0.3, SWAP2 - 0.3);
  const p = s1.oldK;
  sv(axes, p); tick.forEach(e => op(e, p)); op(hLab, p); op(rLab, p); sv(dots, p); op(dotsNote, p);
  sv(diag, p); op(diagLab, p);
  op(defH, p * powerOut(t, T.H - LEAD, 0.4)); op(defR, p * powerOut(t, T.R - LEAD, 0.4));
  const iff = p * KIT.textIn(t, T.if);
  op(equiv, iff); op(etaDef, p * powerOut(t, T.eta - LEAD, 0.4)); sv(defl, iff); op(deflLab, iff);
  sv(rec, p); op(recLab, p);
  const dk = p * KIT.textIn(t, T.deficit);
  sv(gap, dk); op(gapLab, dk); op(fixed, dk);
  // separated heights
  const q = s1.newK * s2.oldK;
  sv(hAxis, q); op(hAxisLab, q); op(listTxt, q); op(listSrc, q);
  marks.forEach((m, i) => { const k = q * powerOut(t, T.prop + 0.3 + 0.35 * i, 0.3); sv(m.line, k); op(m.lab, k); });
  const bk = q * KIT.textIn(t, T.so);
  sv(bound, bk); op(boundTxt, bk);
  // bars
  const b72 = s2.newK * swap(t, T.actual, 0.3, 0.4).oldK;
  const bk72 = b72 * (t >= T.why ? 1 : 0);
  [g72.title, g72.sub].forEach(e => op(e, bk72)); sv(g72.axis, bk72);
  g72.bars.forEach(b => { const k = bk72; sv(b.rect, k); op(b.place, k); op(b.val, k); });
  const r = s2.newK * KIT.textIn(t, T.imagine);
  [gRec.title, gRec.sub].forEach(e => op(e, r)); sv(gRec.axis, r);
  gRec.bars.forEach((b, i) => { const k = r * (i < 3 ? 1 : KIT.textIn(t, T.example)); sv(b.rect, k); op(b.place, k); op(b.val, k); });
  op(sumLine, s2.newK * KIT.textIn(t, T.forbids));
  const a = powerOut(t, T.actual - LEAD + 0.3, 0.4);
  op(choose, a); op(sqNote, a); squares.forEach(sq => { sq.els.forEach(e => sv(e, a)); op(sq.lab, a); });
  op(another, KIT.textIn(t, T.comparing));
};
window.setTime(0);
