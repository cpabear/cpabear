import { useSyncExternalStore } from "react";

// How the reader likes to practice, chosen on the practice pages
// (PracticeOptions.tsx) and kept in localStorage for every practice set:
//
// - the view: the exam view, a full screen laid out like the CPA exam's
//   (src/components/Exam), which is the default, or the CPA Bear view, the set
//   as a page in the book's own design;
// - whether a set brings in the chapter's own multiple-choice questions beside
//   its own, which it does unless the reader turns it off.
//
// While the exam view is on, <html> carries data-practice-view="exam", and
// custom.css hides the site under it. A script in docusaurus.config.ts sets it
// before the page paints, so the page does not flash first: keep the key and
// the value in sync with it.

export type PracticeView = "exam" | "book";

const VIEW_ATTRIBUTE = "data-practice-view";

/** A choice between two values, kept in localStorage. */
function createSetting<T extends string>(key: string, standard: T, other: T) {
  const listeners = new Set<() => void>();
  /** The choice for this visit: another tab's change does not reach a test in
   *  progress here. */
  let current: T | null = null;

  const read = (): T => {
    if (current === null) {
      try {
        current = localStorage.getItem(key) === other ? other : standard;
      } catch {
        current = standard;
      }
    }
    return current;
  };
  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };

  return {
    set(value: T): void {
      current = value;
      try {
        localStorage.setItem(key, value);
      } catch {
        // Storage is blocked: the choice lasts until the page is reloaded.
      }
      listeners.forEach((listener) => listener());
    },
    /** The choice. The static page shows the default. */
    use: (): T => useSyncExternalStore(subscribe, read, () => standard),
  };
}

const view = createSetting<PracticeView>("cpabear-practice-view", "exam", "book");
const textbook = createSetting<"on" | "off">("cpabear-practice-textbook", "on", "off");

export const usePracticeView = view.use;
export const setPracticeView = view.set;

/** Whether a set includes the questions in its chapter. */
export const useTextbookQuestions = (): boolean => textbook.use() === "on";
export const setTextbookQuestions = (on: boolean): void => textbook.set(on ? "on" : "off");

/** Hides the site under the exam view, or shows it again. */
export function showExam(shown: boolean): void {
  if (shown) document.documentElement.setAttribute(VIEW_ATTRIBUTE, "exam");
  else document.documentElement.removeAttribute(VIEW_ATTRIBUTE);
}

export function isExamShown(): boolean {
  return document.documentElement.getAttribute(VIEW_ATTRIBUTE) === "exam";
}
