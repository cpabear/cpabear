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
  const SOON = 0.25; // a part whose time comes this soon after its board's comes in at once. Any other is there in gray from the start, so no line is missing
  const CIRCLE = 0.22; // where a mark will go
  const GRAY = "rgb(96, 103, 112)", INK = "#1c1e21";
  const SECRET = ".hl, .lit, mark > i, .struck > i, .mk, .abc.on, .bx, .blocks i, .strip *, .stop, .stop *, .ans .sub, .ink, .turn, .yes, .way";
  const SPOKEN = "spoken" in document.getElementById("root").dataset; // whether the line that the voice is on lights up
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
    turn: (el, t) => tl.to(el, { color: "#007f38", duration: 0.4 }, t), // the place that every yes leads to
    down: (el, t, d) => tl.fromTo(el, { scaleY: 0 }, { scaleY: 1, duration: d || 0.6, ease: "power1.inOut" }, t),
    bob: (el, t) => { // an arrow that goes on pointing the way, a little
      const until = Number(el.closest(".board").dataset.endAt);
      tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, t).set(el.previousElementSibling, { opacity: 0 }, t + 0.4); // the gray one must not show beside it
      for (let at = t + 0.5, out = true; at < until; at += 1.1, out = !out) tl.fromTo(el.querySelector("path"), { y: out ? 0 : 6 }, { y: out ? 6 : 0, duration: 1.1, ease: "sine.inOut", immediateRender: false }, at);
    },
    fall: (el, t) => { for (let at = t; at < Number(el.closest(".board").dataset.endAt); at += 3.4) tl.fromTo(el.firstElementChild, { y: 0 }, { y: Number(el.dataset.run), duration: 2.6, ease: "sine.inOut", immediateRender: false }, at); }, // a light that goes on down a line
    // Scissors go down between two pictures, and back out. The picture before them turns gray and a little lighter, and its logo gray: that business has left. After that, a snip now and then.
    // A small jump for one of several pictures in a row, as the voice comes to it. With the slide's first words, it waits until the slide is in.
    hop: (el, t) => {
      const at = Math.max(t, Number(el.closest(".board").dataset.startAt) + 0.5);
      gsap.set(el, { transformOrigin: "50% 100%" });
      tl.fromTo(el, { y: 0 }, { y: -16, duration: 0.2, ease: "power2.out", immediateRender: false }, at).to(el, { y: 0, duration: 0.22, ease: "power2.in" }, at + 0.2);
      tl.to(el, { scaleY: 0.975, duration: 0.08, ease: "power1.out" }, at + 0.42).to(el, { scaleY: 1, duration: 0.24, ease: "power2.out" }, at + 0.5);
    },
    // A pale circle that shows behind the picture of the column that the voice is on, at its top right, once the picture has landed.
    // It leaves as the voice goes on to another column or another part of the board, and is back when the voice is.
    halo: (el, t) => {
      const card = el.closest(".card, .bucket"), board = el.closest(".board"), image = el.nextElementSibling, start = Number(board.dataset.startAt) + 0.5, end = Number(board.dataset.endAt), shape = Number(el.dataset.shape);
      const tall = image.clientHeight - parseFloat(getComputedStyle(image).paddingTop), wide = Math.min(image.clientWidth, tall * shape), high = wide / shape, size = 0.74 * Math.min(wide, high);
      Object.assign(el.style, { width: `${size}px`, height: `${size}px`, left: `${wide * 0.76 - size / 2}px`, top: `${image.clientHeight - high * 0.7 - size / 2}px` });
      gsap.set(el, { opacity: 0 });
      const turns = new Map(); // when the voice comes to something on the board, and in which column, or null for more than one or none
      for (const part of board.querySelectorAll(".body [data-say]")) { const at = Number(part.dataset.t), on = part.closest(".card, .bucket"); if (at >= Number(card.parentElement.querySelector(".halo").dataset.t)) turns.set(at, turns.has(at) && turns.get(at) !== on ? null : on); }
      const order = [...turns].sort(([a], [b]) => a - b).filter(([, on], i, all) => !i || all[i - 1][1] !== on);
      order.forEach(([at, on], i) => {
        const from = Math.max(at, start) + (at === t ? 0.4 : 0.1), until = i + 1 < order.length ? order[i + 1][0] : end;
        if (on !== card || until - from < 0.7) return;
        tl.fromTo(el, { opacity: 0, scale: 0.6, x: -size * 0.16, y: size * 0.16 }, { opacity: 1, scale: 1, x: 0, y: 0, duration: 0.5, ease: "power2.out", immediateRender: false }, from);
        if (i + 1 < order.length) tl.to(el, { opacity: 0, duration: 0.25, ease: "none" }, until);
      });
    },
    // Speech bubbles that take turns over the heads in a picture, for as long as the board is up. The dots in them ripple.
    talk: (el, t) => {
      const until = Number(el.closest(".board").dataset.endAt), all = [...el.children], TURN = 0.5, STAYS = 1.7, ROUND = Math.max(STAYS + 0.9, all.length * TURN + 1.1);
      all.forEach((bubble, n) => {
        gsap.set(bubble, { scale: 0, transformOrigin: "0 0" });
        for (let at = t + n * TURN; at < until - 0.3; at += ROUND) {
          tl.fromTo(bubble, { scale: 0 }, { scale: 1, duration: 0.34, ease: "back.out(2.2)", immediateRender: false }, at);
          bubble.querySelectorAll("circle").forEach((dot, i) => { for (let up = at + 0.3 + i * 0.13; up < Math.min(at + STAYS - 0.3, until); up += 0.72) tl.fromTo(dot, { y: 0 }, { y: -6, duration: 0.16, ease: "sine.out", immediateRender: false }, up).to(dot, { y: 0, duration: 0.2, ease: "sine.in" }, up + 0.16); });
          if (at + STAYS < until - 0.4) tl.to(bubble, { scale: 0, duration: 0.2, ease: "power2.in" }, at + STAYS);
        }
      });
    },
    leave: (el, t, d) => { // a line that runs out along its path, and then its arrowhead
      const [line, tip] = el.children;
      tl.set(line, { opacity: 1 }, t).fromTo(line, { strokeDashoffset: 1000 }, { strokeDashoffset: 0, duration: d, ease: "power1.inOut" }, t);
      tl.fromTo(tip, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, t + d - 0.1);
    },
    cut: (el, t) => {
      const rides = el.querySelector(".rides"), blades = rides.firstElementChild, line = el.querySelector(".dashes.on"), gone = el.previousElementSibling.querySelectorAll(".pic, .company"), GONE = 0.7, until = Number(el.closest(".board").dataset.endAt), DOWN = 1.1;
      const snip = (at, to, d) => tl.fromTo(blades, { scaleX: 1 }, { scaleX: to, duration: d, ease: "sine.inOut", immediateRender: false }, at).fromTo(blades, { scaleX: to }, { scaleX: 1, duration: d, ease: "sine.inOut", immediateRender: false }, at + d);
      tl.fromTo(line, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: DOWN, ease: "sine.inOut" }, t);
      tl.fromTo(rides, { yPercent: 0 }, { yPercent: 86, duration: DOWN, ease: "sine.inOut" }, t).to(rides, { yPercent: 0, duration: 0.7, ease: "power2.inOut" }, t + DOWN + 0.1);
      for (let i = 0; i < 4; i++) snip(t + (i * DOWN) / 4, 0.7, DOWN / 8);
      for (const part of gone) tl.fromTo(part, { filter: "grayscale(0) opacity(1)" }, { filter: `grayscale(1) opacity(${part.matches(".pic") ? GONE : 1})`, duration: 0.6, ease: "none" }, t + DOWN - 0.2);
      for (let at = t + DOWN + 3; at < until - 0.8; at += 3.6) snip(at, 0.82, 0.3);
    },
    ink: (el, t) => tl.to(el, { [el instanceof SVGElement ? "fill" : "color"]: INK, duration: 0.3 }, t), // in an svg, on a tspan around the words
    pen: (el, t, d) => { const pieces = [...el.children]; gsap.set(pieces, { opacity: 0 }); pieces.forEach((piece, i) => tl.set(piece, { opacity: 1 }, t + ((d || 0.5) * i) / pieces.length)); }, // one piece of the stroke after another
    set: (el, t) => { gsap.set(el, { opacity: 0 }); tl.set(el, { opacity: 1 }, t); },
  };
  // One eases up from faint as the other eases down to it, so a part inside a
  // part that wakes keeps the same strength throughout.
  const wake = (u) => (FAINT ** (1 - u) - FAINT) / (1 - FAINT);
  const rest = (u) => (FAINT ** u - 1) / (FAINT - 1);
  /** Puts each word of a line in a span of its own, which knows how far along the line it is. */
  const prepare = (line) => {
    const words = [], shapes = [];
    for (const text of line.texts) {
      const parent = text.parentElement, drawn = parent.closest("svg text");
      if (drawn) { if (!shapes.includes(drawn)) shapes.push(drawn); continue; }
      for (const word of text.textContent.split(/(\s+)/)) {
        if (!word.trim()) { text.before(word); continue; }
        const span = document.createElement("span");
        span.className = "say"; span.textContent = word; if (quiet.has(parent)) span.style.setProperty("--light", INK);
        text.before(span); words.push(span);
        const under = parent.closest(".penned")?.querySelector(":scope > .ink.highlight") ?? (parent.closest(".lit") && parent.closest(".lit[data-t]"));
        if (under) span.over = [Number(under.dataset.t), Number(under.dataset.out ?? 1e9)];
      }
      text.remove();
    }
    const at = words.map((w) => { const r = w.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; });
    const left = Math.min(...at.map((r) => r.x)), top = Math.min(...at.map((r) => r.y));
    let long = 0; // the light passes over all of a part's lines at once, at a slant
    words.forEach((word, i) => { const from = at[i].x - left + 0.6 * (at[i].y - top); word.style.setProperty("--from", `${from.toFixed(1)}px`); long = Math.max(long, from + at[i].w); });
    Object.assign(line, { words, long, shapes: shapes.map((text) => {
      const box = text.getBBox(), base = fills.get(text), id = `say-${++grads}`, svg = text.closest("svg");
      const stops = [base, base === GRAY ? INK : LIGHT, base];
      svg.insertAdjacentHTML("afterbegin", `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="-9999" x2="-9998" y1="0" y2="0">${stops.map((c, i) => `<stop offset="${i / (stops.length - 1)}" stop-color="${c}" />`).join("")}</linearGradient>`);
      const inks = []; for (let e = text.previousElementSibling; e?.matches("g.ink"); e = e.previousElementSibling) inks.push(e);
      const under = inks.find((e) => e.matches(".highlight"));
      return { text, base, id, box, grad: svg.querySelector(`#${id}`), over: under && [Number(under.dataset.t), Number(under.dataset.out ?? 1e9)] };
    }) });
  };
  const LIGHT = getComputedStyle(document.documentElement).getPropertyValue("--light");
  let grads = 0;
  const quiet = new Set([...document.querySelectorAll(".board *, #front *")].filter((el) => getComputedStyle(el).color === GRAY)); // a black light passes over gray words, and a gray one over black words
  const fills = new Map([...document.querySelectorAll(".board svg text")].map((el) => [el, getComputedStyle(el).fill]));
  // The light is behind its words only while it passes: drawn twice, their edges would look bolder.
  const SHOWN = { webkitTextFillColor: "transparent", backgroundSize: "100% 100%" }, PLAIN = { webkitTextFillColor: "currentColor", backgroundSize: "0% 100%" };
  const light = (line, t, until, wait = 0.3, whole = 0) => {
    const { words, shapes, long } = line, from = t + wait, wide = 170;
    whole ||= Math.max(0.9, (long + wide * 2) / 1150);
    if (until - from < whole * 0.6) return; // too short a stay for the light to cross the line
    const seconds = Math.min(whole, until - from);
    const fill = (on) => {
      if (!on) { if (words.length) tl.set(words, PLAIN, until); for (const { text, base } of shapes) tl.set(text, { fill: base }, until); return; }
      const lit = (over) => over && over[0] < until && over[1] > from, free = words.filter((w) => !lit(w.over));
      if (free.length) tl.set(free, SHOWN, from);
      for (const w of words) if (lit(w.over) && w.over[0] > from + 0.3) { tl.set(w, SHOWN, from); tl.set(w, PLAIN, w.over[0]); }
      for (const { text, base, id, over } of shapes) if (!lit(over)) tl.set(text, { fill: `url(#${id})` }, from); else if (over[0] > from + 0.3) { tl.set(text, { fill: `url(#${id})` }, from); tl.set(text, { fill: base }, over[0]); }
    };
    fill(true);
    if (words.length) tl.fromTo(words, { "--at": `${-wide}px` }, { "--at": `${(long + wide).toFixed(0)}px`, duration: seconds, ease: "none", immediateRender: false }, from);
    for (const { grad, box } of shapes) tl.fromTo(grad, { attr: { x1: box.x - wide * 2, x2: box.x } }, { attr: { x1: box.x + box.width, x2: box.x + box.width + wide * 2 }, duration: seconds, ease: "none", immediateRender: false }, from);
    fill(false);
  };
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
    if (!board || t < start + SOON || "hide" in el.dataset || solid || el.matches(SECRET)) { enter[fx](el, t, d); continue; }
    let above = el.parentElement.closest("[data-t]");
    while (above && !faint.has(above)) above = above.parentElement.closest("[data-t]");
    if (fx === "flow") { // an arrow stands in light gray until its turn
      const unlit = el.previousElementSibling;
      tl.fromTo(unlit, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, start);
      tl.to(unlit, { opacity: 0, duration: d, ease: "power1.in" }, t);
      enter[fx](el, t, d);
      continue;
    }
    if (!above && (fx === "draw" || el.matches(".lines, .colbar, .brbar, .axis"))) {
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
    if (above && el.matches(".tl .span > span")) continue; // a band's label darkens with its band
    faint.set(el, t);
    if (above && faint.get(above) >= t - 0.01) continue; // it wakes with the part it is in
    if (above) {
      tl.fromTo(el, { opacity: 1 }, { opacity: FAINT, duration: 0.45, ease: rest }, faint.get(above));
    } else tl.fromTo(el, { opacity: 0 }, { opacity: FAINT, duration: Math.min(0.5, t - start), ease: "none" }, start);
    tl.fromTo(el, { opacity: FAINT }, { opacity: 1, duration: 0.45, ease: wake, immediateRender: false }, Math.max(t, above ? faint.get(above) + 0.45 : t));
  }
  // The gray word after an amount, such as "billion", looks the same while its line waits as it does after: it is drawn darker by what the wait takes away.
  for (const unit of document.querySelectorAll(".unit")) if (wakes(unit) >= 0) {
    const after = getComputedStyle(unit).color, before = `rgb(${after.match(/[\d.]+/g).slice(0, 3).map((c) => Math.round(255 - (255 - c) / FAINT))})`;
    gsap.set(unit, { color: before });
    tl.fromTo(unit, { color: before }, { color: after, duration: 0.45, ease: wake, immediateRender: false }, wakes(unit));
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
  const inked = new Map(), goes = new Map(); // and turns gray again when a stroke of the pen leaves
  for (const el of document.querySelectorAll(".lit[data-t], mark > i[data-t]")) {
    const lit = el.matches("mark > i") ? [el.nextElementSibling] : [el, ...el.querySelectorAll("span")];
    for (const part of lit) if (gray(part)) inked.set(part, Number(el.dataset.t) + 0.1);
  }
  for (const el of document.querySelectorAll(".ink.highlight[data-t]")) {
    let words = el.matches("g") ? el.nextElementSibling : el.parentElement;
    while (words?.matches("g.ink")) words = words.nextElementSibling;
    if (el.matches("g") ? words?.matches("text") && getComputedStyle(words).fill === GRAY : gray(words)) { inked.set(words, Number(el.dataset.t) + 0.1); if (el.dataset.out) goes.set(words, Number(el.dataset.out)); }
  }
  for (const el of waiting) {
    const key = el.matches("text, tspan") ? "fill" : "color", t = wakes(el);
    if (inked.has(el) && inked.get(el) < t + 0.6) { if (!goes.has(el)) inked.delete(el); gsap.set(el, { [key]: INK }); }
    else tl.fromTo(el, { [key]: INK }, { [key]: "#606770", duration: 0.45, ease: "none" }, t);
  }
  for (const [el, t] of inked) enter.ink(el, t);
  for (const [el, t] of goes) { const key = el.matches("text, tspan") ? "fill" : "color"; tl.fromTo(el, { [key]: INK }, { [key]: "#606770", duration: 0.35, ease: "none", immediateRender: false }, t); }
  // The list of the video's parts: a wave draws itself downward, each line comes as it passes, and then it goes on flowing slowly.
  for (const list of document.querySelectorAll(".contents")) {
    const from = Number(list.dataset.t) + 0.3, until = Number(list.dataset.out), wave = list.querySelector(".ripple"), rows = [...list.querySelectorAll("li")], tall = wave.height.baseVal.value, d = 0.26 * rows.length;
    tl.fromTo(wave, { clipPath: "inset(0px 0px 100% 0px)" }, { clipPath: "inset(0px 0px 0% 0px)", duration: d, ease: "none" }, from);
    tl.fromTo(wave.firstElementChild, { y: 0 }, { y: Number(wave.dataset.turn), duration: 3.4, ease: "none", repeat: Math.ceil((until - from) / 3.4) }, from);
    rows.forEach((row, i) => {
      const at = from + (d * (i + 0.5)) / rows.length - 0.12;
      tl.fromTo(row.firstElementChild, { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.8)" }, at);
      tl.fromTo(row.lastElementChild, { x: -16, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: "power2.out" }, at + 0.06);
    });
    // The parts that the voice names: the number turns green and grows a little, and the light passes over the words.
    const lights = JSON.parse(list.dataset.lights ?? "[]");
    lights.forEach(([t, places], n) => {
      const ends = lights[n + 1]?.[0] ?? until;
      for (const place of places) {
        const number = rows[place].firstElementChild, words = rows[place].lastElementChild, halo = places.includes(place - 1) || places.includes(place + 1) ? 6 : 9; // two lit numbers in a row leave each other room
        const off = { backgroundColor: "#ebedf0", color: "#8d949e", boxShadow: "0 0 0 0px #ccfdd3" }, on = { backgroundColor: "#00ab4f", color: "#ffffff", boxShadow: `0 0 0 ${halo}px #ccfdd3` };
        tl.fromTo(number, off, { ...on, duration: 0.25, ease: "power2.out", immediateRender: false }, t);
        tl.fromTo(number, { scale: 1 }, { scale: 1.1, duration: 0.35, ease: "back.out(2.5)", immediateRender: false }, t);
        if (ends < until) tl.fromTo(number, { ...on, scale: 1.1 }, { ...off, scale: 1, duration: 0.3, ease: "power2.inOut", immediateRender: false }, ends);
        const line = { texts: [] }, walk = document.createTreeWalker(words, NodeFilter.SHOW_TEXT);
        while (walk.nextNode()) if (walk.currentNode.textContent.trim()) line.texts.push(walk.currentNode);
        prepare(line); light(line, t, ends, 0.1);
      }
    });
  }
  // The title card moves from its first second, so nobody takes the video for a paused one: its bear makes a small jump
  // while a pale circle grows behind it, at its top right, and fades again, and the light passes over the title and then the line under it, until the voice begins.
  const front = document.querySelector("#front .title"), voice = Number(front.dataset.endAt), jump = front.querySelector("img");
  gsap.set(jump, { transformOrigin: "50% 100%" });
  tl.to(jump, { y: -12, duration: 0.22, ease: "power2.out" }, 0.25).to(jump, { y: 0, duration: 0.24, ease: "power2.in" }, 0.47).to(jump, { scaleY: 0.985, duration: 0.09, ease: "power1.out" }, 0.71).to(jump, { scaleY: 1, duration: 0.26, ease: "power2.out" }, 0.8);
  const ring = front.querySelector(".art i"), across = 0.86 * Math.min(jump.clientWidth, jump.clientHeight); // at the bear's top right, as behind the pictures on the slides
  Object.assign(ring.style, { width: `${across}px`, height: `${across}px`, left: `${jump.clientWidth * 0.78 - across / 2}px`, top: `${jump.clientHeight * 0.3 - across / 2}px` });
  tl.fromTo(ring, { scale: 0.5 }, { scale: 1, duration: voice - 0.4, ease: "sine.out" }, 0.3).to(ring, { opacity: 0.8, duration: 0.6, ease: "sine.out" }, 0.3).to(ring, { opacity: 0, duration: 0.8, ease: "sine.in" }, voice - 0.95);
  [["h1", 0.55, voice - 0.85], ["p", voice - 1.15, voice - 0.1]].forEach(([part, from, until]) => {
    const line = { texts: [] }, walk = document.createTreeWalker(front.querySelector(part) ?? document.createElement("p"), NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) if (walk.currentNode.textContent.trim()) line.texts.push(walk.currentNode);
    if (line.texts.length) { prepare(line); light(line, from, until + 0.05, 0, until - from); }
  });
  // The line that the voice is on: a light passes over its words, once.
  for (const board of SPOKEN ? document.querySelectorAll(".board:not(.outro)") : []) {
    const lines = new Map(), ends = Number(board.dataset.endAt) - 0.3;
    const owner = (el) => { let o = el?.closest("[data-t]"); while (o && (o.matches(SECRET) || o.closest("[aria-hidden]"))) o = o.parentElement.closest("[data-t]"); return o; };
    const words = document.createTreeWalker(board.querySelector(".body") ?? board, NodeFilter.SHOW_TEXT), found = [];
    while (words.nextNode()) if (words.currentNode.textContent.trim()) found.push(words.currentNode);
    for (const text of found) {
      const line = owner(text.parentElement);
      if (!line || !("say" in line.dataset) || line.closest("thead, .legend, .stop")) continue;
      const t = Number(line.dataset.t).toFixed(3);
      if (!lines.has(t)) lines.set(t, { texts: [], turns: [Number(t)] });
      lines.get(t).texts.push(text);
    }
    for (const mark of board.querySelectorAll(".ink[data-t]")) { // the voice may come back to a line
      const line = owner(mark), own = line && lines.get(Number(line.dataset.t).toFixed(3));
      if (own) own.turns.push(Number(mark.dataset.t));
    }
    const order = [...lines.values()].flatMap((line) => line.turns.map((t) => ({ t, line }))).sort((a, b) => a.t - b.t).filter((turn, i, all) => !i || all[i - 1].line !== turn.line);
    for (const line of lines.values()) prepare(line);
    order.forEach(({ t, line }, i) => light(line, t, Math.min(order[i + 1]?.t ?? ends, ends, t + 11)));
  }
  for (const el of document.querySelectorAll("[data-out]")) tl.to(el, { opacity: 0, duration: Number(el.dataset.outd) || 0.26, ease: "power1.in" }, Number(el.dataset.out));
  window.__timelines = window.__timelines || {};
  window.__timelines.main = tl;
})();
