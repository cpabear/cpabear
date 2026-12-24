import { useSyncExternalStore } from "react";

// The side of the window the Ask AI panel sits on, on desktop: the right by
// default, or the left, from the button in the panel's header. It goes on
// <html> as data-ask-ai-side, which the stylesheets read, and into
// localStorage, so it holds across pages and visits, on book pages and in
// the exam view alike.

export type Side = "left" | "right";

const KEY = "cpabear-ask-ai-side";
const listeners = new Set<() => void>();
let side: Side = "right";

export function getAskSide(): Side {
  return side;
}

function apply(next: Side): void {
  side = next;
  const root = document.documentElement;
  if (next === "left") root.setAttribute("data-ask-ai-side", "left");
  else root.removeAttribute("data-ask-ai-side");
  for (const listener of [...listeners]) listener();
  // The spotlight's bar follows the panel's edge.
  window.dispatchEvent(new Event("ask-ai-view"));
}

/** Moves the panel to a side, and keeps the choice. */
export function setAskSide(next: Side): void {
  apply(next);
  try {
    if (next === "left") window.localStorage.setItem(KEY, next);
    else window.localStorage.removeItem(KEY);
  } catch {
    // Storage blocked: the side lasts for this page.
  }
}

/** Applies the side the reader chose before. Called once, when Ask AI mounts. */
export function applySavedAskSide(): void {
  try {
    if (window.localStorage.getItem(KEY) === "left") apply("left");
  } catch {
    // Storage blocked: the default.
  }
}

export function useAskSide(): Side {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    getAskSide,
    () => "right",
  );
}
