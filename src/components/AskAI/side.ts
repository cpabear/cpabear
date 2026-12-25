import { useSyncExternalStore } from "react";

// The side of the window the Ask AI panel sits on, on desktop: the right by
// default, or the left, from the button in the panel's header. It goes on
// <html> as data-ask-ai-side, which the stylesheets read, and into
// localStorage, so it holds across pages and visits, on book pages and in
// the exam view alike. The flashcards' study view keeps the panel on the
// right, whatever the reader chose for the rest (fixAskSide).

export type Side = "left" | "right";

const KEY = "cpabear-ask-ai-side";
const listeners = new Set<() => void>();
/** The side the reader chose. */
let chosen: Side = "right";
/** Whether this page keeps the panel on the right. */
let fixed = false;

/** The side the panel is on. */
export function getAskSide(): Side {
  return fixed ? "right" : chosen;
}

/** The side the reader chose, which is not where the panel is on a page that
 *  keeps it on the right. */
export function chosenAskSide(): Side {
  return chosen;
}

function apply(): void {
  const root = document.documentElement;
  if (getAskSide() === "left") root.setAttribute("data-ask-ai-side", "left");
  else root.removeAttribute("data-ask-ai-side");
  for (const listener of [...listeners]) listener();
  // The spotlight's bar follows the panel's edge.
  window.dispatchEvent(new Event("ask-ai-view"));
}

/** Moves the panel to a side, and keeps the choice. */
export function setAskSide(next: Side): void {
  chosen = next;
  apply();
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
    if (window.localStorage.getItem(KEY) !== "left") return;
  } catch {
    return; // Storage blocked: the default.
  }
  chosen = "left";
  apply();
}

/** Keeps the panel on the right while the reader is on a page that has no
 *  choice of side, or gives them back the side they chose. */
export function fixAskSide(on: boolean): void {
  if (fixed === on) return;
  fixed = on;
  apply();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useAskSide(): Side {
  return useSyncExternalStore(subscribe, getAskSide, () => "right");
}

/** Whether the reader can move the panel on this page. */
export function useAskSideFixed(): boolean {
  return useSyncExternalStore(subscribe, () => fixed, () => false);
}
