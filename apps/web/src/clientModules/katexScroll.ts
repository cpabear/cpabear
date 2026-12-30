import type { ClientModule } from "@docusaurus/types";

// Marks horizontally overflowing KaTeX display formulas (.katex-display) with
// directional data attributes (data-scroll-overflow, data-scroll-left,
// data-scroll-right) and pixel thumb coordinates (--cpab-scroll-thumb-x,
// --cpab-scroll-thumb-w). src/css/custom.css uses them to draw elliptical
// paper-edge shadows on the overflowing side(s) and a whisper-thin progress
// rail underneath without wrapping or reparenting React-managed DOM nodes.

const OVERFLOW_EPSILON = 2;
const MIN_THUMB_PX = 32;
const RAIL_HIT_PX = 14;

const bound = new WeakSet<HTMLElement>();
let resizeObserver: ResizeObserver | null = null;
let mutationObserver: MutationObserver | null = null;
let scanQueued = false;

function updateFormula(el: HTMLElement): void {
  const clientWidth = el.clientWidth;
  if (clientWidth === 0) return;

  const scrollWidth = el.scrollWidth;
  const maxScroll = Math.max(0, scrollWidth - clientWidth);
  const hasOverflow = maxScroll > OVERFLOW_EPSILON;

  if (!hasOverflow) {
    el.removeAttribute("data-scroll-overflow");
    el.removeAttribute("data-scroll-left");
    el.removeAttribute("data-scroll-right");
    el.removeAttribute("data-scroll-rail-hover");
    el.style.removeProperty("--cpab-scroll-thumb-w");
    el.style.removeProperty("--cpab-scroll-thumb-x");
    return;
  }

  const scrollLeft = el.scrollLeft;
  const canLeft = scrollLeft > OVERFLOW_EPSILON;
  const canRight = scrollLeft < maxScroll - OVERFLOW_EPSILON;

  el.setAttribute("data-scroll-overflow", "");
  el.toggleAttribute("data-scroll-left", canLeft);
  el.toggleAttribute("data-scroll-right", canRight);

  const thumbW = Math.max(
    MIN_THUMB_PX,
    Math.min(clientWidth, (clientWidth / scrollWidth) * clientWidth),
  );
  const trackTravel = Math.max(0, clientWidth - thumbW);
  const thumbX = maxScroll > 0 ? (scrollLeft / maxScroll) * trackTravel : 0;

  el.style.setProperty("--cpab-scroll-thumb-w", `${thumbW.toFixed(1)}px`);
  el.style.setProperty("--cpab-scroll-thumb-x", `${thumbX.toFixed(1)}px`);
}

function scrollToClientX(el: HTMLElement, clientX: number): void {
  const rect = el.getBoundingClientRect();
  const clientWidth = el.clientWidth;
  const maxScroll = Math.max(0, el.scrollWidth - clientWidth);
  if (clientWidth <= 0 || maxScroll <= 0) return;

  const thumbW = Math.max(
    MIN_THUMB_PX,
    Math.min(clientWidth, (clientWidth / el.scrollWidth) * clientWidth),
  );
  const trackTravel = Math.max(1, clientWidth - thumbW);
  const x = clientX - rect.left - thumbW / 2;
  const ratio = Math.max(0, Math.min(1, x / trackTravel));
  el.scrollLeft = ratio * maxScroll;
}

function isInRailZone(el: HTMLElement, clientY: number): boolean {
  if (!el.hasAttribute("data-scroll-overflow")) return false;
  const rect = el.getBoundingClientRect();
  return clientY >= rect.bottom - RAIL_HIT_PX && clientY <= rect.bottom + 4;
}

function bindFormula(el: HTMLElement): void {
  if (bound.has(el)) {
    updateFormula(el);
    return;
  }
  bound.add(el);

  el.addEventListener("scroll", () => updateFormula(el), { passive: true });

  el.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    if (el.hasAttribute("data-scroll-dragging")) {
      scrollToClientX(el, event.clientX);
      return;
    }
    el.toggleAttribute("data-scroll-rail-hover", isInRailZone(el, event.clientY));
  });

  el.addEventListener("pointerleave", () => {
    if (!el.hasAttribute("data-scroll-dragging")) {
      el.removeAttribute("data-scroll-rail-hover");
    }
  });

  el.addEventListener("pointerdown", (event) => {
    if (
      event.pointerType === "touch" ||
      event.button !== 0 ||
      !isInRailZone(el, event.clientY)
    ) {
      return;
    }
    event.preventDefault();
    el.setAttribute("data-scroll-dragging", "");
    try {
      el.setPointerCapture(event.pointerId);
    } catch {
      // Ignore synthetic events without an active pointer.
    }
    scrollToClientX(el, event.clientX);
  });

  const endDrag = (event: PointerEvent) => {
    if (!el.hasAttribute("data-scroll-dragging")) return;
    el.removeAttribute("data-scroll-dragging");
    el.toggleAttribute(
      "data-scroll-rail-hover",
      event.type === "pointerup" && isInRailZone(el, event.clientY),
    );
    try {
      if (el.hasPointerCapture(event.pointerId)) {
        el.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Ignore if capture was already released.
    }
  };
  el.addEventListener("pointerup", endDrag);
  el.addEventListener("pointercancel", endDrag);

  if (resizeObserver) {
    resizeObserver.observe(el);
    const inner = el.firstElementChild;
    if (inner) resizeObserver.observe(inner);
  }

  updateFormula(el);
}

function ensureObservers(): void {
  if (typeof window === "undefined") return;

  if (!resizeObserver && typeof ResizeObserver !== "undefined") {
    resizeObserver = new ResizeObserver((entries) => {
      const seen = new Set<HTMLElement>();
      for (const entry of entries) {
        const target = entry.target as HTMLElement;
        const display = target.classList.contains("katex-display")
          ? target
          : target.closest<HTMLElement>(".katex-display");
        if (display && !seen.has(display)) {
          seen.add(display);
          updateFormula(display);
        }
      }
    });
  }

  if (!mutationObserver && typeof MutationObserver !== "undefined" && document.body) {
    mutationObserver = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.addedNodes.length > 0) {
          scheduleScan();
          return;
        }
      }
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });
  }
}

function scheduleScan(): void {
  if (scanQueued || typeof window === "undefined") return;
  scanQueued = true;
  requestAnimationFrame(() => {
    scanQueued = false;
    syncKatexScroll();
  });
}

/** Scans the document for KaTeX display formulas and updates their scroll cues. */
export function syncKatexScroll(): void {
  if (typeof document === "undefined") return;
  ensureObservers();
  const formulas = document.querySelectorAll<HTMLElement>(".katex-display");
  for (const el of formulas) {
    bindFormula(el);
  }
}

if (typeof document !== "undefined" && document.fonts?.ready) {
  document.fonts.ready.then(() => {
    scheduleScan();
  });
}

const katexScroll: ClientModule = {
  onRouteDidUpdate() {
    syncKatexScroll();
    scheduleScan();
  },
};

export default katexScroll;
