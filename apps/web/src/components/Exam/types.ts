import type { ReactNode } from "react";

import type { TbsQuestion } from "@cpabear/core/simulation/types";

/** One answer choice of a question. */
export interface Choice {
  id: string;
  text: ReactNode;
  /** Why the choice is right, or the mistake that leads to it. */
  note: ReactNode;
}

/**
 * A multiple-choice question. Its text comes from the book's own Markdown
 * pipeline, already rendered (src/components/Practice/questions.ts), so
 * tables, math, and journal entries work as they do in a chapter.
 */
export interface McqQuestion {
  kind: "mcq";
  id: string;
  stem: ReactNode;
  choices: Choice[];
  /** The id of the correct choice. */
  answer: string;
  /** The overall explanation, shown once the question is answered. */
  explanation: ReactNode;
  /** The section of the book the question tests. */
  reference?: { title: string; url: string };
}

export type Question = McqQuestion | TbsQuestion;

/** What a test's numbers and Overview show of a question. The question itself
 *  may load later, as the reader gets to it. */
export interface ExamItem {
  id: string;
  kind: Question["kind"];
  /** The start of the question as plain text, for the Overview. */
  summary: string;
}

/** A practice test: one testlet of questions, of one kind or both. */
export interface Exam {
  /** Shown in the header ribbon, e.g. "FAR: Inventory". */
  title: string;
  items: ExamItem[];
}
