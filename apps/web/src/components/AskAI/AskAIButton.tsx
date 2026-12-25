import React from "react";
import clsx from "clsx";
import { Sparkles } from "lucide-react";
import {
  ASK_AI_NAME,
  askAboutQuestion,
  closeAskAI,
  getAskState,
  useAskAI,
  type QuestionAttachment,
} from "./store";
import styles from "./buttons.module.css";

/**
 * The "Ask AI" text button on a practice question: at the right of a
 * multiple-choice or open-ended question's label line. It opens the panel
 * about that question, with suggested questions for a multiple-choice one,
 * and closes the panel when it is open. Sizes are in em, so it follows the
 * reader's text size.
 */
export default function AskAIButton({
  question,
  className,
  compact = false,
}: {
  question: QuestionAttachment;
  className?: string;
  /** Show the icon alone on narrow phones. */
  compact?: boolean;
}): React.JSX.Element {
  const { open } = useAskAI();
  return (
    <button
      type="button"
      className={clsx("cpab-tap", styles.questionButton, compact && styles.compact, className)}
      onClick={() => {
        if (getAskState().open) closeAskAI();
        else askAboutQuestion(question);
      }}
      title={open ? `Close ${ASK_AI_NAME}` : `${ASK_AI_NAME} about ${question.label}`}
      aria-expanded={open}
      aria-controls="ask-ai-panel"
      data-pagefind-ignore="all"
      data-ask-ai-control=""
    >
      <Sparkles aria-hidden />
      <span className={styles.questionButtonText}>{ASK_AI_NAME}</span>
    </button>
  );
}
