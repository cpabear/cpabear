import React, {
  Children,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react";
import { ChevronDown } from "lucide-react";
import AskAIButton from "@site/src/components/AskAI/AskAIButton";
import styles from "./styles.module.css";

/**
 * An open-ended practice question with its answer under it, behind a "Show
 * answer" toggle. Chapters do not use it directly: authors write the
 * questions as a numbered list and the answers in one :::tip[Answers] block,
 * and plugins/remark-practice-answers.ts pairs them at build time, passing
 * the answer as a child `div` marked `data-practice="answer"`.
 *
 * The toggle is a native <details>, so it works before the page's scripts
 * load, and the answer is in the page for search and for a reader's
 * browser to find.
 */

type AnswerProps = { "data-practice"?: string; children?: ReactNode };

function isAnswer(child: ReactNode): child is ReactElement<AnswerProps> {
  return (
    isValidElement<AnswerProps>(child) &&
    child.props["data-practice"] === "answer"
  );
}

export interface PracticeQuestionProps {
  /** The question's fixed ID, such as "PRB-BAR-00004" (see "Question IDs" in
   *  AGENTS.md). */
  id?: string;
  /** Its number in the chapter's list. */
  number?: string;
  /** The label to show in place of "Question 1", such as on the home page. */
  label?: string;
  children?: ReactNode;
}

export default function PracticeQuestion({
  id,
  number,
  label = `Question ${number}`,
  children,
}: PracticeQuestionProps): React.JSX.Element {
  const parts = Children.toArray(children);
  const answer = parts.find(isAnswer);
  const question = parts.filter((part) => !isAnswer(part));

  return (
    // data-question and its label tell Ask AI which question is on screen
    // (src/components/AskAI/page.ts).
    <div
      id={id}
      className={styles.question}
      data-question="problem"
      data-question-label={label}
    >
      <div className={styles.label}>
        <span className={styles.number}>{label}</span>
        {/* Plain text, not a link: a link to the question would go nowhere
            new. */}
        {id ? <span className={styles.idText}>{id}</span> : null}
        {id ? (
          <AskAIButton
            className={styles.askAi}
            question={{ id, label, kind: "problem" }}
          />
        ) : null}
      </div>
      <div className={styles.text}>{question}</div>
      {answer ? (
        <details className={styles.answer}>
          <summary className={styles.toggle}>
            <span className={styles.show}>Show answer</span>
            <span className={styles.hide}>Hide answer</span>
            <ChevronDown className={styles.chevron} aria-hidden />
          </summary>
          <div className={styles.answerText}>{answer.props.children}</div>
        </details>
      ) : null}
    </div>
  );
}
