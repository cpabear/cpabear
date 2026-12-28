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
  const SECRET = ".hl, .lit, mark > i, .struck > i, .mk, .abc.on, .bx, .blocks i, .strip *, .stop, .stop *, .ans .sub, .ink, .turn, .yes, .way";
  const STYLE = document.getElementById("root").dataset.spoken ?? ""; // how the line that the voice is on lights up
  const WAKES = /read/.test(STYLE) ? 0.01 : 0.45; // how long a part takes to turn black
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
        span.className = `say ${STYLE}`; span.textContent = word; if (quiet.has(parent)) span.style.setProperty("--light", INK);
        text.before(span); words.push(span);
        const under = parent.closest(".penned")?.querySelector(":scope > .ink.highlight") ?? (parent.closest(".lit") && parent.closest(".lit[data-t]"));
        if (under) span.over = [Number(under.dataset.t), Number(under.dataset.out ?? 1e9)];
      }
      text.remove();
    }
    const at = words.map((w) => { const r = w.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; });
    const left = Math.min(...at.map((r) => r.x)), top = Math.min(...at.map((r) => r.y));
    let read = 0, long = 0; // a light passes over the whole line at a slant, or goes in the order the words are read
    words.forEach((word, i) => { const from = /read/.test(STYLE) ? read : at[i].x - left + 0.6 * (at[i].y - top); word.style.setProperty("--from", `${from.toFixed(1)}px`); long = Math.max(long, from + at[i].w); read += at[i].w + 12; });
    Object.assign(line, { words, at, long, shapes: shapes.map((text) => {
      const box = text.getBBox(), base = fills.get(text), id = `say-${++grads}`, svg = text.closest("svg");
      const stops = { read: [INK, UNREAD], greenread: [INK, "#00ab4f", UNREAD], green: [base, "#00c45a", base], magic: ["#73777d", INK, "#73777d"] }[STYLE] ?? [base, base === GRAY ? INK : "#007f38", base];
      svg.insertAdjacentHTML("afterbegin", `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="-9999" x2="-9998" y1="0" y2="0">${stops.map((c, i) => `<stop offset="${i / (stops.length - 1)}" stop-color="${c}" />`).join("")}</linearGradient>`);
      const inks = []; for (let e = text.previousElementSibling; e?.matches("g.ink"); e = e.previousElementSibling) inks.push(e);
      const under = inks.find((e) => e.matches(".highlight"));
      return { text, base, id, box, grad: svg.querySelector(`#${id}`), over: under && [Number(under.dataset.t), Number(under.dataset.out ?? 1e9)] };
    }) });
  };
  const UNREAD = "#73777d";
  let grads = 0;
  const quiet = new Set([...document.querySelectorAll(".board *")].filter((el) => getComputedStyle(el).color === GRAY)); // gray words get a dark light, and black ones a green one
  const fills = new Map([...document.querySelectorAll(".board svg text")].map((el) => [el, getComputedStyle(el).fill]));
  const light = (line, t, until) => {
    const { words, shapes, at, long } = line, from = t + 0.3, wide = 170;
    if (until - from < 0.45) return;
    const set = (style, when) => words.length && tl.set(words, style, when);
    /** Moves the light along: once, or again and again while the voice is on the line. */
    const pass = (seconds, again, [a, b]) => {
      for (let when = from; when < until - 0.45; when += seconds + again) {
        if (words.length) tl.fromTo(words, { "--at": `${a}px` }, { "--at": `${(long + b).toFixed(0)}px`, duration: seconds, ease: "none", immediateRender: false }, when);
        for (const { grad, box } of shapes) tl.fromTo(grad, { attr: { x1: box.x + a - wide, x2: box.x + a + wide } }, { attr: { x1: box.x + box.width + b - wide, x2: box.x + box.width + b + wide }, duration: seconds, ease: "none", immediateRender: false }, when);
        if (again === Infinity) break;
      }
    };
    const fill = (on) => {
      if (!on) { set({ webkitTextFillColor: "currentColor" }, until); for (const { text, base } of shapes) tl.set(text, { fill: base }, until); return; }
      const lit = (over) => over && over[0] < until && over[1] > from, free = words.filter((w) => !lit(w.over));
      if (free.length) tl.set(free, { webkitTextFillColor: "transparent" }, from);
      for (const w of words) if (lit(w.over) && w.over[0] > from + 0.3) { tl.set(w, { webkitTextFillColor: "transparent" }, from); tl.set(w, { webkitTextFillColor: "currentColor" }, w.over[0]); }
      for (const { text, base, id, over } of shapes) if (!lit(over)) tl.set(text, { fill: `url(#${id})` }, from); else if (over[0] > from + 0.3) { tl.set(text, { fill: `url(#${id})` }, from); tl.set(text, { fill: base }, over[0]); }
    };
    if (/^(shine|green|magic)$/.test(STYLE)) {
      fill(true); pass(Math.max(0.9, (long + wide * 2) / 1150), 0.8, [-wide, wide]); fill(false);
    } else if (/read/.test(STYLE)) {
      fill(true); pass(Math.min(until - from - 0.3, Math.max(0.6, long / 520)), Infinity, [0, 160]); fill(false);
    } else if (STYLE === "aurora") {
      fill(true); fill(false);
      if (words.length) {
        tl.fromTo(words, { "--at": "0px" }, { "--at": `${Math.round((until - from) * 260)}px`, duration: until - from, ease: "none", immediateRender: false }, from);
        tl.fromTo(words, { "--mix": "0%" }, { "--mix": "100%", duration: 0.45, ease: "none", immediateRender: false }, from);
        tl.fromTo(words, { "--mix": "100%" }, { "--mix": "0%", duration: 0.4, ease: "none", immediateRender: false }, until - 0.4);
      }
    } else if (STYLE === "lift" && words.length) {
      for (let when = from; when < until - 0.6; when += 2.6 + words.length * 0.05) words.forEach((word, i) => {
        tl.fromTo(word, { top: 0 }, { top: -9, duration: 0.2, ease: "sine.out", immediateRender: false }, when + i * 0.06);
        tl.fromTo(word, { top: -9 }, { top: 0, duration: 0.3, ease: "sine.in", immediateRender: false }, when + i * 0.06 + 0.2);
      });
    } else if (STYLE === "sheen" && words.length) {
      const board = words[0].closest(".board"), row = words[0].closest("tr")?.getBoundingClientRect(), box = [Math.min(...at.map((r) => r.x)) - 18, Math.min(...at.map((r) => r.y)) - 8, Math.max(...at.map((r) => r.x + r.w)) + 18, Math.max(...at.map((r) => r.y + r.h)) + 8];
      if (row) [box[0], box[1], box[2], box[3]] = [row.left - 18, row.top + 1, row.right, row.bottom - 1];
      board.insertAdjacentHTML("beforeend", `<div class="band" style="left:${box[0]}px;top:${box[1]}px;width:${box[2] - box[0]}px;height:${box[3] - box[1]}px"><i></i></div>`);
      const band = board.lastElementChild, over = box[2] - box[0];
      tl.fromTo(band, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, from); tl.to(band, { opacity: 0, duration: 0.25, ease: "none" }, until - 0.1);
      const seconds = Math.max(1.1, (over + 700) / 1000);
      for (let when = from; when < until - 0.4; when += seconds + 0.35) tl.fromTo(band.firstElementChild, { x: -700 }, { x: over, duration: seconds, ease: "none", immediateRender: false }, when);
    }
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
    tl.fromTo(el, { opacity: FAINT }, { opacity: 1, duration: WAKES, ease: wake, immediateRender: false }, Math.max(t, above ? faint.get(above) + 0.45 : t));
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
    else tl.fromTo(el, { [key]: INK }, { [key]: "#606770", duration: WAKES, ease: "none" }, t);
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
  }
  // The line that the voice is on: a light passes over its words, again and again, until the voice moves on.
  for (const board of STYLE ? document.querySelectorAll(".board:not(.outro)") : []) {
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
