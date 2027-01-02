import { useMemo } from "react";

import { createChoice, createSetting } from "@site/src/components/setting";
import {
  LENGTHS,
  PRACTICE_KINDS,
  readCount,
  type PracticeKind,
  type PracticeLength,
} from "@cpabear/core/practice/session";

// How the reader likes to practice, chosen on the practice pages
// (PracticeOptions.tsx) and kept in localStorage:
//
// - the view: the exam view, a full screen that shows one question at a time
//   (src/components/Exam), which is the default, or the study view, a page in
//   the book's own design;
// - the exam view's text style: modern, which is the default, in the site's
//   typeface with open spacing, or classic, plain and tight;
// - the exam view's timer: one for each question, one for the whole test, or
//   none, whether it shows the time spent or the time left, and how long to
//   allow for a question of each kind;
// - the kind of question: multiple-choice questions, simulations, or both;
// - whether to bring in the textbook's own multiple-choice questions beside the
//   practice sets', which it does unless the reader turns it off;
// - whether to put the questions in random order, which it does unless the
//   reader turns it off;
// - how many to draw: all, a few round numbers, or a number the reader types.
//
// The view and the textbook's questions apply to each chapter's practice set
// too. A session's address holds the other choices (packages/core/src/practice/session.ts), so changing
// them here does not change a session under way.
//
// While the exam view is on, <html> carries data-practice-view="exam", and
// custom.css hides the site under it. A script in docusaurus.config.ts sets it
// before the page paints, so the page does not flash first: keep the key and
// the value in sync with it, and with where a step in the browser's history
// keeps its view (examScreen.ts).

export type PracticeView = "exam" | "book";
export type ExamText = "modern" | "classic";
export type ExamTimer = "question" | "test" | "off";
export type TimerCounts = "spent" | "left";

/** The seconds to choose from for a question of each kind. The first is the one
 *  we recommend, about what the exam's own timing leaves for one. */
export const PACES = {
  mcq: ["90", "60", "75", "120"],
  tbs: ["1080", "600", "900", "1500"],
} as const;
/** Seconds allowed for a question of each kind. */
export type Pace = Record<keyof typeof PACES, number>;

const VIEW_ATTRIBUTE = "data-practice-view";

const view = createChoice<PracticeView>("cpabear-practice-view", ["exam", "book"]);
const text = createChoice<ExamText>("cpabear-exam-text", ["modern", "classic"]);
const timer = createChoice<ExamTimer>("cpabear-exam-timer", ["question", "test", "off"]);
const timerCounts = createChoice<TimerCounts>("cpabear-exam-timer-counts", ["spent", "left"]);
const pace = {
  mcq: createChoice("cpabear-exam-time-mcq", PACES.mcq),
  tbs: createChoice("cpabear-exam-time-tbs", PACES.tbs),
};
const textbook = createChoice("cpabear-practice-textbook", ["on", "off"]);
const kind = createChoice<PracticeKind>("cpabear-practice-kind", PRACTICE_KINDS);
const order = createChoice("cpabear-practice-order", ["random", "book"]);
const length = createChoice<PracticeLength>("cpabear-practice-length", ["all", ...LENGTHS, "custom"]);
/** What the reader typed for a number of their own, right or wrong. */
const typed = createSetting<string>("cpabear-practice-count", "", (saved) =>
  readCount(saved) === null ? null : saved,
);

export const getPracticeView = view.get;
export const usePracticeView = view.use;
export const setPracticeView = view.set;

/** How the text of the exam view is set. */
export const useExamText = text.use;
export const setExamText = text.set;

/** What the exam view's timer times. */
export const useExamTimer = timer.use;
export const setExamTimer = timer.set;
/** Whether the timer shows the time spent or the time left. */
export const useTimerCounts = timerCounts.use;
export const setTimerCounts = timerCounts.set;

/** How long to allow for a question of each kind. */
export function usePace(): Pace {
  const mcq = Number(pace.mcq.use());
  const tbs = Number(pace.tbs.use());
  return useMemo(() => ({ mcq, tbs }), [mcq, tbs]);
}
export const setPace = (kind: keyof Pace, seconds: string): void => {
  const value = PACES[kind].find((choice) => choice === seconds);
  if (value) (pace[kind].set as (value: string) => void)(value);
};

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
