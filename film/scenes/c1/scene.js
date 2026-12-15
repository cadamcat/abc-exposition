/* c1 · Three numbers. 3 + 125 = 128 as prime tiles; the radical takes each prime once (2 · 3 · 5 = 30);
   c and the radical as bars on one scale; the question of Masser and Oesterlé. All numbers exact. */
const {op, powerOut, powerIn, sineInOut, swap} = KIT;
const C = ABC.chapter({n: 1, title: "Three numbers", last: "c1b3"});
const L = C.content;

const T = {
  two: cue("c1b2", "2,"), three: cue("c1b2", "3"), five: cue("c1b2", "5,"),
  radical: cue("c1b2", "radical,"), thirty: cue("c1b2", "30."), yet: cue("c1b2", "Yet"),
  q: beatStart("c1b3"), when: cue("c1b3", "when"),
};
const MOVE = need("c1b2", "5,", 0.75, "the prime 5 moves into the radical row");
const LEAD = 0.25;   // a picture element arrives this long before the word that names it (MOTION N1)

/* the sum, one numeral per column; x is the column centre */
const COLS = [
  {n: "3", x: 300, prime: "3", count: 1, token: "--num-a", fac: "3", letter: "a"},
  {n: "125", x: 640, prime: "5", count: 3, token: "--num-b", fac: "5^3", letter: "b"},
  {n: "128", x: 980, prime: "2", count: 7, token: "--num-c", fac: "2^7", letter: "c"},
];
const NUM_Y = 104, FAC_Y = 186, TILE_Y = 250, TILE = 56, STEP = 64;
COLS.forEach((c, i) => {
  c.num = KIT.text(L, "num-" + c.n, "$" + c.n + "$", {x: c.x - 110, y: NUM_Y, w: 220, align: "center", kind: "statement", color: c.token});
  c.facEl = KIT.text(L, "fac-" + c.n, "$" + c.fac + "$", {x: c.x - 80, y: FAC_Y, w: 160, align: "center", kind: "label"});
  c.letterEl = KIT.text(L, "letter-" + c.n, "$" + c.letter + "$", {x: c.x - 80, y: FAC_Y, w: 160, align: "center", kind: "label", color: c.token});
  c.tiles = [];
  for (let k = 0; k < c.count; k++) c.tiles.push(ABC.tile(L, "tile-" + c.n + "-" + k, c.x - TILE / 2, TILE_Y + k * STEP, TILE, c.prime, c.token));
});
const plus = KIT.text(L, "plus", "$+$", {x: 430, y: NUM_Y, w: 80, align: "center", kind: "statement"});
const eq = KIT.text(L, "equals", "$=$", {x: 770, y: NUM_Y, w: 80, align: "center", kind: "statement"});

/* the radical row: one tile of each prime, in the order 2, 3, 5 */
const ROW_Y = 744;
const radLabel = KIT.text(L, "rad-label", "$\\operatorname{rad}(abc) =$", {x: 130, y: ROW_Y + 8, kind: "label", color: "--radical"});
const SLOT = {"2": 330, "3": 438, "5": 546};
const movers = [COLS[2], COLS[0], COLS[1]].map(c => {
  const el = ABC.tile(L, "rad-tile-" + c.prime, c.x - TILE / 2, TILE_Y, TILE, c.prime, c.token);
  return {el, c, dx: SLOT[c.prime] - (c.x - TILE / 2), dy: ROW_Y - TILE_Y};
});
const dot1 = KIT.text(L, "dot-1", "$\\cdot$", {x: 392, y: ROW_Y + 8, w: 40, align: "center", kind: "label"});
const dot2 = KIT.text(L, "dot-2", "$\\cdot$", {x: 500, y: ROW_Y + 8, w: 40, align: "center", kind: "label"});
const thirty = KIT.text(L, "rad-30", "$= 30$", {x: 616, y: ROW_Y + 8, kind: "label", color: "--radical"});

/* a, b, c and the radical as bars on one linear scale: 400/128 px per unit, base y 800 */
const PX = 400 / 128, BASE = 800, BW = 96, BGAP = 40, BX = 1276;
const BARS = [
  {v: 3, token: "--num-a"}, {v: 125, token: "--num-b"}, {v: 128, token: "--num-c"}, {v: 30, token: "--radical"},
].map((b, i) => {
  const x = BX + i * (BW + BGAP);
  b.x = x;
  b.rect = KIT.svgEl(C.svg, "rect", {x, y: BASE - b.v * PX, width: BW, height: b.v * PX, fill: "var(" + b.token + ")", opacity: 0});
  b.label = KIT.text(L, "bar-" + b.v, "$" + b.v + "$", {x: x - 12, y: BASE + 12, w: BW + 24, align: "center", kind: "label", color: b.token});
  return b;
});
const axis = KIT.svgEl(C.svg, "line", {x1: BX - 20, y1: BASE, x2: BX + 4 * BW + 3 * BGAP + 20, y2: BASE, stroke: "var(--ink-muted)", "stroke-width": 2, opacity: 0});
/* the radical's height carried across to the bar of c */
const guide = KIT.svgEl(C.svg, "line", {x1: BARS[2].x, y1: BASE - 30 * PX, x2: BARS[3].x + BW, y2: BASE - 30 * PX, stroke: "var(--radical)", "stroke-width": 2, "stroke-dasharray": "8 6", opacity: 0});

/* the question */
const question = KIT.text(L, "question", "How much larger can $c$ be\nthan $\\operatorname{rad}(abc)$?", {x: 1256, y: 96, w: 544, kind: "label", nowrap: false});
const credit = KIT.text(L, "credit", "Masser–Oesterlé, 1985", {x: 1256, y: 196, kind: "aux"});
const given = KIT.text(L, "given", "$a + b = c$, no prime shared by $a$ and $b$", {x: 1256, y: 234, w: 544, kind: "aux", nowrap: false});

window.setTime = function (t) {
  C.frame(t);
  // the sum is there from the first frame
  COLS.forEach(c => { op(c.num, 1); c.tiles.forEach(el => op(el, 1)); });
  op(plus, 1); op(eq, 1);
  // factorizations arrive with the sentence about prime factors; they give way to the letters a, b, c
  const sw = swap(t, T.when - LEAD);
  COLS.forEach(c => {
    op(c.facEl, KIT.textIn(t, cue("c1b1", "prime")) * sw.oldK);
    op(c.letterEl, sw.newK);
  });
  // one tile of each prime moves into the radical row, on its spoken number
  const at = {"2": T.two, "3": T.three, "5": T.five};
  movers.forEach(m => {
    const s = at[m.c.prime] - LEAD;
    const k = sineInOut(t, s, MOVE - LEAD);
    ABC.place(m.el, m.dx * k, m.dy * k, t < s ? 0 : 1);
  });
  op(radLabel, powerOut(t, T.radical - LEAD, 0.4));
  const dots = powerOut(t, T.three - LEAD + 0.6, 0.3);
  op(dot1, dots); op(dot2, powerOut(t, T.five - LEAD + 0.6, 0.3));
  op(thirty, powerOut(t, T.thirty - LEAD, 0.4));
  // bars on one scale: a, b, c from the first frame; the radical with its value; its height carried to c with "Yet"
  const sv = (e, k) => e.setAttribute("opacity", k <= 0.001 ? 0 : k >= 0.999 ? 1 : k.toFixed(4));
  sv(axis, 1);
  BARS.forEach((b, i) => { const k = i < 3 ? 1 : powerOut(t, T.thirty - LEAD, 0.4); sv(b.rect, k); op(b.label, k); });
  sv(guide, powerOut(t, T.yet - LEAD, 0.4));
  // the question, by sentence
  op(question, KIT.textIn(t, T.q));
  op(credit, KIT.textIn(t, T.q));
  op(given, powerOut(t, T.when - LEAD, 0.4));
};
window.setTime(0);
