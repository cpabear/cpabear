/* The motion. Each move starts at a cue in the narration, whose times
   narrate.py writes to window.CUES, so nothing here holds a time of its own. */
(() => {
  const CUES = window.CUES;
  const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
  const $ = (selector) => document.querySelector(selector);
  const at = (scene, cue, offset = 0) => CUES[scene][cue] + offset;

  /** Fades something in as it rises a little. */
  const show = (target, time, { y = 26, x = 0, duration = 0.55, stagger = 0, scale = 1 } = {}) =>
    tl.fromTo(target, { opacity: 0, y, x, scale }, { opacity: 1, y: 0, x: 0, scale: 1, duration, stagger }, time);
  const move = (target, time, to, duration = 0.6) => tl.to(target, { ...to, duration, ease: "power2.inOut" }, time);
  const hide = (target, time, duration = 0.3) => tl.to(target, { opacity: 0, duration, ease: "power1.in" }, time);
  /** Draws a bar, a rule, or a highlight from its left end. */
  const grow = (target, time, duration = 0.5, stagger = 0) =>
    tl.fromTo(target, { scaleX: 0 }, { scaleX: 1, duration, stagger, ease: "power2.inOut" }, time);
  /** Lands with a small overshoot. */
  const pop = (target, time, { from = 0.4, duration = 0.5, stagger = 0 } = {}) =>
    tl.fromTo(target, { opacity: 0, scale: from }, { opacity: 1, scale: 1, duration, stagger, ease: "back.out(1.7)" }, time);
  /** Draws a path whose pathLength is 1000. GSAP rounds small offsets, so 1
      would jump rather than draw. */
  const draw = (target, time, duration, ease = "power1.inOut") =>
    tl.fromTo(target, { strokeDashoffset: 1000 }, { strokeDashoffset: 0, duration, ease }, time);
  const make = (parent, count, fill) => {
    for (let i = 0; i < count; i++) {
      const box = document.createElement("div");
      fill?.(box, i);
      $(parent).append(box);
    }
  };

  make("#months", 24, (box) => (box.textContent = "$75"));
  make("#drips", 24, (box) => (box.innerHTML = "<span>$45</span>"));
  make("#bars", 25, (box, i) => (box.style.height = `${((720 - 30 * i) / 720) * 232}px`));
  make("#count", 8, (box, i) => (box.textContent = String(8 - i)));
  make("#blocks24", 24, (box, i) => i < 3 && box.append(document.createElement("i")));

  for (const [scene, { end }] of Object.entries(CUES)) {
    if (scene !== "hook" && scene !== "outro") hide(`#${scene} > .stage`, end - 0.28, 0.26);
  }

  // The strip: the current step's bar fills dark, then green with its result.
  const cells = [1, 2, 3, 4, 5];
  const start = (n, time) => {
    grow(`#cell${n} .now`, time, 0.6);
    tl.to(`#cell${n} b`, { color: "#1c1e21", duration: 0.3 }, time);
  };
  const finish = (n, time) => {
    grow(`#cell${n} .done`, time, 0.6);
    show(`#cell${n} span`, time + 0.15, { y: 10 });
  };
  gsap.set(".cell b", { color: "#606770" });

  // Hook
  tl.fromTo("#poster", { x: 510, scale: 0.94 }, { x: 510, scale: 1, duration: 1.4 }, 0); // the first frame is the thumbnail
  show("#poster .with", at("hook", "ad", 1.6), { y: 16 });
  show("#poster .price", at("hook", "ad", 3.4), { y: 16 });
  tl.to("#poster", { x: 0, duration: 0.9, ease: "power2.inOut" }, at("hook", "customer"));
  show("#hook-q", at("hook", "customer", 3.3));
  for (const n of [1, 2, 3]) show(`#opt${n}`, at("hook", `opt${n}`));
  grow(".opt .strike", at("hook", "none"), 0.4, 0.14);
  tl.to(".opt", { opacity: 0.45, duration: 0.4 }, at("hook", "none", 0.7));
  pop("#hook-a", at("hook", "answer"), { from: 0.7 });
  tl.fromTo("#title", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, at("hook", "promise", 0.2));
  hide("#hook > .stage", at("hook", "promise", 0.7), 0.1);
  pop("#title img", at("hook", "promise", 0.4), { from: 0.7 });
  show("#title h1", at("hook", "promise", 0.6));
  show("#title p", at("hook", "promise", 0.85));
  hide("#title", at("hook", "end", -0.28), 0.26);
  show("#footer", at("model", "start", 0.3), { y: 0 });

  // The model
  show("#asc b", at("model", "asc", 0.1));
  show("#asc span", at("model", "asc", 1.2), { y: 14 });
  hide("#asc", at("model", "core", -0.35));
  show("#core", at("model", "core"));
  grow("#m-control i", at("model", "control"), 0.45);
  grow("#m-amount i", at("model", "amount"), 0.45);
  move("#core", at("model", "five", -0.1), { y: -236, scale: 0.78 }, 0.9);
  for (const n of cells) show(`#box${n}`, at("model", `s${n}`), { y: 44 });
  move("#boxes", at("model", "seller"), { y: -500, opacity: 0 }, 0.8);
  hide("#core", at("model", "seller"));
  show("#strip", at("model", "seller", 0.45), { y: 30 });
  show("#deal .h", at("model", "seller", 1.6));
  pop("#deal .tile.phone", at("model", "seller", 2.6), { from: 0.8 });
  show("#deal .plus", at("model", "seller", 2.9), { y: 0 });
  pop("#deal .tile.service", at("model", "seller", 3.1), { from: 0.8 });
  show("#deal p", at("model", "seller", 3.6));

  // Step 1
  start(1, at("step1", "start", 0.3));
  show("#step1 .head", at("step1", "start", 0.4));
  show("#paper", at("step1", "doc"), { y: 60 });
  for (const n of cells) {
    show(`#test${n}`, at("step1", `t${n}`));
    pop(`#test${n} .tick`, at("step1", `t${n}`, 0.55));
  }
  tl.fromTo("#stamp", { opacity: 0, scale: 1.7, rotation: -9 }, { opacity: 1, scale: 1, rotation: -9, duration: 0.35, ease: "power3.in" }, at("step1", "pass", 3.6));
  finish(1, at("step1", "pass", 4));
  tl.to("#paper, #test1, #test2, #test3, #test4", { opacity: 0.22, duration: 0.5 }, at("step1", "trap"));
  grow("#test5-hl", at("step1", "trap", 0.4));
  show("#liab", at("step1", "liab", -0.2));

  // Step 2
  start(2, at("step2", "start", 0.3));
  show("#step2 .head", at("step2", "start", 0.4));
  tl.fromTo("#p-phone", { opacity: 0, x: 20 }, { opacity: 1, x: 20, duration: 0.5 }, at("step2", "split", -0.1));
  tl.fromTo("#p-service", { opacity: 0, x: -20 }, { opacity: 1, x: -20, duration: 0.5 }, at("step2", "split", -0.1));
  move("#p-phone, #p-service", at("step2", "split", 2.4), { x: 0 }, 0.7);
  show("#distinct", at("step2", "distinct", 0.8));
  for (const [n, a, b] of [[1, 5.8, 9.4], [2, 6.3, 7]]) {
    grow(`#drow${n} .rule`, at("step2", `d${n}`), 0.6);
    show(`#drow${n} .label`, at("step2", `d${n}`, 0.2));
    show(`#drow${n} .a`, at("step2", `d${n}`, a));
    show(`#drow${n} .b`, at("step2", `d${n}`, b));
  }
  show("#two", at("step2", "two"));
  finish(2, at("step2", "two", 1));
  show("#warranty", at("step2", "warranty"), { x: 120, y: 0, duration: 0.7 });
  show("#warranty span", at("step2", "warranty", 5.6), { y: 12 });

  // Step 3
  start(3, at("step3", "start", 0.3));
  show("#step3 .head", at("step3", "start", 0.4));
  pop("#months div", at("step3", "months", 0.8), { from: 0.6, duration: 0.35, stagger: 0.09 });
  show("#total3", at("step3", "total", -0.1));
  finish(3, at("step3", "total", 0.6));
  show("#n-free .chip", at("step3", "free"));
  grow("#n-free .strike", at("step3", "free", 1.5));
  show("#n-free p", at("step3", "free", 4.6), { y: 12 });
  tl.fromTo("#n-tax .chip", { opacity: 0, x: 250, y: -150 }, { opacity: 1, x: 250, y: -150, duration: 0.4 }, at("step3", "tax", 0.6));
  move("#n-tax .chip", at("step3", "tax", 1.9), { x: 0, y: 0 });
  show("#n-tax p", at("step3", "tax", 2.6), { y: 12 });
  show("#n-int", at("step3", "interest", 2.6));
  show("#later", at("step3", "later"));

  // Step 4
  start(4, at("step4", "start", 0.3));
  show("#step4 .head", at("step4", "start", 0.4));
  show("#bl1", at("step4", "ssp", 2.4));
  grow("#s-phone", at("step4", "ssp1", 0.6));
  show("#s-phone > *", at("step4", "ssp1", 2), { y: 0 });
  grow("#s-service", at("step4", "ssp2", 0.8), 0.7);
  show("#s-service > *", at("step4", "ssp2", 2.8), { y: 0 });
  show("#bl1-total", at("step4", "total", 0.3), { y: 0 });
  show("#bl2", at("step4", "discount"));
  grow("#c-gray", at("step4", "discount", 0.2), 0.8);
  show("#c-hatch", at("step4", "discount", 2.6), { y: 0 });
  show("#c-disc", at("step4", "discount", 2.8));
  show("#share", at("step4", "share", 1.2));
  grow("#c-phone", at("step4", "a1"), 0.6);
  show("#c-phone > *", at("step4", "a1", 0.4), { y: 0 });
  grow("#c-service", at("step4", "a2"), 0.6);
  show("#c-service > *", at("step4", "a2", 0.4), { y: 0 });
  finish(4, at("step4", "a2", 0.8));
  show("#check4", at("step4", "check", 0.3));
  show("#except", at("step4", "exception", 0.3));

  // Step 5
  start(5, at("step5", "start", 0.3));
  show("#partA .head", at("step5", "control"));
  grow("#axis", at("step5", "control", 1.6), 1);
  show(".mlabel", at("step5", "control", 2.2), { y: 0 });
  tl.fromTo("#drop", { opacity: 0, y: -150 }, { opacity: 1, y: 0, duration: 0.7, ease: "bounce.out" }, at("step5", "phone", 0.8));
  show("#when-phone b", at("step5", "phone", 3.4));
  show("#when-phone span", at("step5", "phone", 5.4), { y: 12 });
  pop("#drips div", at("step5", "service", 1.4), { from: 0.5, duration: 0.3, stagger: 0.12 });
  show("#when-service b", at("step5", "service", 3.6));
  show("#monthly", at("step5", "month", 0.3), { y: 12 });
  show("#drips span", at("step5", "month", 2.6), { y: 0, duration: 0.3, stagger: 0.03 });
  hide("#partA", at("step5", "chart", -0.15));
  show("#partB .head", at("step5", "chart", 0.15));
  show("#chart .grid", at("step5", "chart", 0.15), { y: 0 });
  draw("#line-rev", at("step5", "chart", 1.4), 6, "power1.inOut");
  show("#dot-rev, #t-720", at("step5", "chart", 1.9), { y: 0 });
  show("#t-rev", at("step5", "chart", 3.6), { y: 0 });
  draw("#line-cash", at("step5", "cash", 0.8), 3.4);
  show("#t-cash", at("step5", "cash", 2.2), { y: 0 });
  show("#t-end", at("step5", "cash", 5), { y: 0 });
  finish(5, at("step5", "cash", 5));
  tl.fromTo("#gap", { opacity: 0 }, { opacity: 1, duration: 0.7, ease: "none" }, at("step5", "gap", 0.2));
  show("#t-gap", at("step5", "gap", 0.7), { y: 0 });

  // The entries
  show("#j1 .jhead", at("entries", "day"));
  show("#j1a", at("entries", "asset", 2.3), { x: -30, y: 0 });
  grow("#j1a .hl", at("entries", "asset", 2.9));
  show("#n-asset", at("entries", "asset", 4));
  show("#j1b", at("entries", "revenue"), { x: -30, y: 0 });
  show("#n-cogs", at("entries", "cogs", 0.3));
  show("#j2 .jhead", at("entries", "each"));
  show("#j2a", at("entries", "each", 1.6), { x: -30, y: 0 });
  show("#j2b", at("entries", "earned", 0.3), { x: -30, y: 0 });
  show("#j2c", at("entries", "paydown", 0.3), { x: -30, y: 0 });
  grow("#j2c .hl", at("entries", "paydown", 0.8));
  const runs = at("entries", "zero") - at("entries", "run") - 1.2;
  show("#bars, .raxis", at("entries", "paydown", 1.4), { y: 0 });
  show(".rlabel", at("entries", "paydown", 1.6));
  tl.fromTo("#bars div", { scaleY: 0 }, { scaleY: 1, duration: 0.35, stagger: runs / 25 }, at("entries", "run", 0.2));
  show(".rfirst", at("entries", "run", 0.4), { y: 10 });
  pop(".rlast", at("entries", "zero"));

  // Recap
  hide("#strip", at("recap", "start", -0.28), 0.26);
  for (const n of cells) {
    show(`#rrow${n}`, at("recap", "start", 0.3 + 0.12 * n));
    show(`#rrow${n} em`, at("recap", `r${n}`), { x: -30, y: 0 });
  }
  show("#facts", at("recap", "facts"));
  grow("#m-facts i", at("recap", "facts", 2.4));

  // The question
  show("#q-label", at("question", "start", 0.4), { y: 0 });
  show("#q-stem", at("question", "stem"));
  show("#q-choices", at("question", "stem", 0.5));
  show("#q-stop p", at("question", "stop"));
  const pause = at("question", "pause");
  show("#q-stop svg", at("question", "stop", 0.3), { y: 0 });
  tl.fromTo("#ring", { strokeDashoffset: 0 }, { strokeDashoffset: 1000, duration: 8, ease: "none" }, pause);
  document.querySelectorAll("#count div").forEach((box, i) => {
    gsap.set(box, { opacity: 0 });
    tl.set(box, { opacity: 1 }, i ? pause + i : at("question", "stop", 0.5));
    tl.set(box, { opacity: 0 }, pause + i + 1);
  });

  // The answer
  show("#lead1", at("answer", "start", 0.5));
  show("#atable .titles b, #atable .titles .c1", at("answer", "start", 0.7), { y: 0 });
  show("#atable .arow:not(.titles)", at("answer", "start", 0.8), { stagger: 0.08 });
  show("#achoices", at("answer", "start", 1));
  hide("#lead1", at("answer", "s4", -0.2), 0.2);
  show("#lead4", at("answer", "s4", 0.05));
  document.querySelectorAll("#atable .c2").forEach((cell, i) => show(cell, at("answer", "alloc", [0, 0.8, 3.4, 5.6, 7.2][i]), { y: 12 }));
  hide("#lead4", at("answer", "s5", -0.2), 0.2);
  show("#lead5", at("answer", "s5", 0.05));
  show("#atable .titles .c3", at("answer", "s5", 1), { y: 0 });
  show("#atable .c3a", at("answer", "s5", 4.6), { x: -120, y: 0, stagger: 0.3 });
  show("#blocks24 div", at("answer", "maint", 0.2), { y: 12, duration: 0.3, stagger: 0.04 });
  grow("#blocks24 i", at("answer", "maint", 4.6), 0.35, 0.75);
  show("#b-labels", at("answer", "maint", 4.7), { y: 0 });
  show("#b-eq", at("answer", "maint", 7.4));
  show("#atable .c3b", at("answer", "maint", 10.4), { y: 60 });
  show("#atable .c3c", at("answer", "sum", 2.2));
  const mark = (n, time) => {
    tl.fromTo(`#ac${n} .fill`, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, time);
    pop(`#ac${n} .mark`, time + 0.05);
    show(`#ac${n} span`, time + 0.2, { y: 10 });
  };
  mark(3, at("answer", "sum", 3));
  mark(1, at("answer", "w1", 0.2));
  mark(2, at("answer", "w2", 0.2));
  mark(4, at("answer", "w3", 0.2));

  // Where to go next
  hide("#footer", at("outro", "start", -0.28), 0.26);
  show("#o-logo", at("outro", "start", 0.3), { y: 0 });
  pop("#o-art", at("outro", "start", 0.5), { from: 0.85 });
  show("#o-links", at("outro", "links"));
  show("#o-next", at("outro", "next"));
  show("#o-date", at("outro", "date"));

  window.__timelines = window.__timelines || {};
  window.__timelines.main = tl;
})();
