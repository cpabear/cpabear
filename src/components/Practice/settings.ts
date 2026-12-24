import { useSyncExternalStore } from "react";
import {
  LENGTHS,
  PRACTICE_KINDS,
  readCount,
  type PracticeKind,
  type PracticeLength,
} from "./session";

// How the reader likes to practice, chosen on the practice pages
// (PracticeOptions.tsx) and kept in localStorage:
//
// - the view: the exam view, a full screen laid out like the CPA exam's
//   (src/components/Exam), which is the default, or the study view, a page in
//   the book's own design;
// - the kind of question: multiple-choice questions, simulations, or both;
// - whether to bring in the textbook's own multiple-choice questions beside the
//   practice sets', which it does unless the reader turns it off;
// - whether to put the questions in random order, which it does unless the
//   reader turns it off;
// - how many to draw: all, a few round numbers, or a number the reader types.
//
// The view and the textbook's questions apply to each chapter's practice set
// too. A session's address holds the other choices (session.ts), so changing
// them here does not change a session under way.
//
// While the exam view is on, <html> carries data-practice-view="exam", and
// custom.css hides the site under it. A script in docusaurus.config.ts sets it
// before the page paints, so the page does not flash first: keep the key and
// the value in sync with it.

export type PracticeView = "exam" | "book";

const VIEW_ATTRIBUTE = "data-practice-view";

/** A choice kept in localStorage: one of `values`, whose first is the
 *  default. */
const createChoice = <T extends string>(key: string, values: readonly T[]) =>
  createSetting<T>(key, values[0], (saved) => values.find((value) => value === saved) ?? null);

/** Something kept in localStorage. `parse` gives null for a saved value that
 *  is not one. */
function createSetting<T extends string>(
  key: string,
  byDefault: T,
  parse: (saved: string) => T | null,
) {
  const listeners = new Set<() => void>();
  /** The choice for this visit: another tab's change does not reach a test in
   *  progress here. */
  let current: T | null = null;

  const read = (): T => {
    if (current === null) {
      try {
        current = parse(localStorage.getItem(key) ?? "") ?? byDefault;
      } catch {
        current = byDefault;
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
    use: (): T => useSyncExternalStore(subscribe, read, () => byDefault),
  };
}

const view = createChoice<PracticeView>("cpabear-practice-view", ["exam", "book"]);
const textbook = createChoice("cpabear-practice-textbook", ["on", "off"]);
const kind = createChoice<PracticeKind>("cpabear-practice-kind", PRACTICE_KINDS);
const order = createChoice("cpabear-practice-order", ["random", "book"]);
const length = createChoice<PracticeLength>("cpabear-practice-length", ["all", ...LENGTHS, "custom"]);
/** What the reader typed for a number of their own, right or wrong. */
const typed = createSetting<string>("cpabear-practice-count", "", (saved) =>
  readCount(saved) === null ? null : saved,
);

export const usePracticeView = view.use;
export const setPracticeView = view.set;

/** Whether the textbook's own questions are included. */
export const useTextbookQuestions = (): boolean => textbook.use() === "on";
export const setTextbookQuestions = (on: boolean): void => textbook.set(on ? "on" : "off");

export const usePracticeKind = kind.use;
export const setPracticeKind = kind.set;

export const useRandomOrder = (): boolean => order.use() === "random";
export const setRandomOrder = (on: boolean): void => order.set(on ? "random" : "book");

export const usePracticeLength = length.use;
export const setPracticeLength = length.set;
export const useTypedCount = typed.use;
export const setTypedCount = typed.set;

/** Hides the site under the exam view, or shows it again. */
export function showExam(shown: boolean): void {
  if (shown) document.documentElement.setAttribute(VIEW_ATTRIBUTE, "exam");
  else document.documentElement.removeAttribute(VIEW_ATTRIBUTE);
}

export function isExamShown(): boolean {
  return document.documentElement.getAttribute(VIEW_ATTRIBUTE) === "exam";
}
