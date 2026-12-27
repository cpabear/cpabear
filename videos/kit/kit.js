/* The motion every video shares. build.mjs writes each part's time (data-t) and
   its way in (data-fx), so this file only turns them into one timeline.

   A board never keeps the viewer waiting: what comes later on it can be read from
   the start, in one plain gray, and turns black (or its own color) at its time.
   Highlights, marks, and what the script keeps back (data-hide) stay out of
   sight until then. */
(() => {
  if (window.MEASURING) return; // build.mjs sizes the boards with everything in its final place
  const FAINT = 0.62; // black text at this strength is #737476, 4.7:1 on white
  const SHAPE = 0.45; // a bar that is still to grow, over which the full one then shows
  const CIRCLE = 0.22; // where a mark will go
  const GRAY = "rgb(96, 103, 112)", INK = "#1c1e21";
  const SECRET = ".hl, .lit, mark > i, .struck > i, .mk, .abc.on, .bx, .blocks i, .strip *, .stop, .stop *, .ans .sub, .ink";
  const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
  /** Moves a part along its path, again and again, for as long as the board is up. */
  const again = (el, t, until, run, d) => {
    gsap.set(el, { opacity: 0 });
    for (let at = t; at < until; at += d + 0.4) {
      tl.fromTo(el, { x: 0 }, { x: run, duration: d, ease: "sine.inOut", immediateRender: false }, at);
      tl.set(el, { opacity: 1 }, at);
      tl.set(el, { opacity: 0 }, at + d);
    }
  };
  const enter = {
    rise: (el, t, d) => tl.fromTo(el, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: d || 0.55 }, t),
    left: (el, t, d) => tl.fromTo(el, { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: d || 0.55 }, t),
    fade: (el, t, d) => tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: d || 0.45, ease: "none" }, t),
    pop: (el, t, d) => tl.fromTo(el, { opacity: 0, scale: 0.75 }, { opacity: 1, scale: 1, duration: d || 0.5, ease: "back.out(1.6)" }, t),
    grow: (el, t, d) => tl.fromTo(el, { scaleX: 0 }, { scaleX: 1, duration: d || 0.55, ease: "power2.inOut" }, t),
    under: (el, t, d) => tl.fromTo(el, { backgroundSize: "0% 100%" }, { backgroundSize: "100% 100%", duration: d || 0.4, ease: "power2.inOut" }, t),
    sweep: (el, t, d) => tl.fromTo(el, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: d || 0.7, ease: "power2.inOut" }, t),
    up: (el, t, d) => tl.fromTo(el, { scaleY: 0 }, { scaleY: 1, duration: d || 0.6, ease: "power2.out" }, t),
    drop: (el, t, d) => tl.fromTo(el, { opacity: 0, y: -46 }, { opacity: 1, y: 0, duration: d || 0.55 }, t),
    // pathLength is 1000: GSAP rounds small offsets, so 1 would jump rather than draw.
    draw: (el, t, d) => tl.fromTo(el, { strokeDashoffset: 1000 }, { strokeDashoffset: 0, duration: d || 1.6, ease: "power1.inOut" }, t),
    undraw: (el, t, d) => tl.fromTo(el, { strokeDashoffset: 0 }, { strokeDashoffset: 1000, duration: d, ease: "none" }, t),
    // An arrow-shaped band: it grows from its start to its tip, and then a slightly deeper color drifts along it, again
    // and again, for as long as the board is up.
    flow: (el, t, d) => {
      const run = Number(el.dataset.run), glow = el.querySelector(".glows"), words = el.querySelectorAll("text"), board = el.closest(".board");
      tl.fromTo(el.querySelector(".runs"), { x: -run }, { x: 0, duration: d, ease: "power2.inOut" }, t);
      if (words.length) tl.fromTo(words, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, t + d * 0.6);
      again(glow, t + d + 0.1, Number(board.dataset.endAt), run + Math.sign(run) * 290, 2.8);
    },
    pass: (el, t) => again(el, t, Number(el.closest(".board").dataset.endAt), Number(el.dataset.run), 3.4), // the wave along a road
    ink: (el, t) => tl.to(el, { [el instanceof SVGElement ? "fill" : "color"]: INK, duration: 0.3 }, t), // in an svg, on a tspan around the words
    pen: (el, t, d) => { const pieces = [...el.children]; gsap.set(pieces, { opacity: 0 }); pieces.forEach((piece, i) => tl.set(piece, { opacity: 1 }, t + ((d || 0.5) * i) / pieces.length)); }, // one piece of the stroke after another
    set: (el, t) => { gsap.set(el, { opacity: 0 }); tl.set(el, { opacity: 1 }, t); },
  };
  // One eases up from faint as the other eases down to it, so a part inside a
  // part that wakes keeps the same strength throughout.
  const wake = (u) => (FAINT ** (1 - u) - FAINT) / (1 - FAINT);
  const rest = (u) => (FAINT ** u - 1) / (FAINT - 1);
  let before; // the board before this one
  for (const board of document.querySelectorAll(".board")) {
    const start = Number(board.dataset.startAt), body = board.querySelector(".body");
    gsap.set(board, { visibility: "hidden" });
    tl.set(board, { visibility: "visible" }, start);
    // A drawing's parts with no cue of their own come in with the heading, unless the board goes on from one that stayed up.
    if (body && (!before || before.dataset.out)) tl.fromTo(body, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, start + 0.3);
    before = board;
  }
  const faint = new Map(); // each part that waits, and when it wakes
  const wakes = (el) => { let t = -1; for (let e = el.closest("[data-t]"); e; e = e.parentElement.closest("[data-t]")) if (faint.has(e)) t = Math.max(t, faint.get(e)); return t; };
  const parts = [...document.querySelectorAll("[data-t]")];
  for (const el of parts) {
    // A highlight waits for its words. One that comes to a whole row reaches each part of it as that part wakes.
    if (el.matches(".lit, mark > i")) el.dataset.t = Math.max(Number(el.dataset.t), wakes(el.parentElement) + 0.3);
    const t = Number(el.dataset.t), d = Number(el.dataset.d) || 0, fx = el.dataset.fx || "rise";
    const board = el.closest(".board");
    const start = board ? Number(board.dataset.startAt) + 0.35 : 0;
    const solid = el.parentElement.closest("[data-solid]"); // grows over a faint copy of itself
    if (!board || t < start + 1.1 || "hide" in el.dataset || solid || el.matches(SECRET)) { enter[fx](el, t, d); continue; }
    let above = el.parentElement.closest("[data-t]");
    while (above && !faint.has(above)) above = above.parentElement.closest("[data-t]");
    if (fx === "flow") { // an arrow stands in light gray until its turn
      const unlit = el.previousElementSibling;
      tl.fromTo(unlit, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, start);
      tl.to(unlit, { opacity: 0, duration: d, ease: "power1.in" }, t);
      enter[fx](el, t, d);
      continue;
    }
    if (!above && (fx === "draw" || el.matches(".lines, .colbar, .brbar, .axis, .tl .span"))) {
      const copy = el.cloneNode(true);
      for (const part of [copy, ...copy.querySelectorAll("*")]) for (const name of ["data-t", "data-fx", "data-d", "id"]) part.removeAttribute(name);
      if (fx === "draw") copy.style.strokeDasharray = "none";
      copy.setAttribute("aria-hidden", "true");
      el.before(copy);
      tl.fromTo(copy, { opacity: 0 }, { opacity: SHAPE, duration: 0.5, ease: "none" }, start);
      tl.set(copy, { opacity: 0 }, t + (d || (fx === "draw" ? 1.6 : 0.6)) + 0.05);
      el.dataset.solid = "";
      enter[fx](el, t, d);
      continue;
    }
    faint.set(el, t);
    if (above && faint.get(above) >= t - 0.01) continue; // it wakes with the part it is in
    if (above) {
      tl.fromTo(el, { opacity: 1 }, { opacity: FAINT, duration: 0.45, ease: rest }, faint.get(above));
    } else tl.fromTo(el, { opacity: 0 }, { opacity: FAINT, duration: 0.5, ease: "none" }, start);
    tl.fromTo(el, { opacity: FAINT }, { opacity: 1, duration: 0.45, ease: wake, immediateRender: false }, Math.max(t, above ? faint.get(above) + 0.45 : t));
  }
  // Until its mark comes, a line shows a faint circle where the mark will go. It is plain, so it does not say which mark.
  for (const spot of document.querySelectorAll(".spot > i")) {
    const above = spot.closest("[data-t]"), when = Number(spot.nextElementSibling.dataset.t);
    if (faint.has(above)) tl.fromTo(spot, { opacity: CIRCLE / FAINT }, { opacity: CIRCLE, duration: 0.45, ease: rest }, faint.get(above));
    else gsap.set(spot, { opacity: CIRCLE });
    tl.set(spot, { opacity: 0 }, when + 0.5);
  }
  // The answer choices sit together until an explanation comes, and those below move down to let it in.
  for (const list of document.querySelectorAll(".answers")) {
    const choices = [...list.children];
    const openings = choices.map((el, n) => ({ n, room: Number(el.dataset.room), t: Number(el.querySelector(".sub")?.dataset.t) })).filter((o) => o.room).sort((a, b) => a.t - b.t);
    choices.forEach((el, n) => {
      const above = openings.filter((o) => o.n < n);
      let y = -above.reduce((sum, o) => sum + o.room, 0);
      gsap.set(el, { y });
      above.forEach((o, i) => {
        const at = o.t - 0.35, next = above[i + 1] ? above[i + 1].t - 0.35 : Infinity;
        tl.fromTo(el, { y }, { y: (y += o.room), duration: Math.min(0.5, next - at), ease: "power2.inOut", immediateRender: false }, at);
      });
    });
  }
  // Gray text would be too weak while it waits, so until its time it is as dark as the rest of what waits.
  const gray = (el) => getComputedStyle(el).color === GRAY;
  const waiting = [...document.querySelectorAll(".board *")].filter((el) => (el.matches("text, tspan") ? getComputedStyle(el).fill === GRAY : !el.closest("svg") && gray(el) && (faint.has(el) || !gray(el.parentElement))) && wakes(el) >= 0);
  // Gray text on a highlight is hard to read, so it darkens as the highlight comes.
  const inked = new Map();
  for (const el of document.querySelectorAll(".lit[data-t], mark > i[data-t]")) {
    const lit = el.matches("mark > i") ? [el.nextElementSibling] : [el, ...el.querySelectorAll("span")];
    for (const part of lit) if (gray(part)) inked.set(part, Number(el.dataset.t) + 0.1);
  }
  for (const el of document.querySelectorAll(".ink.highlight[data-t]")) {
    let words = el.matches("g") ? el.nextElementSibling : el.parentElement;
    while (words?.matches("g.ink")) words = words.nextElementSibling;
    if (el.matches("g") ? words?.matches("text") && getComputedStyle(words).fill === GRAY : gray(words)) inked.set(words, Number(el.dataset.t) + 0.1);
  }
  for (const el of waiting) {
    const key = el.matches("text, tspan") ? "fill" : "color", t = wakes(el);
    if (inked.has(el) && inked.get(el) < t + 0.6) { inked.delete(el); gsap.set(el, { color: INK }); }
    else tl.fromTo(el, { [key]: INK }, { [key]: "#606770", duration: 0.45, ease: "none" }, t);
  }
  for (const [el, t] of inked) enter.ink(el, t);
  for (const el of document.querySelectorAll("[data-out]")) tl.to(el, { opacity: 0, duration: Number(el.dataset.outd) || 0.26, ease: "power1.in" }, Number(el.dataset.out));
  window.__timelines = window.__timelines || {};
  window.__timelines.main = tl;
})();
