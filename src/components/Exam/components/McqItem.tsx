import type { KeyboardEvent, ReactNode } from "react";
import Link from "@docusaurus/Link";

import { CheckIcon, CrossIcon } from "../icons";
import type { McqQuestion } from "../types";

interface McqItemProps {
  question: McqQuestion;
  /** The choice picked. The result shows, and the pick stands, as soon as there is one. */
  selected: string | undefined;
  onSelect: (choiceId: string) => void;
}

/** Text from the book's Markdown: paragraphs, tables, journal entries, and so on. */
function Prose({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`exam-prose ${className}`}>{children}</div>;
}

/**
 * The arrow keys move between the choices without picking one, as a browser
 * would have them do: a pick shows the result. Space picks the one in focus.
 */
function moveFocus(event: KeyboardEvent<HTMLFieldSetElement>) {
  const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
  if (!step) return;
  const inputs = [...event.currentTarget.querySelectorAll<HTMLInputElement>('input[type="radio"]')];
  const index = inputs.indexOf(event.target as HTMLInputElement);
  if (index < 0) return;
  event.preventDefault();
  inputs[(index + step + inputs.length) % inputs.length].focus();
}

export function McqItem({ question, selected, onSelect }: McqItemProps) {
  const answered = selected !== undefined;
  return (
    <div className="exam-mcq">
      <Prose className="exam-mcq__stem">{question.stem}</Prose>
      <fieldset
        className={`exam-mcq__options${answered ? " exam-mcq__options--answered" : ""}`}
        onKeyDown={moveFocus}
      >
        <legend className="exam-sr-only">Answer choices</legend>
        {question.choices.map((choice) => {
          const inputId = `exam-${question.id}-${choice.id}`;
          const verdict = !answered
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
                aria-disabled={answered}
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
      <p className="exam-sr-only" role="status">
        {answered && (selected === question.answer ? "Correct." : "Not quite.")}
      </p>
      {answered && <Explanation question={question} />}
    </div>
  );
}

/**
 * Under the choices once one is picked: the reasoning, what each choice gets
 * right or wrong, and where the book teaches the point. The exam
 * has nothing like it; the book's questions all come with it.
 */
function Explanation({ question }: { question: McqQuestion }) {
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
