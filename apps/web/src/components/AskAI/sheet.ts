// On phones Ask AI is a bottom sheet with two heights. It opens at the half
// one, over a page the reader can still scroll and use, so that a practice
// question stays in view above the chat. The full one covers the page, for
// reading a long answer and for typing, when the keyboard needs the room.
//
// These are what the phone platforms call detents, so the same two heights
// carry over to a native sheet. The page knows of them only through
// --ask-ai-bottom, the room the half sheet takes at the foot of the window,
// which custom.css and exam.css leave free.

/** Each height as a share of the window. */
export const SHEET_HALF = 0.5;
export const SHEET_FULL = 0.9;

export type SheetHeight = typeof SHEET_HALF | typeof SHEET_FULL;

/** Leaves room for the half sheet, or takes the room away. */
export function setHalfSheet(shown: boolean): void {
  const root = document.documentElement;
  root.toggleAttribute("data-ask-ai-half", shown);
  if (shown) root.style.setProperty("--ask-ai-bottom", `${SHEET_HALF * 100}dvh`);
  else root.style.removeProperty("--ask-ai-bottom");
  window.dispatchEvent(new Event("ask-ai-view"));
}

/** Where the page ends in the window: at its foot, or at the half sheet. */
export function pageBottom(): number {
  const half = document.documentElement.hasAttribute("data-ask-ai-half");
  return window.innerHeight * (half ? 1 - SHEET_HALF : 1);
}
