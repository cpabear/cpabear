import { createContext, useContext, useMemo } from "react";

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
// - the exam view's look: the CPA exam's own screen, which is the default, or
//   the book's, which is simpler;
// - the exam view's timer: none, one for the whole test, or one for each
//   question, whether it shows the time left or the time spent, and how long to
//   allow for a question of each kind. Until the reader picks one, the CPA
//   exam's look has the exam's own clock, and the book's has none;
// - which tools the exam view's bar shows, in the book's look: all of them,
//   less the ones the reader hides in the exam view's settings;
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
// keeps its view (examScreen.ts). In the CPA exam's look, which has other bands
// at its top, <html> carries data-exam-look="exam" too, from the same script,
// which has the default too.

export type PracticeView = "exam" | "book";
export type ExamLook = "exam" | "book";

const TIMERS = ["off", "test", "question"] as const;
export type ExamTimer = (typeof TIMERS)[number];
export type TimerCounts = "left" | "spent";

/** The seconds to choose from for a question of each kind. The first is the one
 *  we recommend, about what the exam's own timing leaves for one. */
export const PACES = {
  mcq: ["90", "60", "75", "120"],
  tbs: ["1080", "600", "900", "1500"],
} as const;
/** Seconds allowed for a question of each kind. */
export type Pace = Record<keyof typeof PACES, number>;

const EXAM_TOOLS = ["calculator", "spreadsheet", "overview", "help"] as const;
export type ExamTool = (typeof EXAM_TOOLS)[number];

const VIEW_ATTRIBUTE = "data-practice-view";
const LOOK_ATTRIBUTE = "data-exam-look";

const view = createChoice<PracticeView>("cpabear-practice-view", ["exam", "book"]);
const look = createChoice<ExamLook>("cpabear-exam-look", ["exam", "book"]);
/** Empty until the reader picks one. */
const timer = createSetting<ExamTimer | "">(
  "cpabear-exam-timer",
  "",
  (saved) => TIMERS.find((value) => value === saved) ?? null,
);
const timerCounts = createChoice<TimerCounts>("cpabear-exam-timer-counts", ["left", "spent"]);
const pace = {
  mcq: createChoice("cpabear-exam-time-mcq", PACES.mcq),
  tbs: createChoice("cpabear-exam-time-tbs", PACES.tbs),
};
/** The tools the reader has hidden, so that a new one shows at first. */
const hiddenTools = createSetting<string>("cpabear-exam-hidden-tools", "", (saved) =>
  EXAM_TOOLS.filter((tool) => saved.split(",").includes(tool)).join(),
);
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

/** How the exam view looks: "exam" for the CPA exam's layout, or "book". */
/** Sets one look for the exam under it, whatever the reader has chosen: the home
 *  page's preview is always in the CPA exam's. */
export const ExamLookContext = createContext<ExamLook | null>(null);
export function useExamLook(): ExamLook {
  const chosen = look.use();
  return useContext(ExamLookContext) ?? chosen;
}
export function setExamLook(value: ExamLook): void {
  if (value === "exam") document.documentElement.setAttribute(LOOK_ATTRIBUTE, "exam");
  else document.documentElement.removeAttribute(LOOK_ATTRIBUTE);
  look.set(value);
}

/** The exam view's timer, in either look. */
export function useExamTimer(): ExamTimer {
  const look = useExamLook();
  return timer.use() || (look === "exam" ? "test" : "off");
}
export const setExamTimer = timer.set;
/** Whether the timer shows the time left or the time spent. */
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

/** Whether the bar of the book's look shows a tool. */
export function useExamTools(): (tool: ExamTool) => boolean {
  const hidden = hiddenTools.use().split(",");
  return (tool) => !hidden.includes(tool);
}
export function showExamTool(tool: ExamTool, shown: boolean): void {
  const hidden = hiddenTools.get().split(",");
  hiddenTools.set(
    EXAM_TOOLS.filter((other) => (other === tool ? !shown : hidden.includes(other))).join(),
  );
}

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
