import { Children, type ReactNode } from "react";
import type { MultipleChoiceProps } from "@site/src/components/MultipleChoice";
import { readParts } from "@site/src/components/MultipleChoice/parts";
import type { Exam, Question } from "@site/src/components/Exam/types";
import { headingOf, isQuestion, textOf } from "./textbook";

// Reads a practice set's page as a test for the exam view: the same questions,
// from the same rendered Markdown, so the two views never drift apart.

/** Time allowed for each question, about what the exam's own timing leaves for one. */
const SECONDS_PER_QUESTION = 90;

/** The first paragraph with any text, on one line. */
function summaryOf(stem: ReactNode): string {
  const first = Children.toArray(stem).map(textOf).find((text) => text.trim() !== "");
  return (first ?? "").replace(/\s+/g, " ").trim();
}

function readQuestion(props: MultipleChoiceProps, chapterUrl: string): Question | null {
  const { id, testsId, testsTitle } = props;
  const { stem, options, explanation } = readParts(props.children);
  const answer = options.findIndex((option) => option.correct);
  if (!id || answer < 0) return null;
  return {
    id,
    stem,
    summary: summaryOf(stem),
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

/** A set's questions as a test, or null when it has none. */
export function readExam(content: ReactNode[], { title, chapterUrl }: SetInfo): Exam | null {
  const questions = content.flatMap((node) => {
    const question = isQuestion(node) ? readQuestion(node.props, chapterUrl) : null;
    return question ? [question] : [];
  });
  if (questions.length === 0) return null;
  return {
    title,
    durationSeconds: questions.length * SECONDS_PER_QUESTION,
    questions,
  };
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
