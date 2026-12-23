import { useSyncExternalStore } from "react";

// A practice set can be worked in two views, and the reader chooses: the exam
// view, a full screen laid out like the CPA exam's (src/components/Exam), and
// the CPA Bear view, the set as a page in the book's own design. The exam view
// is the default. The choice is kept in localStorage and holds for every set.
//
// The exam's screen is a fixed desktop layout, so on phones and small tablets
// every set opens in the CPA Bear view and the choice does not show.
//
// While the exam view is on, <html> carries data-practice-view="exam", and
// custom.css hides the site under it. A script in docusaurus.config.ts sets it
// before the page paints, so the page does not flash first: keep the key, the
// value, and the media query in sync with it.

export type PracticeView = "exam" | "book";

const VIEW_KEY = "cpabear-practice-view";
const VIEW_ATTRIBUTE = "data-practice-view";
/** Docusaurus's desktop breakpoint. */
const EXAM_QUERY = "(min-width: 997px)";

const listeners = new Set<() => void>();
/** The choice for this visit: another tab's change does not reach a test in
 *  progress here. */
let current: PracticeView | null = null;

function read(): PracticeView {
  if (current === null) {
    try {
      current = localStorage.getItem(VIEW_KEY) === "book" ? "book" : "exam";
    } catch {
      current = "exam";
    }
  }
  return current;
}

export function setPracticeView(view: PracticeView): void {
  current = view;
  try {
    localStorage.setItem(VIEW_KEY, view);
  } catch {
    // Storage is blocked: the choice lasts until the page is reloaded.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** The view practice sets open in. The static page shows the default. */
export function usePracticeView(): PracticeView {
  return useSyncExternalStore(subscribe, read, () => "exam");
}

/** Whether the window has room for the exam's screen. */
export function fitsExam(): boolean {
  return window.matchMedia(EXAM_QUERY).matches;
}

/** Hides the site under the exam view, or shows it again. */
export function showExam(shown: boolean): void {
  if (shown) document.documentElement.setAttribute(VIEW_ATTRIBUTE, "exam");
  else document.documentElement.removeAttribute(VIEW_ATTRIBUTE);
}

export function isExamShown(): boolean {
  return document.documentElement.getAttribute(VIEW_ATTRIBUTE) === "exam";
}
