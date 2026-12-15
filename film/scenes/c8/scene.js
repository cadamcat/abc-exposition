/* c8 · The least multiplier (article §5.3). The ratio rho = c / rad(abc)^(1+eps), drawn for eps = 1/2: every triple
   with rho > 0.41 and c <= 20 000 is a dot (all hits plus (1,1,2); any other triple has c <= rad(abc), rad(abc) >= 6
   and so rho <= 6^(-1/2) < 0.41), plus the record; the benchmark 2^(-eps); the bound B far to the right (schematic);
   the exact comparison of rho^v = c^v / rad^(u+v) by cross multiplication; then the map's effective route. */
const {op, powerOut, powerIn, sineInOut, swap} = KIT;
const C = ABC.chapter({n: 8, title: "The least multiplier", last: "c8b4"});
const L = C.content, S = C.svg;
const D = window.ABC_DATA;
const INTRO = need("c8b1", "lead", 2.25, "chapter title shown 2 s over the first picture, first word 0.25 s later");
const LEAD = 0.25;
const T = {
  ratio: cue("c8b1", "ratio:"), triple: cue("c8b1", "The"),
  thA: beatStart("c8b2"), so: cue("c8b2", "So"),
  uv: beatStart("c8b3"), cross: cue("c8b3", "cross"),
  cutoff: beatStart("c8b4"), attributes: cue("c8b4", "attributes"),
};
const MAPIN = need("c8b4", "manuscript", 0.7, "the plot gives way to the dependency map");
const sv = (e, k) => e.setAttribute("opacity", k <= 0.001 ? 0 : k >= 0.999 ? 1 : k.toFixed(4));

/* plot: x = log10 c in [0, 7.2] (as in chapter 2), y = log10 rho in [-1.3, 0.8] */
const EPS = 0.5;
const ch = KIT.chart(L, S, {box: "rho", x: 240, y: 150, w: 880, h: 460, xr: [0, 7.2], yr: [-0.6, 0.7],
  xTicks: [0, 2, 4, 6].map(v => ({v, text: v === 0 ? "1" : "10^{" + v + "}", tex: true})),
  yTicks: [{v: Math.log10(0.3), text: "0.3"}, {v: 0, text: "1"}, {v: Math.log10(3), text: "3"}]});
const xl = KIT.text(L, "rho-x", "$c$, log scale", {x: 1132, y: 594, kind: "aux"});
const yl = KIT.text(L, "rho-y", "ratio $\\rho$, log scale, drawn for $\\varepsilon = 1/2$", {x: 220, y: 96, kind: "aux"});
const pts = D.hits.map(([a, b, c, r]) => [c, c / Math.pow(r, 1 + EPS)]).filter(p => p[1] > 0.41);
const dots = KIT.svgEl(S, "g", {opacity: 0});
pts.forEach(([c, rho]) => KIT.svgEl(dots, "circle", {cx: ch.X(Math.log10(c)), cy: ch.Y(Math.log10(rho)), r: 4, fill: "var(--hit)"}));
const lowNote = KIT.text(L, "low-note", "dots: every triple with $c \\le 20\\,000$ and $\\rho > 0.41$; our computation", {x: 240, y: 670, kind: "aux"});
const R = D.ledger;
const rec = KIT.svgEl(S, "circle", {cx: ch.X(Math.log10(R.c)), cy: ch.Y(Math.log10(R.c / Math.pow(R.rad, 1 + EPS))), r: 6, fill: "var(--num-c)", opacity: 0});
const recLab = KIT.text(L, "rec", "$2 + 3^{10}\\cdot 109 = 23^5$", {x: ch.X(Math.log10(R.c)) - 360, y: ch.Y(Math.log10(R.c / Math.pow(R.rad, 1 + EPS))) - 18, w: 340, align: "right", kind: "aux", group: "rho"});
const one = KIT.svgEl(S, "circle", {cx: ch.X(Math.log10(2)), cy: ch.Y(-EPS * Math.log10(2)), r: 7, fill: "none", stroke: "var(--ink)", "stroke-width": 3, opacity: 0});
const bench = KIT.svgEl(S, "line", {x1: 240, y1: ch.Y(-EPS * Math.log10(2)), x2: 1120, y2: ch.Y(-EPS * Math.log10(2)), stroke: "var(--ink)", "stroke-width": 2, "stroke-dasharray": "10 7", opacity: 0});
const benchLab = KIT.text(L, "bench", "$2^{-\\varepsilon}$, the ratio of $(1, 1, 2)$", {x: 640, y: ch.Y(-EPS * Math.log10(2)) + 8, w: 480, align: "right", kind: "aux", group: "rho"});
const beyond = KIT.text(L, "beyond", "beyond $B$: every ratio below $2^{-\\varepsilon}$ $\\longrightarrow$", {x: 730, y: ch.Y(0.2), w: 390, align: "right", kind: "aux", group: "rho"});
const beyondNote = KIT.text(L, "beyond-note", "$B$ lies far off this drawing", {x: 730, y: ch.Y(0.2) + 32, w: 390, align: "right", kind: "aux", group: "rho"});

/* rail */
const rho = KIT.text(L, "rho-def", "$\\rho = \\dfrac{c}{\\operatorname{rad}(abc)^{1+\\varepsilon}}$", {x: 1256, y: 110, kind: "statement"});
const r112 = KIT.text(L, "rho-112", "$(1, 1, 2)$: $\\rho = 2/2^{1+\\varepsilon} = 2^{-\\varepsilon}$", {x: 1256, y: 250, w: 544, kind: "label"});
const bDef = KIT.text(L, "b-def", "Theorem A at $\\varepsilon/2$, with $B = \\max\\{\\operatorname{tow}_6(10^{15}(1 + \\lceil 2/\\varepsilon \\rceil)),\\ 2^{\\lceil 2+\\varepsilon \\rceil}\\}$", {x: 240, y: 724, w: 900, kind: "aux"});
const maxTxt = KIT.text(L, "max", "the largest ratio occurs\nwith $2 \\le c \\le B$", {x: 1256, y: 330, w: 544, kind: "label", nowrap: false});
const uv = KIT.text(L, "uv", "$\\varepsilon = u/v$: $\\rho^v = c^v / \\operatorname{rad}(abc)^{u+v}$", {x: 1256, y: 450, w: 544, kind: "label"});
const ex1 = KIT.text(L, "ex1", "$\\varepsilon = 1/2$: $(3, 125, 128)$ gives $128^2/30^3 = 16384/27000$", {x: 240, y: 772, w: 900, kind: "aux"});
const ex2 = KIT.text(L, "ex2", "against $(1,1,2)$, $2^2/2^3 = 4/8$: $16384 \\cdot 8 > 4 \\cdot 27000$", {x: 240, y: 816, w: 900, kind: "aux"});
const term = KIT.text(L, "term", "a finite search; its bound is far beyond any computation", {x: 1256, y: 660, w: 544, kind: "label", nowrap: false});

/* the map: the effective route */
const M = ABC.map(L, S);
const ALL = ["list", "probes", "witt", "oneprobe", "target", "obstruction", "tensor", "compare", "count", "threshold", "optimum"];
const attr = KIT.text(L, "attr", "the explicit cutoff: the companion manuscript on Vojta's conjecture, Appendix A", {x: 150, y: 800, w: 1000, kind: "label"});

window.setTime = function (t) {
  C.frame(t);
  const s = swap(t, T.attributes, 0.3, MAPIN - 0.3);
  const a = s.oldK;
  ch.setK(a); op(xl, a); op(yl, a); sv(dots, a); op(lowNote, a); sv(rec, a); op(recLab, a);
  op(rho, a * powerOut(t, T.ratio - LEAD, 0.4));
  const b = a * KIT.textIn(t, T.triple);
  sv(one, b); sv(bench, b); op(benchLab, b); op(r112, b);
  const th = a * KIT.textIn(t, T.thA);
  op(bDef, th); op(beyond, th); op(beyondNote, th);
  op(maxTxt, a * KIT.textIn(t, T.so));
  const u = a * KIT.textIn(t, T.uv);
  op(uv, u); op(ex1, u); op(ex2, a * KIT.textIn(t, T.cross));
  op(term, a * KIT.textIn(t, T.cutoff));
  const m = s.newK;
  const st = {note: m};
  ALL.forEach(id => st[id] = m);
  M.set(st, ["target", "oneprobe", "compare", "threshold", "optimum"]);
  op(attr, m);
};
window.setTime(0);
