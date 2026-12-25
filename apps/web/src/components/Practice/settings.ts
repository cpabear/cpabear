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
// - the exam view's look: the book's, which is the default, or the CPA exam's
//   own screen, which readers find in the exam view's Help and at the foot of
//   the practice pages;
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
// at its top, <html> carries data-exam-look="exam" too, from the same script.

export type PracticeView = "exam" | "book";
export type ExamLook = "book" | "exam";

const EXAM_TOOLS = ["calculator", "spreadsheet", "overview", "help"] as const;
export type ExamTool = (typeof EXAM_TOOLS)[number];

const VIEW_ATTRIBUTE = "data-practice-view";
const LOOK_ATTRIBUTE = "data-exam-look";

const view = createChoice<PracticeView>("cpabear-practice-view", ["exam", "book"]);
const look = createChoice<ExamLook>("cpabear-exam-look", ["book", "exam"]);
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

/** How the exam view looks: "book", or "exam" for the CPA exam's layout. */
export const useExamLook = look.use;
export function setExamLook(value: ExamLook): void {
  if (value === "exam") document.documentElement.setAttribute(LOOK_ATTRIBUTE, "exam");
  else document.documentElement.removeAttribute(LOOK_ATTRIBUTE);
  look.set(value);
}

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
