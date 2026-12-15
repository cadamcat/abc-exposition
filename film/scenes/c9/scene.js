/* c9 · What the Lean source checks (article §6). The declaration chain of the three statements in
   lean/OAI/NumberTheory/ABC/Main.lean at 0a7d702b; Comparator: challenge templates, solution module, the axiom
   allowlist; what this exposition did and did not do; the effective configuration; then the end card. */
const {op, powerOut, powerIn, sineInOut, swap} = KIT;
const C = ABC.chapter({n: 9, title: "What the Lean source checks", intro: 2.0, last: "c9b5"});
const L = C.content, S = C.svg;
const INTRO = need("c9b1", "lead", 2.25, "title card held 2 s, first picture 0.25 s before the first word");
const END = need("c9b5", "tail", 7.6, "closing lines held 1 s, picture leaves in 0.8 s, end card shown 5.8 s under the music");
const LEAD = 0.25;
const T = {
  bodies: cue("c9b1", "bodies."), applies: cue("c9b1", "applies"), other: cue("c9b1", "other"),
  comp: beatStart("c9b2"), compares: cue("c9b2", "compares"), axioms: cue("c9b2", "axioms."),
  read: beatStart("c9b3"), indep: cue("c9b3", "Independent"),
  eff: beatStart("c9b4"), their: cue("c9b4", "Their"), supplies: cue("c9b4", "supplies"),
  so: beatStart("c9b5"), later: cue("c9b5", "later"),
};
T.leave = beatEnd("c9b5") + 1.0;
T.card = T.leave + 0.8;
const sv = (e, k) => e.setAttribute("opacity", k <= 0.001 ? 0 : k >= 0.999 ? 1 : k.toFixed(4));

/* a box with a Lean name (code) and a short gloss */
function decl(name, code, gloss, x, y, w, h, plain) {
  const r = KIT.svgEl(S, "rect", {x, y, width: w, height: h, rx: 6, fill: "var(--paper-raised)", opacity: 0});
  const bar = KIT.svgEl(S, "rect", {x, y, width: 5, height: h, fill: "var(--status-lean)", opacity: 0});
  const c = document.createElement("div");
  c.className = "stage-abs"; c.dataset.box = "decl-" + name; c.dataset.words = "skip";
  Object.assign(c.style, {left: (x + 22) + "px", top: (y + 12) + "px", width: (w - 34) + "px", opacity: "0"});
  if (plain) { c.className = "stage-abs t-label"; c.dataset.words = ""; c.textContent = code; } else c.appendChild(renderLeanLine(code));
  L.appendChild(c);
  const g = gloss ? KIT.text(L, "gloss-" + name, gloss, {x: x + 22, y: y + 58, w: w - 34, kind: "aux"}) : null;
  return {set(k) { sv(r, k); sv(bar, k); op(c, k); if (g) op(g, k); }};
}
function arrow(x1, y1, x2, y2) {
  const g = KIT.svgEl(S, "g", {opacity: 0});
  KIT.svgEl(g, "line", {x1, y1, x2, y2, stroke: "var(--ink-muted)", "stroke-width": 2});
  const a = Math.atan2(y2 - y1, x2 - x1), s = 10;
  KIT.svgEl(g, "path", {d: `M ${x2} ${y2} L ${x2 - s * Math.cos(a - 0.45)} ${y2 - s * Math.sin(a - 0.45)} L ${x2 - s * Math.cos(a + 0.45)} ${y2 - s * Math.sin(a + 0.45)} Z`, fill: "var(--ink-muted)"});
  return {set(k) { sv(g, k); }};
}

/* 1. the chain (arrows point from what is used to what uses it) */
const W = 520, H = 100;
const dUni = decl("uniform", "abc.variants.lt_constant_mul", "multiplier form, Main.lean:46–57", 660, 340, 600, H);
const dAbc = decl("abc", "abc", "finiteness form, at ε/2", 1300, 220, 500, H);
const dQual = decl("quality", "abc.variants.quality", "quality form, a subset of the exceptions", 1300, 460, 500, H);
const dRed = decl("reduction", "Rational.reduction", "list reduction and height deduction", 120, 220, 500, H);
const dFin = decl("fin", "finite_obstruction", "Assembly.reduction of Cost.no_transport", 120, 460, 500, H);
const a1 = arrow(626, 270, 656, 370), a2 = arrow(626, 510, 656, 410), a3 = arrow(1266, 370, 1296, 280), a4 = arrow(1266, 410, 1296, 500);
const asm = KIT.text(L, "assembly", "assembled from polarization, decoding and transport", {x: 120, y: 580, w: 520, kind: "aux", nowrap: false});
const read = KIT.text(L, "read-note", "proof bodies in the pinned source, commit 0a7d702b; read, not rebuilt", {x: 120, y: 690, w: 1680, align: "center", kind: "label"});

/* 2. Comparator */
const ch1 = KIT.card(L, {box: "challenge", status: "interp", title: "challenge: ClassicalABC.lean", lines: ["statement templates, placeholder bodies"], x: 120, y: 220, w: 560});
const ch2 = KIT.card(L, {box: "solution", status: "lean", title: "solution: OAI.NumberTheory.ABC.Main", lines: ["proof bodies, same theorem names"], x: 120, y: 400, w: 560});
const cmp = KIT.card(L, {box: "comparator", status: "interp", title: "Comparator: the acceptance check", lines: ["ClassicalABC.json: the three named results"], x: 820, y: 310, w: 560});
const b1 = arrow(690, 270, 810, 340), b2 = arrow(690, 450, 810, 380);
const axTitle = KIT.text(L, "ax-title", "axiom allowlist", {x: 1460, y: 230, kind: "label"});
const AX = ["propext", "Quot.sound", "Classical.choice"].map((n, i) => {
  const d = document.createElement("div");
  d.className = "stage-abs"; d.dataset.box = "ax-" + i; d.dataset.words = "skip";
  Object.assign(d.style, {left: "1460px", top: (290 + i * 60) + "px", opacity: "0"});
  d.appendChild(renderLeanLine(n));
  L.appendChild(d);
  return d;
});
const noDef = KIT.text(L, "no-def", "no separate definition checks; the optional Nanoda check is off", {x: 820, y: 560, w: 980, kind: "aux"});

/* 3. what this exposition did and did not do */
const led = [
  KIT.card(L, {box: "led-read", status: "lean", title: "statements and proof bodies: read by us", lines: ["a textual reading of the pinned source"], x: 410, y: 200, w: 1100}),
  KIT.card(L, {box: "led-build", status: "interp", title: "build and Comparator run: not yet done by us", lines: ["a later version will report them"], x: 410, y: 360, w: 1100}),
  KIT.card(L, {box: "led-ref", status: "claim", title: "independent refereeing of the manuscripts: pending", lines: ["OpenAI authored the manuscripts and the Lean source"], x: 410, y: 520, w: 1100}),
];

/* 4. the effective configuration */
const eTitle = KIT.text(L, "eff-title", "EffectiveABC.json, solution OAI.NumberTheory.ABC.Effective.Main", {x: 120, y: 150, w: 1680, align: "center", kind: "label"});
const dLog = decl("logb", "log_radical_bound", "supplied by the effective solution", 120, 380, 640, H);
const dEff = decl("eff", "upper-tail estimate", "takes the bound as a hypothesis", 1100, 240, 640, H, true);
const dOpt = decl("opt", "least-multiplier theorem", "takes the bound as a hypothesis", 1100, 380, 640, H, true);
const dSrch = decl("srch", "global maximizers in the search", "takes the bound as a hypothesis", 1100, 520, 640, H, true);
const e1 = arrow(770, 410, 1090, 290), e2 = arrow(770, 430, 1090, 430), e3 = arrow(770, 450, 1090, 570);
const effNote = KIT.text(L, "eff-note", "Effective/Main.lean, OptimalMultiplier.lean, Search.lean", {x: 120, y: 680, w: 1680, align: "center", kind: "aux"});

/* 5. closing */
const close1 = KIT.text(L, "close-1", "a claimed proof in a manuscript, refereeing pending", {x: 120, y: 330, w: 1680, align: "center", kind: "statement"});
const close2 = KIT.text(L, "close-2", "a Lean source whose statements match MathDB on our reading", {x: 120, y: 430, w: 1680, align: "center", kind: "statement"});
const close3 = KIT.text(L, "close-3", "our build and Comparator check: in a later version", {x: 120, y: 540, w: 1680, align: "center", kind: "label"});

/* end card */
const REFS = [
  ["J. Oesterlé, Séminaire Bourbaki 694, Astérisque 161–162, 1988", "label"],
  ["W. W. Stothers 1981 · R. C. Mason 1984", "label"],
  ["S. Mochizuki, Inter-universal Teichmüller theory III, PRIMS 57, 2021", "label"],
  ["P. Scholze, J. Stix, Why abc is still a conjecture, 2018", "label"],
  ["OpenAI, The abc conjecture, manuscript, December 11, 2026", "label"],
  ["OpenAI, Vojta's conjecture and strong Bombieri–Lang, manuscript, 2026", "label"],
  ["OpenAI, Lean formalizations, openai/math, commit 0a7d702b", "label"],
  ["Lean statements shown under Apache-2.0, modified from The Formal Conjectures Authors", "aux"],
  ["MathDB, problem 316096", "label"],
  ["Full list with locators: the accompanying article.", "aux"],
];
const card = [];
card.push(KIT.text(L, "end-head", "References", {x: 240, y: 110, kind: "strong"}));
REFS.forEach(([r, kind], i) => card.push(KIT.text(L, "end-ref-" + i, r, {x: 240 + (i === 7 ? 32 : 0), y: 170 + i * 48 + (i === 9 ? 12 : 0), kind})));
card.push(KIT.text(L, "end-ai-1", "Prepared by Yao Xu with AI assistance;", {x: 240, y: 720, kind: "label"}));
card.push(KIT.text(L, "end-ai-2", "the narration voice is synthesized with an open-source speech model.", {x: 240, y: 764, kind: "label"}));

window.setTime = function (t) {
  const k = C.frame(t);
  const s1 = swap(t, T.comp, 0.3, 0.4), s2 = swap(t, T.read, 0.3, 0.4), s3 = swap(t, T.eff, 0.3, 0.4), s4 = swap(t, T.so, 0.3, 0.4);
  // 1. chain
  const c1 = s1.oldK;
  dUni.set(c1); dAbc.set(c1 * KIT.textIn(t, T.other)); dQual.set(c1 * KIT.textIn(t, T.other));
  const ap = c1 * KIT.textIn(t, T.applies);
  dRed.set(ap); dFin.set(ap); a1.set(ap); a2.set(ap); op(asm, ap);
  const ot = c1 * KIT.textIn(t, T.other);
  a3.set(ot); a4.set(ot);
  op(read, c1);
  // 2. Comparator
  const c2 = s1.newK * s2.oldK;
  ch1.setK(c2 * KIT.textIn(t, T.compares)); ch2.setK(c2 * KIT.textIn(t, T.compares)); cmp.setK(c2); b1.set(c2 * KIT.textIn(t, T.compares)); b2.set(c2 * KIT.textIn(t, T.compares));
  const ax = c2 * KIT.textIn(t, T.axioms);
  op(axTitle, ax); AX.forEach(d => op(d, ax)); op(noDef, ax);
  // 3. ledger
  const c3 = s2.newK * s3.oldK;
  led[0].setK(c3); led[1].setK(c3); led[2].setK(c3 * KIT.textIn(t, T.indep));
  // 4. effective
  const c4 = s3.newK * s4.oldK;
  op(eTitle, c4); dLog.set(c4);
  const th = c4 * KIT.textIn(t, T.their);
  dEff.set(th); dOpt.set(th); dSrch.set(th); e1.set(c4 * KIT.textIn(t, T.supplies)); e2.set(th); e3.set(th); op(effNote, c4);
  // 5. closing, then the end card (the strip leaves with the picture)
  const out = 1 - powerIn(t, T.leave, 0.8);
  op(close1, s4.newK * out); op(close2, s4.newK * out); op(close3, KIT.textIn(t, T.later) * out);
  C.strip.setTime(t, k * out);
  card.forEach((el, i) => op(el, powerOut(t, T.card + 0.08 * i, 0.6)));
};
window.setTime(0);
