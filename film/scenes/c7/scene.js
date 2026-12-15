/* c7 · The obstruction. Left: the zero lines of x, y and x + y. Right: the ordinary degree barrier for D = 8
   (three factors of degree D/2 = 4 exceed the budget D) beside the Witt count (three costs xi dim V, drawn for
   xi = 0.3, leave room: 3 xi < 1); Witt slots of degree weight p^j. Then the article's dependency map. */
const {op, powerOut, powerIn, sineInOut, swap} = KIT;
const C = ABC.chapter({n: 7, title: "The obstruction", last: "c7b4"});
const L = C.content, S = C.svg;
const INTRO = need("c7b1", "lead", 2.25, "chapter title shown 2 s over the first picture, first word 0.25 s later");
const LEAD = 0.25;
const T = {
  dirs: cue("c7b1", "directions,"), it: cue("c7b1", "It"),
  witt: beatStart("c7b2"), slots: cue("c7b2", "slots"), counts: cue("c7b2", "counts"),
  plan: beatStart("c7b3"), certificate: cue("c7b3", "certificate"),
  thm: beatStart("c7b4"), compares: cue("c7b4", "compares"),
};
const MAPIN = need("c7b3", "In", 0.7, "the two bars give way to the dependency map");
const sv = (e, k) => e.setAttribute("opacity", k <= 0.001 ? 0 : k >= 0.999 ? 1 : k.toFixed(4));

/* 1. the zero lines of the three linear forms, centre (400, 430), half-length 250 */
const O = {x: 400, y: 440}, Rl = 250;
const lines = [
  {lab: "$x = 0$", dx: 0, dy: 1, at: [0, -1]},
  {lab: "$y = 0$", dx: 1, dy: 0, at: [1, 0]},
  {lab: "$x + y = 0$", dx: Math.SQRT1_2, dy: Math.SQRT1_2, at: [0.72, 0.72]},  // y = -x in page coordinates (y down)
].map((l, i) => {
  const e = KIT.svgEl(S, "line", {x1: O.x - Rl * l.dx, y1: O.y - Rl * l.dy, x2: O.x + Rl * l.dx, y2: O.y + Rl * l.dy, stroke: "var(--ink)", "stroke-width": 3, opacity: 0});
  const lx = O.x + (Rl + 16) * l.at[0], ly = O.y + (Rl + 16) * l.at[1];
  const t = KIT.text(L, "zero-" + i, l.lab, {x: lx - (i === 0 ? 50 : 0), y: ly - (i === 0 ? 46 : 18), kind: "label"});
  return {e, t};
});
const planeNote = KIT.text(L, "plane-note", "the zero lines of the three linear forms", {x: 150, y: 760, w: 520, align: "center", kind: "aux"});

/* 2. degree budget: one scale, 52 px per unit, from x 800 */
const B0 = 800, U = 52, Dg = 8;
const budget = KIT.svgEl(S, "rect", {x: B0, y: 150, width: Dg * U, height: 40, rx: 4, fill: "none", stroke: "var(--ink)", "stroke-width": 3, opacity: 0});
const budLab = KIT.text(L, "budget", "degree at most $D$, drawn for $D = 8$", {x: B0, y: 96, kind: "aux"});
const parts = ["$x^{4}$", "$y^{4}$", "$(x+y)^{4}$"].map((lab, i) => ({
  r: KIT.svgEl(S, "rect", {x: B0 + i * 4 * U + 2, y: 214, width: 4 * U - 4, height: 40, rx: 4, fill: i === 2 ? "var(--num-c)" : "var(--ink-muted)", opacity: 0}),
  t: KIT.text(L, "part-" + i, lab, {x: B0 + i * 4 * U, y: 262, w: 4 * U, align: "center", kind: "label"}),
}));
const over = KIT.svgEl(S, "line", {x1: B0 + Dg * U, y1: 130, x2: B0 + Dg * U, y2: 270, stroke: "var(--ink)", "stroke-width": 2, "stroke-dasharray": "6 5", opacity: 0});
const overLab = KIT.text(L, "over", "degree $3 \\cdot D/2 = 12 > 8$: only the zero polynomial", {x: B0, y: 318, w: 1000, kind: "label"});
/* Witt slots: degree weight p^j, drawn for p = 3 */
const slots = [0, 1, 2, 3].map(j => ({
  r: KIT.svgEl(S, "rect", {x: B0 + j * 150, y: 420, width: 130, height: 56, rx: 4, fill: "var(--paper-raised)", stroke: "var(--ink-muted)", "stroke-width": 2, opacity: 0}),
  t: KIT.text(L, "slot-" + j, "slot " + j + ": $p^{" + j + "}$", {x: B0 + j * 150, y: 430, w: 130, align: "center", kind: "aux"}),
}));
const slotLab = KIT.text(L, "slots", "Witt coordinates: slot $j$ has degree weight $p^j$", {x: B0, y: 370, kind: "aux"});
/* the count: dim V, three costs xi dim V (xi = 0.3 drawn), one scale: 600 px for dim V */
const DV = 600;
const dimV = KIT.svgEl(S, "rect", {x: B0, y: 560, width: DV, height: 40, rx: 4, fill: "none", stroke: "var(--ink)", "stroke-width": 3, opacity: 0});
const dimLab = KIT.text(L, "dimV", "$\\dim V$: polynomials within both budgets", {x: B0, y: 508, kind: "aux"});
const costs = [0, 1, 2].map(i => KIT.svgEl(S, "rect", {x: B0 + i * 0.3 * DV + 2, y: 624, width: 0.3 * DV - 4, height: 40, rx: 4, fill: "var(--ink-muted)", opacity: 0}));
const left = KIT.svgEl(S, "rect", {x: B0 + 0.9 * DV + 2, y: 624, width: 0.1 * DV - 4, height: 40, rx: 4, fill: "var(--num-c)", opacity: 0});
const costLab = KIT.text(L, "costs", "each system costs at most $\\xi \\dim V$;\nwith $3\\xi < 1$, a nonzero polynomial is left", {x: B0, y: 676, w: 1000, kind: "label", nowrap: false});
const costNote = KIT.text(L, "cost-note", "drawn for $\\xi = 0.3$; Lemma 3.2 and §3.4 of the manuscript", {x: B0, y: 790, kind: "aux"});

/* 3. the map */
const M = ABC.map(L, S);
const ALL = ["list", "probes", "witt", "oneprobe", "target", "obstruction", "tensor", "compare", "count", "threshold", "optimum"];

window.setTime = function (t) {
  C.frame(t);
  const s = swap(t, T.plan, 0.3, MAPIN - 0.3);
  const a = s.oldK;
  lines.forEach((l, i) => { const k = a * powerOut(t, T.dirs - LEAD + 0.25 * i, 0.4); sv(l.e, k); op(l.t, k); });
  op(planeNote, a * powerOut(t, T.dirs - LEAD, 0.4));
  sv(budget, a); op(budLab, a);
  const p = a * KIT.textIn(t, T.it);
  parts.forEach((q, i) => { const k = a * powerOut(t, T.it - LEAD + 0.3 * i, 0.4); sv(q.r, k); op(q.t, k); });
  sv(over, p); op(overLab, p);
  const w = a * KIT.textIn(t, T.slots);
  slots.forEach(q => { sv(q.r, w); op(q.t, w); }); op(slotLab, w);
  const c = a * KIT.textIn(t, T.counts);
  sv(dimV, c); op(dimLab, c); costs.forEach((r, i) => sv(r, a * powerOut(t, T.counts - LEAD + 0.3 * i, 0.4)));
  sv(left, a * powerOut(t, T.counts + 0.8, 0.4)); op(costLab, c); op(costNote, c);
  // the map: everything at full ink; the beat's subject outlined
  const m = s.newK;
  const st = {note: m};
  ALL.forEach(id => st[id] = m);
  const lit = t < T.thm ? ["probes", "witt"] : t < T.compares ? ["obstruction", "count", "tensor"] : ["tensor"];
  M.set(st, lit);
};
window.setTime(0);
