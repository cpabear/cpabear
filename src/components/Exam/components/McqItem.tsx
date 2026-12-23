import type { ReactNode } from "react";
import Link from "@docusaurus/Link";

import { CheckIcon, CrossIcon } from "../icons";
import type { Question } from "../types";

interface McqItemProps {
  question: Question;
  selected: string | undefined;
  /** Whether the correct answer is being shown. */
  revealed: boolean;
  onSelect: (choiceId: string) => void;
}

/** Text from the book's Markdown: paragraphs, tables, journal entries, and so on. */
function Prose({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`exam-prose ${className}`}>{children}</div>;
}

export function McqItem({ question, selected, revealed, onSelect }: McqItemProps) {
  return (
    <div className="exam-mcq">
      <Prose className="exam-mcq__stem">{question.stem}</Prose>
      <fieldset className="exam-mcq__options">
        <legend className="exam-sr-only">Answer choices</legend>
        {question.choices.map((choice) => {
          const inputId = `exam-${question.id}-${choice.id}`;
          const verdict = !revealed
            ? null
            : choice.id === question.answer
              ? "correct"
              : choice.id === selected
                ? "incorrect"
                : null;
          return (
            <div
              key={choice.id}
              className={`exam-mcq__option${verdict ? ` exam-mcq__option--${verdict}` : ""}`}
            >
              {verdict === "correct" && <CheckIcon className="exam-mcq__verdict" />}
              {verdict === "incorrect" && <CrossIcon className="exam-mcq__verdict" />}
              <input
                type="radio"
                id={inputId}
                name={`exam-${question.id}`}
                value={choice.id}
                checked={selected === choice.id}
                onChange={() => onSelect(choice.id)}
              />
              <label htmlFor={inputId}>
                {choice.text}
                {verdict && (
                  <span className="exam-sr-only">
                    {verdict === "correct" ? " (correct answer)" : " (your answer, incorrect)"}
                  </span>
                )}
              </label>
            </div>
          );
        })}
      </fieldset>
      {revealed && <Explanation question={question} />}
    </div>
  );
}

/**
 * Under the choices while the correct answer shows: the reasoning, what each
 * choice gets right or wrong, and where the book teaches the point. The exam
 * has nothing like it; the book's questions all come with it.
 */
function Explanation({ question }: { question: Question }) {
  return (
    <section className="exam-explanation" aria-label="Explanation">
      <h2>Explanation</h2>
      <Prose>{question.explanation}</Prose>
      <h2>Answer choices</h2>
      <dl>
        {question.choices.map((choice) => (
          <div key={choice.id}>
            <dt>
              {choice.text}
              {choice.id === question.answer && " (correct answer)"}
            </dt>
            <dd>
              <Prose>{choice.note}</Prose>
            </dd>
          </div>
        ))}
      </dl>
      <p className="exam-explanation__source">
        Question {question.id}
        {question.reference && (
          <>
            {" tests "}
            {/* In a tab of its own, so that reading it does not end the test. */}
            <Link to={question.reference.url} target="_blank">
              {question.reference.title}
            </Link>
            {" in the textbook"}
          </>
        )}
        .
      </p>
    </section>
  );
}
