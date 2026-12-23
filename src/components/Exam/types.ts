import type { ReactNode } from "react";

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
export interface Question {
  id: string;
  stem: ReactNode;
  /** The start of the stem as plain text, for the Overview. */
  summary: string;
  choices: Choice[];
  /** The id of the correct choice. */
  answer: string;
  /** The overall explanation, shown with the correct answer. */
  explanation: ReactNode;
  /** The section of the book the question tests. */
  reference?: { title: string; url: string };
}

export interface Testlet {
  id: string;
  questions: Question[];
}

export interface Exam {
  id: string;
  /** Shown in the header ribbon, e.g. "FAR: Inventory". */
  title: string;
  durationSeconds: number;
  testlets: Testlet[];
}
