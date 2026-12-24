import { type KeyboardEvent, type ReactNode, useLayoutEffect, useRef } from "react";
import Link from "@docusaurus/Link";
import { Check, X } from "lucide-react";

import type { QuestionAttachment } from "@site/src/components/AskAI/store";
import { InlinePresets } from "@site/src/components/MultipleChoice/AskMore";
import type { McqQuestion } from "../types";

interface McqItemProps {
  question: McqQuestion;
  /** The question as Ask AI knows it, with the name it has in the test ("Question 3"). */
  attachment: QuestionAttachment;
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

/**
 * A question of the test. Until the reader picks a choice, it looks as it does
 * in the exam. The exam shows no results, so what follows a pick is the book's
 * own, laid out as its questions are in the chapters
 * (src/components/MultipleChoice): a check or an x in place of the radio, each
 * choice's explanation under it, the verdict and Ask AI's suggested questions
 * on the one picked, then the explanation of the whole question.
 */
export function McqItem({ question, attachment, selected, onSelect }: McqItemProps) {
  const answered = selected !== undefined;
  const options = useRef<HTMLFieldSetElement>(null);

  // The explanations above the pick push it down, off the screen on a phone.
  // The reader's own answer comes back into view, moving no more than it must.
  // Only for a pick: a question they return to opens at its top.
  const picked = useRef(false);
  useLayoutEffect(() => {
    if (!picked.current || selected === undefined) return;
    picked.current = false;
    const row = options.current?.querySelector("[data-picked]");
    row?.querySelector(".exam-note__text")?.scrollIntoView({ block: "nearest" });
    // Last, so that an explanation taller than the screen starts at its choice.
    row?.querySelector("label")?.scrollIntoView({ block: "nearest" });
  }, [selected]);

  return (
    <div className={`exam-mcq${answered ? " exam-mcq--answered" : ""}`}>
      <Prose className="exam-mcq__stem">{question.stem}</Prose>
      <fieldset ref={options} className="exam-mcq__options" onKeyDown={moveFocus}>
        <legend className="exam-sr-only">Answer choices</legend>
        {question.choices.map((choice) => {
          const inputId = `exam-${question.id}-${choice.id}`;
          const isPicked = choice.id === selected;
          const verdict = !answered
            ? null
            : choice.id === question.answer
              ? "correct"
              : isPicked
                ? "incorrect"
                : null;
          return (
            <div
              key={choice.id}
              className={`exam-mcq__option${verdict ? ` exam-mcq__option--${verdict}` : ""}`}
              data-picked={isPicked ? "" : undefined}
            >
              <span className="exam-mcq__radio">
                <input
                  type="radio"
                  id={inputId}
                  name={`exam-${question.id}`}
                  value={choice.id}
                  checked={isPicked}
                  aria-disabled={answered}
                  onChange={() => {
                    picked.current = true;
                    onSelect(choice.id);
                  }}
                />
                {verdict && (
                  <span className="exam-mcq__mark" aria-hidden="true">
                    {verdict === "correct" ? <Check strokeWidth={3.5} /> : <X strokeWidth={3.5} />}
                  </span>
                )}
              </span>
              <div className="exam-mcq__choice">
                <label htmlFor={inputId}>
                  {choice.text}
                  {verdict && (
                    <span className="exam-sr-only">
                      {verdict === "correct" ? " (correct answer)" : " (your answer, incorrect)"}
                    </span>
                  )}
                </label>
                {answered && (
                  <div className="exam-note">
                    <div className="exam-note__text">
                      {isPicked && (
                        <div className="exam-note__verdict">
                          {verdict === "correct" ? "Correct!" : "Not quite"}
                        </div>
                      )}
                      <Prose>{choice.note}</Prose>
                    </div>
                    {isPicked && <InlinePresets question={attachment} />}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </fieldset>
      <p className="exam-sr-only" role="status">
        {answered && (selected === question.answer ? "Correct." : "Not quite.")}
      </p>
      {answered && (
        <section className="exam-explanation" aria-label={`Explanation for ${attachment.label}`}>
          <h2>Explanation for {attachment.label}</h2>
          <Prose>{question.explanation}</Prose>
          <p className="exam-explanation__source">
            {question.id}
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
          </p>
        </section>
      )}
    </div>
  );
}
