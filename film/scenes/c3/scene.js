/* c3 · The conjecture. The multiplier form, built clause by clause; then the family a = 1, c = 3^(2^j), b = c - 1
   (MathDB's example, the article's Section 1) as an exact table for j = 1..5: 2^(j+2) divides b, and
   c / rad(abc) >= 2^(j+1)/3. Values computed exactly by film/data/abc_data.py. */
const {op, powerOut, powerIn, sineInOut, swap} = KIT;
const C = ABC.chapter({n: 3, title: "The conjecture", last: "c3b3"});
const L = C.content, S = C.svg;
const INTRO = need("c3b1", "lead", 2.25, "chapter title shown 2 s over the first picture, first word 0.25 s later");
const LEAD = 0.25;
const T = {
  every: cue("c3b1", "every"), K: cue("c3b1", "K"), triple: cue("c3b1", "triple."), effective: cue("c3b1", "effective."),
  fails: beatStart("c3b2"), take: cue("c3b2", "Take"),
  squaring: beatStart("c3b3"), so: cue("c3b3", "So"), extra: cue("c3b3", "extra"),
};
const FLIP = need("c3b2", "fails,", 0.6, "the statement gives way to the exponent-1 inequality");

/* 1. the multiplier form, centred; three lines arrive with their clauses */
const q1 = KIT.text(L, "quant", "for every real $\\varepsilon > 0$ there is a constant $K$ with", {x: 260, y: 330, w: 1400, align: "center", kind: "label"});
const f1 = KIT.text(L, "bound", "$c < K \\cdot \\operatorname{rad}(abc)^{1+\\varepsilon}$", {x: 260, y: 410, w: 1400, align: "center", kind: "statement"});
const q2 = KIT.text(L, "all", "for every triple: positive $a + b = c$, no prime shared by $a$ and $b$", {x: 260, y: 520, w: 1400, align: "center", kind: "label"});
const q3 = KIT.text(L, "ineffective", "the constant $K$ need not be effective", {x: 260, y: 600, w: 1400, align: "center", kind: "aux"});

/* 2. exponent 1, and the family */
const f0 = KIT.text(L, "exp1", "exponent $1$: $c < K \\cdot \\operatorname{rad}(abc)$ fails for every fixed $K$", {x: 120, y: 96, w: 1680, align: "center", kind: "label"});
const fam = KIT.text(L, "family", "$a = 1,\\quad c = 3^{2^j},\\quad b = c - 1$", {x: 120, y: 156, w: 1680, align: "center", kind: "statement"});

/* the table: j, c, b factored, rad(abc), c / rad(abc), 2^(j+1)/3 */
const COLX = [140, 230, 620, 1110, 1430, 1640], COLW = [70, 370, 470, 300, 190, 160];
const HEAD = ["$j$", "$c$", "$b = c - 1$", "$\\operatorname{rad}(abc)$", "$c / \\operatorname{rad}(abc)$", "$2^{j+1}/3$"];
const ROWS = [
  ["1", "9", "\\boxed{2^3}\\,", "6", "1.50", "4/3"],
  ["2", "81", "\\boxed{2^4} \\cdot 5", "30", "2.70", "8/3"],
  ["3", "6\\,561", "\\boxed{2^5} \\cdot 5 \\cdot 41", "1\\,230", "5.33", "16/3"],
  ["4", "43\\,046\\,721", "\\boxed{2^6} \\cdot 5 \\cdot 17 \\cdot 41 \\cdot 193", "4\\,035\\,630", "10.67", "32/3"],
  ["5", "1\\,853\\,020\\,188\\,851\\,841", "\\boxed{2^7} \\cdot 5 \\cdot 17 \\cdot 41 \\cdot 193 \\cdot 21\\,523\\,361", "86\\,860\\,321\\,352\\,430", "21.33", "64/3"],
];
const HY = 262, RY = 330, RH = 78;
const heads = HEAD.map((h, i) => KIT.text(L, "head-" + i, h, {x: COLX[i], y: HY, w: COLW[i], align: i === 0 ? "left" : "right", kind: "aux"}));
const rule = KIT.svgEl(S, "line", {x1: 130, y1: HY + 50, x2: 1800, y2: HY + 50, stroke: "var(--ink-muted)", "stroke-width": 1.5, opacity: 0});
const COLOR = [null, "--num-c", "--num-b", "--radical", null, null];
const cells = ROWS.map((row, r) => row.map((v, i) => {
  // the boxed power of 2 is drawn without its box until "Repeated squaring"; two renderings cross-fade
  const plain = v.replace(/\\boxed\{([^}]*)\}/, "$1");
  const el = KIT.text(L, "cell-" + r + "-" + i, "$" + plain + "$", {x: COLX[i], y: RY + r * RH, w: COLW[i], align: i === 0 ? "left" : "right", kind: "label", color: COLOR[i]});
  let boxed = null;
  if (i === 2) boxed = KIT.text(L, "cellbox-" + r, "$" + v.replace(/\\boxed\{([^}]*)\}/, "\\boxed{$1}") + "$", {x: COLX[i], y: RY + r * RH, w: COLW[i], align: "right", kind: "label", color: COLOR[i], group: "b-" + r});
  if (i === 2) el.dataset.group = "b-" + r;
  return {el, boxed};
}));
const pow2 = KIT.text(L, "pow2", "repeated squaring: $2^{j+2}$ divides $b$", {x: 640, y: RY + 5 * RH + 40, w: 470, align: "right", kind: "aux"});
const grows = KIT.text(L, "grows", "$c/\\operatorname{rad}(abc) \\ge 2^{j+1}/3$: no fixed $K$ works", {x: 1110, y: RY + 5 * RH + 40, w: 690, align: "right", kind: "aux"});
const ess = KIT.text(L, "essential", "the extra power $\\varepsilon$ is essential", {x: 120, y: RY + 5 * RH + 100, w: 1680, align: "center", kind: "label"});

const sv = (e, k) => e.setAttribute("opacity", k <= 0.001 ? 0 : k >= 0.999 ? 1 : k.toFixed(4));
window.setTime = function (t) {
  C.frame(t);
  const s = swap(t, T.take - 0.05, 0.3, 0.4);       // the statement stays until the counterexample is named
  const f0k = powerOut(t, T.fails - LEAD, FLIP - 0.05);
  op(q1, s.oldK);                                   // the first picture is the statement, held under the title
  op(f1, s.oldK);
  op(q2, KIT.textIn(t, T.triple) * s.oldK);
  op(q3, KIT.textIn(t, T.effective) * s.oldK);
  op(f0, f0k);
  const fk = KIT.textIn(t, T.take);
  op(fam, fk);
  heads.forEach((h, i) => op(h, i < 4 || i === 4 ? fk : KIT.textIn(t, T.so)));
  op(heads[5], KIT.textIn(t, T.so));
  sv(rule, fk);
  const box = powerOut(t, T.squaring - LEAD, 0.4);
  cells.forEach((row, r) => row.forEach((c, i) => {
    const k = i === 5 ? KIT.textIn(t, T.so) : powerOut(t, T.take + 1.0 + 0.3 * r, 0.4);
    if (c.boxed) { op(c.el, k * (1 - box)); op(c.boxed, k * box); } else op(c.el, k);
  }));
  op(pow2, box);
  op(grows, KIT.textIn(t, T.so));
  op(ess, KIT.textIn(t, T.extra));
};
window.setTime(0);
