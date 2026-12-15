/* c4 · Why it matters. Mason–Stothers as a two-column correspondence (article §1); the Fermat consequence built
   line by line; a timeline on a true year scale (1980–2027) with the works the film names. */
const {op, powerOut, powerIn, sineInOut, swap} = KIT;
const C = ABC.chapter({n: 4, title: "Why it matters", last: "c4b4"});
const L = C.content, S = C.svg;
const INTRO = need("c4b1", "lead", 2.25, "chapter title shown 2 s over the first picture, first word 0.25 s later");
const LEAD = 0.25;
const T = {
  degree: cue("c4b1", "degree"), roots: cue("c4b1", "roots"),
  power: beatStart("c4b2"), take: cue("c4b2", "Take"),
  divides: beatStart("c4b3"), fixed: cue("c4b3", "fixed"), as: cue("c4b3", "As"),
  moch: beatStart("c4b4"), two: cue("c4b4", "Two"), dec: cue("c4b4", "December"),
};
const OUT1 = need("c4b2", "A", 0.6, "the correspondence leaves before the Fermat equation arrives");

/* 1. integers and polynomials, side by side */
const TX = [300, 1060], TW = [640, 740];
const t1 = [
  ["integers", "polynomials over $\\mathbb{C}$", "head"],
  ["$a + b = c$, positive, coprime", "$f + g = h$, nonzero, coprime, not all constant", "row"],
  ["$\\log c$", "largest degree of $f, g, h$", "deg"],
  ["$\\log \\operatorname{rad}(abc)$", "number of distinct roots of $fgh$", "root"],
].map(([l, r, id], i) => {
  const y = 190 + i * 96;
  const kind = i === 0 ? "strong" : "label";
  return {id, y, l: KIT.text(L, "int-" + id, l, {x: TX[0], y, w: TW[0], kind, color: i === 2 ? "--num-c" : i === 3 ? "--radical" : null}),
          r: KIT.text(L, "pol-" + id, r, {x: TX[1], y, w: TW[1], kind})};
});
const t1rule = KIT.svgEl(S, "line", {x1: 280, y1: 246, x2: 1800, y2: 246, stroke: "var(--ink-muted)", "stroke-width": 1.5, opacity: 0});
const arrows = [2, 3].map(i => KIT.text(L, "arrow-" + i, "$\\longleftrightarrow$", {x: 940, y: 190 + i * 96, w: 100, align: "center", kind: "label"}));
const ms = KIT.text(L, "ms", "Mason–Stothers: largest degree $\\le$ (distinct roots of $fgh$) $- 1$", {x: 280, y: 610, w: 1520, kind: "label"});
const msCite = KIT.text(L, "ms-cite", "Stothers 1981, Mason 1984", {x: 280, y: 664, kind: "aux"});

/* 2. Fermat, line by line */
const FX = 260, FW = 1400;
const F = [
  {id: "eq", tex: "x^n + y^n = z^n \\qquad \\text{primitive, positive integers}", at: () => T.power, kind: "statement"},
  {id: "map", tex: "a = x^n,\\quad b = y^n,\\quad c = z^n", at: () => T.power, kind: "label"},
  {id: "rad", tex: "\\operatorname{rad}(x^n y^n z^n) \\ \\text{divides}\\ xyz \\le z^3", at: () => T.divides, kind: "statement"},
  {id: "abc", tex: "z^n < K\\,(z^3)^{1+\\varepsilon} \\quad\\Longrightarrow\\quad z^{\\,n - 3(1+\\varepsilon)} < K", at: () => T.fixed, kind: "statement"},
  {id: "n", tex: "z \\ge 2 \\quad\\Longrightarrow\\quad \\text{all large } n \\text{ excluded}", at: () => T.as, kind: "statement"},
].map((f, i) => Object.assign(f, {el: KIT.text(L, "fermat-" + f.id, "$" + f.tex + "$", {x: FX, y: [150, 240, 360, 470, 630][i], w: FW, align: "center", kind: f.kind})}));
const fNote = KIT.text(L, "fermat-note", "for a fixed $\\varepsilon$; $K$ is the constant of the $abc$ bound", {x: FX, y: 556, w: FW, align: "center", kind: "aux"});

/* 3. a timeline on a true year scale */
const Y0 = 1980, Y1 = 2027, XL = 200, XR = 1720, YB = 520;
const yx = y => XL + (y - Y0) / (Y1 - Y0) * (XR - XL);
const axis = KIT.svgEl(S, "line", {x1: XL, y1: YB, x2: XR, y2: YB, stroke: "var(--ink-muted)", "stroke-width": 2, opacity: 0});
const ticks = [1980, 1990, 2000, 2010, 2020].map(y => ({
  line: KIT.svgEl(S, "line", {x1: yx(y), y1: YB, x2: yx(y), y2: YB + 10, stroke: "var(--ink-muted)", "stroke-width": 2, opacity: 0}),
  lab: KIT.text(L, "year-" + y, String(y), {x: yx(y) - 40, y: YB + 16, w: 80, align: "center", kind: "aux"}),
}));
/* events: year (position), text, above (true) or below, label offset, when it arrives */
const EV = [
  {y: 1981, text: "Stothers 1981", up: false, dy: 70, at: () => T.moch},
  {y: 1984, text: "Mason 1984", up: false, dy: 120, at: () => T.moch},
  {y: 1985, text: "Masser–Oesterlé 1985:\nthe conjecture", up: true, dy: 150, at: () => T.moch},
  {y: 2021, text: "Mochizuki: inter-universal\nTeichmüller theory, Part III\npublished 2021", up: true, dy: 250, at: () => T.moch, right: true},
  {y: 2018, text: "Scholze–Stix 2018: dispute\na step (Part III, Corollary 3.12)", up: false, dy: 80, at: () => T.two, right: true},
  {y: 2026.95, text: "OpenAI manuscript,\nDecember 2026:\nan independent approach", up: false, dy: 200, at: () => T.dec, right: true, color: "--num-c"},
].map((e, i) => {
  const x = yx(e.y), y = e.up ? YB - e.dy : YB + e.dy;
  e.dot = KIT.svgEl(S, "circle", {cx: x, cy: YB, r: 6, fill: "var(" + (e.color || "--ink") + ")", opacity: 0});
  e.stem = KIT.svgEl(S, "line", {x1: x, y1: YB, x2: x, y2: y, stroke: "var(--ink-muted)", "stroke-width": 1.5, opacity: 0});
  const lines = e.text.split("\n").length;
  const ly = e.up ? y - lines * 40 - 4 : y + 4;
  e.lab = KIT.text(L, "event-" + i, e.text, {x: e.right ? x - 470 : x - 10, y: ly, w: 460, align: e.right ? "right" : "left", kind: "label", nowrap: false, color: e.color});
  return e;
});

const sv = (e, k) => e.setAttribute("opacity", k <= 0.001 ? 0 : k >= 0.999 ? 1 : k.toFixed(4));
window.setTime = function (t) {
  C.frame(t);
  const s1 = swap(t, T.power, OUT1 - 0.1, 0.4);
  // the correspondence: frame and heads from the start; the two matched rows on their words
  t1.forEach((r, i) => {
    const k = (i < 2 ? 1 : powerOut(t, (i === 2 ? T.degree : T.roots) - LEAD, 0.4)) * s1.oldK;
    op(r.l, k); op(r.r, k);
  });
  arrows.forEach((a, j) => op(a, powerOut(t, (j === 0 ? T.degree : T.roots) - LEAD, 0.4) * s1.oldK));
  sv(t1rule, s1.oldK);
  op(ms, s1.oldK); op(msCite, s1.oldK);
  // Fermat
  const s2 = swap(t, T.moch, 0.3, 0.4);
  F.forEach(f => op(f.el, KIT.textIn(t, f.at()) * s2.oldK * (t >= T.power ? 1 : 0)));
  op(fNote, KIT.textIn(t, T.fixed) * s2.oldK);
  // timeline
  const tk = s2.newK;
  sv(axis, tk); ticks.forEach(k => { sv(k.line, tk); op(k.lab, tk); });
  EV.forEach(e => { const k = tk * powerOut(t, e.at() - LEAD, 0.4); sv(e.dot, k); sv(e.stem, k); op(e.lab, k); });
};
window.setTime(0);
