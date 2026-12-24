import { Children, type ReactNode } from "react";
import type { MultipleChoiceProps } from "@site/src/components/MultipleChoice";
import { readParts } from "@site/src/components/MultipleChoice/parts";
import {
  durationOf,
  type Exam,
  type ExamItem,
  type McqQuestion,
} from "@site/src/components/Exam/types";
import { headingOf, isQuestion, textOf } from "./textbook";

// Reads a practice set's page as a test for the exam view: the same questions,
// from the same rendered Markdown, so the two views never drift apart.

/** The first paragraph with any text, on one line. */
function summaryOf(stem: ReactNode): string {
  const first = Children.toArray(stem).map(textOf).find((text) => text.trim() !== "");
  return (first ?? "").replace(/\s+/g, " ").trim();
}

/** A question of the book as the exam's screen shows it. */
export function readQuestion(props: MultipleChoiceProps, chapterUrl: string): McqQuestion | null {
  const { id, testsId, testsTitle } = props;
  const { stem, options, explanation } = readParts(props.children);
  const answer = options.findIndex((option) => option.correct);
  if (!id || answer < 0) return null;
  return {
    kind: "mcq",
    id,
    stem,
    choices: options.map(({ label, note }, index) => ({ id: String(index), text: label, note })),
    answer: String(answer),
    explanation,
    // A question from the chapter's review set tests the chapter as a whole.
    reference: testsTitle
      ? { title: testsTitle, url: testsId ? `${chapterUrl}#${testsId}` : chapterUrl }
      : undefined,
  };
}

interface SetInfo {
  title: string;
  /** The page of the chapter the set practices. */
  chapterUrl: string;
}

/** A practice test, with the content of its questions. */
export interface PracticeTest {
  exam: Exam;
  questions: ReadonlyMap<string, McqQuestion>;
}

/** A set's questions as a test, or null when it has none. */
export function readExam(content: ReactNode[], { title, chapterUrl }: SetInfo): PracticeTest | null {
  const questions = new Map<string, McqQuestion>();
  const items: ExamItem[] = [];
  for (const node of content) {
    const question = isQuestion(node) ? readQuestion(node.props, chapterUrl) : null;
    if (!question) continue;
    questions.set(question.id, question);
    items.push({ id: question.id, kind: "mcq", summary: summaryOf(question.stem) });
  }
  if (items.length === 0) return null;
  return { exam: { title, durationSeconds: durationOf(items), items }, questions };
}

/** The question an address points to: its own anchor, or the first question
 *  under a heading's. */
export function questionAt(content: ReactNode[], hash: string): string | undefined {
  // Question and heading IDs are plain ASCII, so there is nothing to decode.
  const anchor = hash.replace(/^#/, "");
  if (!anchor) return undefined;
  let reached = false;
  for (const node of content) {
    if (isQuestion(node) && (reached || node.props.id === anchor)) return node.props.id;
    if (headingOf(node)?.id === anchor) reached = true;
  }
  return undefined;
}
