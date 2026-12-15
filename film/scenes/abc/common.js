/* Shared set-up for the abc chapters: the layer, the status line, subtitles, the chapter label and the end fade.
   Every picture is a pure function of t. Load after abc/kit.js and abc/title.js. */
(function (root) {
  const K = root.KIT;
  /* ABC.chapter({n, title, intro, last, labels}) -> {content, svg, strip, subs, label, stay(t), frame(t)}.
     frame(t) runs the chrome: label, subtitles, status line, and the fade of the whole picture over the last 0.5 s. */
  function chapter(o) {
    root.installBeats(root.__BEATS__);
    const label = root.chapterLabel({ n: o.n, title: o.title, intro: o.intro || 0 });
    const content = K.layer();
    const svg = K.overlay(content);
    const strip = root.mountStripABC(document.body, { labels: o.labels || {} });
    const subs = root.mountSubtitles(document.body, root.__BEATS__);
    const end = root.beatHoldEnd(o.last);
    function stay(t) { return 1 - K.powerIn(t, end - 0.5, 0.5); }
    function frame(t) {
      label.setTime(t);
      subs.setTime(t);
      const k = stay(t);
      if (t >= 2 || !(o.intro > 0)) K.op(label.el, k);
      strip.setTime(t, k);
      K.op(content, k);
      return k;
    }
    root.sceneEvents = [];
    // the assembler pads each chapter to a whole number of 1/30 s; the scene covers that padding
    root.sceneDuration = Math.ceil(root.__BEATS__.duration * 30 - 1e-6) / 30;
    return { content, svg, strip, subs, label, stay, frame };
  }

  /* a square tile with a prime in it: outline in the object colour, label in ink */
  function tile(parent, name, x, y, size, tex, token) {
    const d = document.createElement("div");
    d.className = "abc-tile stage-abs t-label";
    d.dataset.box = name;
    d.dataset.words = "per-text";
    Object.assign(d.style, { left: x + "px", top: y + "px", width: size + "px", height: size + "px", opacity: "0" });
    d.style.setProperty("--tile", "var(" + token + ")");
    const s = document.createElement("span");
    root.katex.render(tex, s, K.KX);
    d.appendChild(s);
    parent.appendChild(d);
    return d;
  }

  /* place an element at (x, y) with opacity k (transform only) */
  function place(el, x, y, k) {
    el.style.transform = "translate(" + x.toFixed(2) + "px," + y.toFixed(2) + "px)";
    K.op(el, k);
  }

  root.ABC = { chapter, tile, place };
})(typeof globalThis !== "undefined" ? globalThis : this);
