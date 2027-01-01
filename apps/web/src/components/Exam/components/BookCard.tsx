import type { ReactNode } from "react";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import { ASK_AI_NAME, toggleAskAI, useAskAI } from "@site/src/components/AskAI/store";
import { RibbonIcon } from "../icons";

// The top and the foot of the question's card in the book's look. The CPA
// exam's has arrows on both sides of a large number in their place
// (ExamShell.tsx). Set in book.css.

/** Which question it is, a reminder to come back to it, the timer, and Ask AI. */
export function CardHead(props: {
  number: number;
  total: number;
  reminder: boolean;
  onToggleReminder: () => void;
  timer: ReactNode;
}) {
  return (
    <div className="exam-card__head">
      <h2 className="exam-card__name">
        Question {props.number} <span>of {props.total}</span>
      </h2>
      <button
        type="button"
        className={`cpab-tap exam-mark${props.reminder ? " exam-mark--set" : ""}`}
        aria-label="Reminder"
        title={props.reminder ? "Remove the reminder" : "Remind me to come back"}
        aria-pressed={props.reminder}
        onClick={props.onToggleReminder}
      >
        <RibbonIcon />
      </button>
      {props.timer}
      <AskButton />
    </div>
  );
}

/** Opens the Ask AI panel, and says that it closes it while it is open. */
function AskButton() {
  const { open } = useAskAI();
  const hat = useBaseUrl("/img/ask-ai/hat.webp");
  return (
    <button
      type="button"
      className="exam-ask"
      aria-expanded={open}
      aria-controls="ask-ai-panel"
      data-ask-ai-toggle="exam"
      data-ask-ai-control=""
      onClick={toggleAskAI}
    >
      {open ? <X aria-hidden /> : <img src={hat} alt="" width={64} height={60} />}
      {open ? `Close ${ASK_AI_NAME}` : ASK_AI_NAME}
    </button>
  );
}

/** Previous and Next, and once there is a result, the button to answer again. */
export function CardFoot(props: {
  onPrevious: (() => void) | null;
  onNext: (() => void) | null;
  retry: { label: string; onClick: () => void } | null;
}) {
  const { onPrevious, onNext, retry } = props;
  return (
    <div className="exam-card__footer">
      <button
        type="button"
        className="exam-step"
        aria-label="Go to previous question"
        disabled={!onPrevious}
        onClick={onPrevious ?? undefined}
      >
        <ChevronLeft aria-hidden />
        Previous
      </button>
      <button
        type="button"
        className="exam-step"
        aria-label="Go to next question"
        disabled={!onNext}
        onClick={onNext ?? undefined}
      >
        Next
        <ChevronRight aria-hidden />
      </button>
      {retry && (
        <button type="button" className="exam-button exam-card__retry" onClick={retry.onClick}>
          {retry.label}
        </button>
      )}
    </div>
  );
}
