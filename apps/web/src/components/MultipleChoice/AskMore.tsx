import React, { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { isCalculation } from "@site/src/components/AskAI/page";
import { presetsFor, FIRST_PRESETS } from "@site/src/components/AskAI/presets";
import {
  ASK_AI_NAME,
  askAboutQuestion,
  askPreset,
  getAskState,
  useAskAI,
  usedKey,
  type QuestionAttachment,
} from "@site/src/components/AskAI/store";
import styles from "./styles.module.css";

/**
 * Ways into Ask AI from a multiple-choice question once the reader has
 * answered, besides the button at the right of its label line (which also
 * closes the panel while it is open). Under the reader's own answer, after
 * its explanation: the question's suggested questions and "Ask your own
 * question" under an "Ask AI about ..." label. All in the text color, not
 * the link color, so they sit on the answer's green or red fill. The exam
 * view shows the same (src/components/Exam/components/McqItem.tsx).
 */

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
  // Whether the choices are amounts decides the third question. The exam view
  // says so itself; a chapter's page has the choices once it is running.
  const [onPage, setOnPage] = useState(false);
  useEffect(() => setOnPage(isCalculation(question.id)), [question.id]);
  const calculation = question.calculation ?? onPage;
  const presets = presetsFor({ question: question.id, calculation }).slice(0, FIRST_PRESETS);
  const attached = { ...question, calculation };
  const hat = useBaseUrl("/img/ask-ai/hat.webp");
  return (
    <div className={styles.askPresets} data-ask-ai-control="">
      <div className={styles.askPresetsLabel} aria-hidden="true">
        <img className={styles.askPresetsHat} src={hat} alt="" width={64} height={60} />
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
