import { Children, isValidElement, type ReactNode } from "react";
import MultipleChoice, { type MultipleChoiceProps } from "@site/src/components/MultipleChoice";
import { readParts } from "@site/src/components/MultipleChoice/parts";
import type { Exam, Question } from "@site/src/components/Exam/types";

// Reads a practice set's page as a test for the exam view: the same questions,
// from the same rendered Markdown, so the two views never drift apart.

/** Time allowed for each question, about what the exam's own timing leaves for one. */
const SECONDS_PER_QUESTION = 90;

/** A node's text, without its markup. */
function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return "";
}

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
    reference:
      testsId && testsTitle ? { title: testsTitle, url: `${chapterUrl}#${testsId}` } : undefined,
  };
}

interface SetInfo {
  id: string;
  title: string;
  /** The page of the chapter the set practices. */
  chapterUrl: string;
}

/** The set's questions as one testlet, or null when it has none. */
export function readExam(children: ReactNode, { id, title, chapterUrl }: SetInfo): Exam | null {
  const questions = Children.toArray(children).flatMap((child) => {
    if (!isValidElement<MultipleChoiceProps>(child) || child.type !== MultipleChoice) return [];
    const question = readQuestion(child.props, chapterUrl);
    return question ? [question] : [];
  });
  if (questions.length === 0) return null;
  return {
    id,
    title,
    durationSeconds: questions.length * SECONDS_PER_QUESTION,
    testlets: [{ id: `${id}-1`, questions }],
  };
}

/** The question an address points to: its own anchor, or the first question
 *  under a heading's. */
export function questionAt(exam: Exam, hash: string): string | undefined {
  // Question and heading IDs are plain ASCII, so there is nothing to decode.
  const anchor = hash.replace(/^#/, "");
  if (!anchor) return undefined;
  return exam.testlets[0].questions.find(
    (question) => question.id === anchor || question.reference?.url.endsWith(`#${anchor}`),
  )?.id;
}
