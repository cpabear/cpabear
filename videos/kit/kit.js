/* The motion every video shares. build.mjs writes each part's time (data-t) and
   its way in (data-fx), so this file only turns them into one timeline. */
(() => {
  const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
  const enter = {
    rise: (el, t, d) => tl.fromTo(el, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: d || 0.55 }, t),
    left: (el, t, d) => tl.fromTo(el, { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: d || 0.55 }, t),
    fade: (el, t, d) => tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: d || 0.45, ease: "none" }, t),
    pop: (el, t, d) => tl.fromTo(el, { opacity: 0, scale: 0.75 }, { opacity: 1, scale: 1, duration: d || 0.5, ease: "back.out(1.6)" }, t),
    grow: (el, t, d) => tl.fromTo(el, { scaleX: 0 }, { scaleX: 1, duration: d || 0.55, ease: "power2.inOut" }, t),
    up: (el, t, d) => tl.fromTo(el, { scaleY: 0 }, { scaleY: 1, duration: d || 0.6, ease: "power2.out" }, t),
    drop: (el, t, d) => tl.fromTo(el, { opacity: 0, y: -46 }, { opacity: 1, y: 0, duration: d || 0.55 }, t),
    // pathLength is 1000: GSAP rounds small offsets, so 1 would jump rather than draw.
    draw: (el, t, d) => tl.fromTo(el, { strokeDashoffset: 1000 }, { strokeDashoffset: 0, duration: d || 1.6, ease: "power1.inOut" }, t),
    undraw: (el, t, d) => tl.fromTo(el, { strokeDashoffset: 0 }, { strokeDashoffset: 1000, duration: d, ease: "none" }, t),
    ink: (el, t) => tl.to(el, { color: "#1c1e21", duration: 0.3 }, t),
    set: (el, t) => { gsap.set(el, { opacity: 0 }); tl.set(el, { opacity: 1 }, t); },
  };
  for (const el of document.querySelectorAll("[data-t]")) enter[el.dataset.fx || "rise"](el, Number(el.dataset.t), Number(el.dataset.d) || 0);
  for (const el of document.querySelectorAll("[data-out]")) tl.to(el, { opacity: 0, duration: Number(el.dataset.outd) || 0.26, ease: "power1.in" }, Number(el.dataset.out));
  window.__timelines = window.__timelines || {};
  window.__timelines.main = tl;
})();
