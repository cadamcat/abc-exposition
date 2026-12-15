/* c5 · The claim and the statements. The release dates and refereeing; Theorem A (article (2)) with the tower
   cutoff drawn as a tower, and the shape of its bound in the (log rad, log c) plane (schematic: the cutoff is far
   beyond any drawing); MathDB's statement and the Lean theorem abc clause by clause (Lean text verbatim from
   lean/ComparatorChallenges/ClassicalABC.lean at 0a7d702b); coprimality on a set; the two variants. */
const {op, powerOut, powerIn, sineInOut, swap} = KIT;
const C = ABC.chapter({n: 5, title: "The claim and the statements", intro: 2.0, last: "c5b6"});
const L = C.content, S = C.svg;
const INTRO = need("c5b1", "lead", 2.25, "title card held 2 s, first picture 0.25 s before the first word");
const LEAD = 0.25;
const T = {
  released: cue("c5b1", "released"), indep: cue("c5b1", "Independent"),
  thA: beatStart("c5b2"), tower: cue("c5b2", "tower"), radical: cue("c5b2", "radical"), where: cue("c5b2", "where"),
  above: beatStart("c5b3"), since: cue("c5b3", "since"),
  clause: beatStart("c5b4"), real: cue("c5b4", "real"), pos: cue("c5b4", "positive"), cop: cue("c5b4", "coprime,"),
  plus: cue("c5b4", "plus"), rad: cue("c5b4", "radical"), fin: cue("c5b4", "finite"),
  set: beatStart("c5b5"), allows: cue("c5b5", "allows"),
  variants: beatStart("c5b6"), ours: cue("c5b6", "reading"),
};
const TABLE = need("c5b4", "Clause", 0.7, "Theorem A leaves and the two columns arrive");

/* 1. the release: two cards and the refereeing line */
const card1 = KIT.card(L, {box: "card-ms", status: "claim", title: "The $abc$ conjecture, OpenAI", lines: ["manuscript dated December 11, 2026"], x: 560, y: 250, w: 800});
const card2 = KIT.card(L, {box: "card-lean", status: "lean", title: "Lean source, openai/math", lines: ["released December 12, 2026, commit 0a7d702b"], x: 560, y: 400, w: 800});
const pending = KIT.text(L, "pending", "independent refereeing: pending", {x: 560, y: 570, w: 800, align: "center", kind: "label"});

/* 2. Theorem A */
const thA = KIT.text(L, "thA", "$c \\le \\max\\bigl\\{\\, \\operatorname{tow}_6(10^{15} N),\\ \\operatorname{rad}(abc)^{1+\\varepsilon} \\bigr\\}$", {x: 120, y: 100, w: 1680, align: "center", kind: "statement"});
const thAlab = KIT.text(L, "thA-label", "Theorem A, for every real $\\varepsilon > 0$", {x: 120, y: 184, w: 1680, align: "center", kind: "aux"});
/* the tower: six 2s, each one step up and right, with 10^15 N on top */
const TWX = 1330, TWY = 650, TSTEP = 42;
const tower = [];
for (let i = 0; i < 6; i++) tower.push(KIT.text(L, "tw-" + i, "$2$", {x: TWX + i * 44, y: TWY - i * TSTEP, kind: "label", group: "tower"}));
const towerTop = KIT.text(L, "tw-top", "$10^{15} N$", {x: TWX + 6 * 44, y: TWY - 6 * TSTEP - 4, kind: "label", group: "tower"});
const towDef = KIT.text(L, "tw-def", "$\\operatorname{tow}_0(t) = t,\\ \\operatorname{tow}_{j+1}(t) = 2^{\\operatorname{tow}_j(t)}$", {x: 1256, y: 720, w: 544, kind: "aux"});
const nDef = KIT.text(L, "n-def", "$N = 1 + \\lceil 1/\\varepsilon \\rceil$", {x: 1256, y: 770, w: 544, kind: "aux"});
/* the bound in the plane x = log rad(abc), y = log c (schematic) */
const BX = 200, BY = 290, BW = 840, BH = 490;          // axes box
const ax = KIT.svgEl(S, "path", {d: `M ${BX} ${BY} L ${BX} ${BY + BH} L ${BX + BW} ${BY + BH}`, fill: "none", stroke: "var(--ink-muted)", "stroke-width": 2, opacity: 0});
const xl = KIT.text(L, "b-x", "$\\log \\operatorname{rad}(abc)$", {x: BX + BW - 300, y: BY + BH + 12, w: 300, align: "right", kind: "aux"});
const yl = KIT.text(L, "b-y", "$\\log c$", {x: BX - 10, y: BY - 46, kind: "aux"});
const EPSD = 0.35, XC = 0.42;                          // drawn slope 1 + eps; the cutoff's height on the drawing
const cutY = BY + BH - XC * BH * 1.2;                  // y of log(cutoff)
const xs = (cutY - (BY + BH)) / -(1 + EPSD);           // where the slope line meets the cutoff height (px from BX)
const region = KIT.svgEl(S, "path", {d: `M ${BX} ${BY + BH} L ${BX} ${cutY} L ${BX + xs} ${cutY} L ${BX + (BY + BH - BY) / (1 + EPSD)} ${BY} L ${BX + BW} ${BY} L ${BX + BW} ${BY + BH} Z`,
  fill: "var(--rule)", opacity: 0});
const cutLine = KIT.svgEl(S, "line", {x1: BX, y1: cutY, x2: BX + xs, y2: cutY, stroke: "var(--num-c)", "stroke-width": 3.5, opacity: 0});
const slope = KIT.svgEl(S, "line", {x1: BX + xs, y1: cutY, x2: BX + (BH) / (1 + EPSD), y2: BY, stroke: "var(--radical)", "stroke-width": 3.5, opacity: 0});
const slopeDash = KIT.svgEl(S, "line", {x1: BX, y1: BY + BH, x2: BX + xs, y2: cutY, stroke: "var(--radical)", "stroke-width": 2, "stroke-dasharray": "9 8", opacity: 0});
const cutLab = KIT.text(L, "cut-label", "$\\log \\operatorname{tow}_6(10^{15}N)$", {x: BX + 14, y: cutY + 10, kind: "aux", group: "bound"});
const slopeLab = KIT.text(L, "slope-label", "$c = \\operatorname{rad}(abc)^{1+\\varepsilon}$", {x: BX + BH / (1 + EPSD) + 18, y: BY + 4, w: 330, kind: "aux", group: "bound"});
const allowed = KIT.text(L, "allowed", "allowed by Theorem A", {x: BX + BW - 330, y: BY + BH - 60, w: 310, align: "right", kind: "aux", group: "bound"});
region.dataset && 0;
const schem = KIT.text(L, "schematic", "schematic: the cutoff is far beyond any drawing", {x: BX, y: BY + BH + 52, kind: "aux"});
const aboveTxt = KIT.text(L, "above-cut", "above the cutoff: multiplier $1$", {x: 1256, y: 236, w: 544, kind: "label"});
const kTxt = KIT.text(L, "k-plus", "$K = \\operatorname{tow}_6(10^{15}N) + 1$ gives\n$c < K \\cdot \\operatorname{rad}(abc)^{1+\\varepsilon}$", {x: 1256, y: 286, w: 544, kind: "label", nowrap: false});

/* 3. MathDB and Lean, clause by clause */
const CX = [120, 760], CW = [600, 1040];
const hMath = KIT.text(L, "h-mathdb", "MathDB, problem 316096", {x: CX[0], y: 96, kind: "strong"});
const hLean = KIT.text(L, "h-lean", "Lean: theorem abc", {x: CX[1], y: 96, kind: "strong", color: "--status-lean"});
const ROWS = [
  ["for every real $\\varepsilon > 0$", "(ε : ℝ) (hε : 0 < ε)", () => T.real],
  ["$a, b, c$ positive integers", "0 < a ∧ 0 < b ∧ 0 < c", () => T.pos],
  ["$\\gcd(a, b) = 1$", "({a, b, c} : Set ℕ).Pairwise Nat.Coprime", () => T.cop],
  ["$a + b = c$", "a + b = c", () => T.plus],
  ["$\\operatorname{rad}(abc)^{1+\\varepsilon} < c$", "(radical <| a * b * c : ℝ)^(1 + ε) < c", () => T.rad],
  ["only finitely many such triples", "{(a, b, c) : ℕ × ℕ × ℕ | … }.Finite", () => T.fin],
];
const RY0 = 170, RH = 82;
const rows = ROWS.map(([w, code, at], i) => {
  const y = RY0 + i * RH;
  const bgL = KIT.svgEl(S, "rect", {x: CX[0], y, width: CW[0] + 16, height: RH - 10, rx: 6, fill: "var(--paper-raised)", opacity: 0});
  const bgR = KIT.svgEl(S, "rect", {x: CX[1], y, width: CW[1], height: RH - 10, rx: 6, fill: "var(--paper-raised)", opacity: 0});
  const bar = KIT.svgEl(S, "rect", {x: CX[1], y, width: 5, height: RH - 10, fill: "var(--status-lean)", opacity: 0});
  const left = KIT.text(L, "m-" + i, w, {x: CX[0] + 18, y: y + 16, kind: "label"});
  const right = document.createElement("div");
  right.className = "stage-abs";
  right.dataset.box = "l-" + i;
  right.dataset.words = "skip";
  Object.assign(right.style, {left: (CX[1] + 22) + "px", top: (y + 14) + "px", width: (CW[1] - 30) + "px", opacity: "0"});
  right.appendChild(renderLeanLine(code));
  L.appendChild(right);
  return {bgL, bgR, bar, left, right, at};
});
const setNote = KIT.text(L, "set-note", "in Lean: $\\{1, 1, 2\\} = \\{1, 2\\}$, so $(1, 1, 2)$ is allowed; its radical is $2$", {x: 120, y: 690, w: 1680, kind: "label"});
const setWhy = KIT.text(L, "set-why", "in a positive sum, coprimality on the set is the same as $\\gcd(a, b) = 1$", {x: 120, y: 742, w: 1680, kind: "aux"});
const var1 = KIT.text(L, "var-1", "abc.variants.lt_constant_mul: $\\exists K$, $c < K \\cdot \\operatorname{rad}(abc)^{1+\\varepsilon}$", {x: 120, y: 690, w: 1680, kind: "label"});
const var2 = KIT.text(L, "var-2", "abc.variants.quality: finitely many with $q > 1 + \\varepsilon$", {x: 120, y: 742, w: 1680, kind: "label"});
const ours = KIT.text(L, "ours", "our comparison, by reading the source", {x: 120, y: 800, kind: "aux"});

const sv = (e, k) => e.setAttribute("opacity", k <= 0.001 ? 0 : k >= 0.999 ? 1 : k.toFixed(4));
window.setTime = function (t) {
  C.frame(t);
  const s1 = swap(t, T.thA, 0.3, 0.4), s2 = swap(t, T.clause, 0.3, TABLE - 0.3);
  card1.setK(s1.oldK);
  card2.setK(powerOut(t, T.released - LEAD, 0.4) * s1.oldK);
  op(pending, KIT.textIn(t, T.indep) * s1.oldK);
  // Theorem A
  const a = s1.newK * s2.oldK;
  op(thA, a); op(thAlab, a);
  const tw = powerOut(t, T.tower - LEAD, 0.4) * s2.oldK;
  tower.forEach((e, i) => op(e, powerOut(t, T.tower - LEAD + 0.12 * i, 0.3) * s2.oldK));
  op(towerTop, powerOut(t, T.tower - LEAD + 0.75, 0.3) * s2.oldK);
  op(towDef, tw); op(nDef, KIT.textIn(t, T.where) * s2.oldK);
  const b = a;
  [ax].forEach(e => sv(e, b)); op(xl, b); op(yl, b); op(schem, b);
  const cut = powerOut(t, T.tower - LEAD, 0.4) * s2.oldK, sl = powerOut(t, T.radical - LEAD, 0.4) * s2.oldK;
  sv(cutLine, cut); op(cutLab, cut); sv(slope, sl); sv(slopeDash, sl); op(slopeLab, sl);
  const ab = powerOut(t, T.above - LEAD, 0.4) * s2.oldK;
  sv(region, ab * 0.7); op(allowed, ab); op(aboveTxt, ab);
  op(kTxt, KIT.textIn(t, T.since) * s2.oldK);
  // clause by clause
  const c = s2.newK;
  op(hMath, c); op(hLean, c);
  rows.forEach(r => {
    const k = c * powerOut(t, r.at() - LEAD, 0.4);
    sv(r.bgL, k); sv(r.bgR, k); sv(r.bar, k); op(r.left, k); op(r.right, k);
  });
  const s3 = swap(t, T.variants, 0.3, 0.4);
  op(setNote, KIT.textIn(t, T.allows) * s3.oldK);
  op(setWhy, KIT.textIn(t, T.set) * s3.oldK);
  op(var1, s3.newK); op(var2, s3.newK); op(ours, KIT.textIn(t, T.ours));
};
window.setTime(0);
