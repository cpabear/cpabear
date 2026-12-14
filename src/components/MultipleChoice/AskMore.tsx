import React, { useEffect, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { isCalculation } from "@site/src/components/AskAI/page";
import { presetsFor, FIRST_PRESETS } from "@site/src/components/AskAI/presets";
import {
  ASK_AI_NAME,
  askAboutQuestion,
  askPreset,
  closeAskAI,
  getAskState,
  useAskAI,
  usedKey,
  type QuestionAttachment,
} from "@site/src/components/AskAI/store";
import styles from "./styles.module.css";

/**
 * Ways into Ask AI from a multiple-choice question once the reader has
 * answered, besides the button at the right of its label line. Under the
 * reader's own answer, after its explanation: the question's suggested
 * questions and "Ask your own question" under an "Ask AI about ..." label,
 * then Ask AI beside Try again. All in the text color, not the link color,
 * so they sit on the answer's green or red fill.
 */

/** Ask AI beside Try again: opens the panel about the question, or closes
 *  it when it is open, like the button on the label line. */
export function AskAIInline({
  question,
}: {
  question: QuestionAttachment;
}): React.JSX.Element {
  const { open } = useAskAI();
  return (
    <button
      type="button"
      className={styles.askInline}
      onClick={(event) => {
        event.stopPropagation();
        if (getAskState().open) closeAskAI();
        else askAboutQuestion(question);
      }}
      title={open ? `Close ${ASK_AI_NAME}` : `${ASK_AI_NAME} about ${question.label}`}
      aria-expanded={open}
      aria-controls="ask-ai-panel"
      data-ask-ai-control=""
    >
      <Sparkles aria-hidden />
      {ASK_AI_NAME}
    </button>
  );
}

/** Opens Ask AI about the question and asks one of its suggested
 *  questions. A reader who is not signed in reads its saved answer, within
 *  the day's soft limit (store.ts). */
function askFromQuestion(question: QuestionAttachment, presetId: string): void {
  askAboutQuestion(question);
  const state = getAskState();
  if (state.question) askPreset(presetId, state.question);
}

/** The question's suggested questions, then a way to ask anything else,
 *  as text buttons in the text color after an arrow. The ones already
 *  asked in this chat are gray. */
export function InlinePresets({
  question,
}: {
  question: QuestionAttachment;
}): React.JSX.Element {
  const { used, busy } = useAskAI();
  // Whether the choices are amounts decides the third question; the page
  // has the choices once it is running.
  const [calculation, setCalculation] = useState(false);
  useEffect(() => setCalculation(isCalculation(question.id)), [question.id]);
  const presets = presetsFor({ question: question.id, calculation }).slice(0, FIRST_PRESETS);
  const attached = { ...question, calculation };
  return (
    <div className={styles.askPresets} data-ask-ai-control="">
      <div className={styles.askPresetsLabel} aria-hidden="true">
        <Sparkles aria-hidden />
        {ASK_AI_NAME} about {question.label}
      </div>
      <ul className={styles.askPresetList} aria-label={`${ASK_AI_NAME} about ${question.label}`}>
        {presets.map((preset) => {
          const done = used.includes(usedKey(question.id, preset.id));
          return (
            <li key={preset.id}>
              <button
                type="button"
                className={styles.askPreset}
                data-used={done ? "" : undefined}
                disabled={busy}
                onClick={(event) => {
                  event.stopPropagation();
                  askFromQuestion(attached, preset.id);
                }}
              >
                {done ? (
                  <ArrowRight className={styles.askPresetIcon} role="img" aria-label="Asked:" />
                ) : (
                  <ArrowRight className={styles.askPresetIcon} aria-hidden />
                )}
                {preset.label}
              </button>
            </li>
          );
        })}
        <li>
          <button
            type="button"
            className={styles.askPreset}
            onClick={(event) => {
              event.stopPropagation();
              askAboutQuestion(attached);
            }}
          >
            <ArrowRight className={styles.askPresetIcon} aria-hidden />
            Ask your own question
          </button>
        </li>
      </ul>
    </div>
  );
}
