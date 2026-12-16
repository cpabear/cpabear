import React, {
  Children,
  isValidElement,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";
import { Check, RotateCcw, ScrollText, X } from "lucide-react";
import AskAIButton from "@site/src/components/AskAI/AskAIButton";
import { reportAnswer } from "@site/src/components/AskAI/store";
import { InlinePresets } from "./AskMore";
import styles from "./styles.module.css";

/**
 * In-chapter multiple-choice question, copied from Dataslope's
 * `MultipleChoiceQuestion` (github.com/dataslope/dataslope,
 * app/_components/multipleChoice, MIT): the same badge, choice rows, verdict
 * colors, explanations, and "Try again" behavior. Unlike Dataslope's, it has
 * no card border, shadow, or side padding, so it keeps the full text width
 * on phones. Picking a choice locks the question, turns its circle into a
 * check or an x (and the right answer's into a check), and reveals every
 * choice's explanation, then the overall explanation. The picked choice's
 * explanation opens with "Correct!" or "Not quite" and ends with a button
 * to answer again: "Try again" after a wrong pick, "Reset question" after
 * the right one.
 *
 * Dataslope parses a Markdown string in the browser. Here the question is
 * written as ordinary MDX children in the same syntax, and
 * plugins/remark-multiple-choice.ts splits it at build time into the parts
 * this component reads: one stem, the options (each with its note), and the
 * overall explanation, as `div`s marked with `data-mcq`. The text goes
 * through the book's own pipeline, so dollar amounts, math, tables, links,
 * and `journal` fences work as they do in the rest of the chapter. See
 * "Practice Questions" in AGENTS.md for the syntax.
 */

type PartProps = {
  "data-mcq"?: string;
  "data-correct"?: string;
  children?: ReactNode;
};

type Part = ReactElement<PartProps>;

/** Choice verdict after the reader picks an answer. Drives each choice's
 *  color and glyph through `data-verdict` in the stylesheet. */
type Verdict =
  | "correct-selected"
  | "correct-missed"
  | "wrong-selected"
  | "neutral";

interface Option {
  label: ReactNode[];
  note: ReactNode;
  correct: boolean;
}

export interface MultipleChoiceProps {
  children?: ReactNode;
  /** The question's fixed ID, such as "MCQ-REG-00425" (see "Question IDs" in
   *  AGENTS.md). It becomes the card's anchor and shows in its header. */
  id?: string;
  /** Label shown in the top-left badge, such as "Practice Question 3" or
   *  "Review Question 1". plugins/remark-multiple-choice.ts numbers each
   *  question on the page and passes it; defaults to "Practice Question". */
  badge?: string;
}

function isPart(child: ReactNode, kind: string): child is Part {
  return isValidElement<PartProps>(child) && child.props["data-mcq"] === kind;
}

function partsOf(children: ReactNode, kind: string): Part[] {
  return Children.toArray(children).filter((child): child is Part =>
    isPart(child, kind),
  );
}

function readOptions(children: ReactNode): Option[] {
  return partsOf(children, "option").map((option) => {
    const content = Children.toArray(option.props.children);
    const note = content.find((child) => isPart(child, "note")) as
      | Part
      | undefined;
    return {
      label: content.filter((child) => !isPart(child, "note")),
      note: note?.props.children ?? null,
      correct: option.props["data-correct"] === "true",
    };
  });
}

function computeVerdict(
  option: Option,
  selected: boolean,
  submitted: boolean,
): Verdict {
  if (!submitted) return "neutral";
  if (option.correct && selected) return "correct-selected";
  if (option.correct && !selected) return "correct-missed";
  if (!option.correct && selected) return "wrong-selected";
  return "neutral";
}

export default function MultipleChoice({
  children,
  id,
  badge = "Practice Question",
}: MultipleChoiceProps): React.JSX.Element {
  const stem = partsOf(children, "stem")[0]?.props.children;
  const options = readOptions(children);
  const explanation = partsOf(children, "explanation")[0]?.props.children;

  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const groupName = useId();
  const cardRef = useRef<HTMLElement>(null);
  const question = id
    ? { id, label: badge, kind: "multiple-choice" as const }
    : null;

  // Ask AI tells the model whether the reader has answered, and with which
  // choice.
  useEffect(() => {
    if (id) reportAnswer(id, submitted ? selected : null);
  }, [id, submitted, selected]);

  const select = (index: number) => {
    // Picking a choice locks the card and reveals feedback; no Submit step.
    if (submitted) return;
    setSelected(index);
    setSubmitted(true);
  };

  const retry = () => {
    // Reset; the explanations hide again so the next attempt is not cued.
    setSelected(null);
    setSubmitted(false);
    requestAnimationFrame(() => {
      const card = cardRef.current;
      if (!card) return;
      // The button goes away with the explanations, so keyboard focus moves
      // to the first choice.
      card
        .querySelector<HTMLInputElement>('input[type="radio"]')
        ?.focus({ preventScroll: true });
      // The question shrinks when the explanations close. If its top is now
      // above the window, bring it back into view.
      if (card.getBoundingClientRect().top < 0) {
        card.scrollIntoView({ block: "start", behavior: "smooth" });
      }
    });
  };

  return (
    // Practice questions stay out of the search index, so a search lands on
    // the chapter text that teaches the idea.
    // data-question and its label tell Ask AI which question is on screen
    // (src/components/AskAI/page.ts).
    <div
      id={id}
      className={styles.cardShell}
      data-pagefind-ignore="all"
      data-question="multiple-choice"
      data-question-label={badge}
    >
      <section
        ref={cardRef}
        className={styles.card}
        aria-label="Multiple choice question"
      >
        {/* The label on the left and Ask AI on the right, joined by a line
            in the link color that fades toward the button. The question's
            ID sits under the label's text. */}
        <header className={styles.header}>
          <div className={styles.headerLine}>
            <span className={styles.badge}>
              <ScrollText aria-hidden />
              {badge}
            </span>
            <span className={styles.headerRule} aria-hidden="true" />
            {/* Ask AI works before the reader answers too: it can explain
                every choice or give a hint. */}
            {id ? (
              <span className={styles.headerEnd}>
                <AskAIButton compact question={question!} />
              </span>
            ) : null}
          </div>
          {/* Plain text, not a link: a link to the question would go nowhere
              new. */}
          {id ? (
            <div className={styles.idLine}>
              <span className={styles.idText}>{id}</span>
            </div>
          ) : null}
        </header>

        {stem ? (
          <div className={styles.body}>
            <div className={styles.bodyMd}>{stem}</div>
          </div>
        ) : null}

        {/* <div>s rather than <li>s so block-level content (a table or a
            journal entry) in a choice label is valid HTML. */}
        <div
          className={styles.choiceList}
          role="radiogroup"
          aria-label="Answer choices"
        >
          {options.map((option, index) => {
            const isSelected = selected === index;
            const verdict = computeVerdict(option, isSelected, submitted);
            const labelId = `${groupName}-${index}`;
            return (
              <div key={index} className={styles.choiceItem}>
                {/* <div> rather than <label> for valid block-level HTML; the
                    outer div handles clicks, and stopPropagation on the input
                    prevents a double toggle. */}
                <div
                  className={styles.choice}
                  data-locked={submitted ? "true" : "false"}
                  data-verdict={verdict}
                  onClick={() => !submitted && select(index)}
                >
                  {/* Once answered, the picked choice's circle, and the
                      right answer's when the pick was wrong, turns into a
                      check or an x over the radio. */}
                  <span className={styles.choiceRadio}>
                    <input
                      className={styles.choiceInput}
                      type="radio"
                      name={groupName}
                      value={index}
                      checked={isSelected}
                      disabled={submitted}
                      aria-labelledby={labelId}
                      onChange={() => select(index)}
                      onClick={(event) => event.stopPropagation()}
                    />
                    {submitted && verdict !== "neutral" ? (
                      <span
                        className={styles.choiceMark}
                        role="img"
                        aria-label={
                          verdict === "wrong-selected"
                            ? "Incorrect choice"
                            : "Correct choice"
                        }
                      >
                        {verdict === "wrong-selected" ? (
                          <X strokeWidth={3.5} aria-hidden />
                        ) : (
                          <Check strokeWidth={3.5} aria-hidden />
                        )}
                      </span>
                    ) : null}
                  </span>
                  <div className={styles.choiceContent}>
                    {/* On the picked choice, a way to answer again sits in
                        the top right corner of its row, beside the choice. */}
                    <div className={styles.choiceLabelRow}>
                      <div id={labelId} className={styles.choiceLabel}>
                        {option.label}
                      </div>
                      {submitted && isSelected ? (
                        <button
                          type="button"
                          className={styles.retryBtn}
                          onClick={(event) => {
                            event.stopPropagation();
                            retry();
                          }}
                        >
                          <RotateCcw aria-hidden />
                          {option.correct ? "Reset question" : "Try again"}
                        </button>
                      ) : null}
                    </div>
                    {/* The picked choice's explanation opens with the
                        verdict. role="status" announces it to screen
                        readers. */}
                    {submitted && (option.note || isSelected) ? (
                      <div className={styles.choiceExplanation}>
                        {/* The verdict and the explanation carry the bar;
                            the suggested questions below it do not. */}
                        <div className={styles.choiceExplanationText}>
                          {isSelected ? (
                            <div
                              className={styles.verdict}
                              data-state={option.correct ? "pass" : "fail"}
                              role="status"
                            >
                              {option.correct ? "Correct!" : "Not quite"}
                            </div>
                          ) : null}
                          {option.note}
                        </div>
                        {/* Under the reader's own answer, where they finish
                            reading: the suggested questions for Ask AI. */}
                        {isSelected && question ? (
                          <InlinePresets question={question} />
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {submitted && explanation ? (
          <div className={styles.overall}>
            {/* Names the question, such as "Explanation for Practice Question 3",
                so a reader scrolling back up knows which question it explains. */}
            <div className={styles.overallLabel}>Explanation for {badge}</div>
            <div className={styles.overallBody}>{explanation}</div>
          </div>
        ) : null}

      </section>
    </div>
  );
}
