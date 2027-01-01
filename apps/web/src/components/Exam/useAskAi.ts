import { useEffect, useRef } from "react";

import { isCalculationChoices } from "@cpabear/core/ask-ai/presets";
import type { ReaderWork } from "@cpabear/core/ask-ai/protocol";
import { setAskScreen } from "@site/src/components/AskAI/screen";
import { type QuestionAttachment, onLeaveToSignIn } from "@site/src/components/AskAI/store";
import { keepWork, useKeptWork } from "@site/src/components/Practice/keptWork";
import { textOf } from "@site/src/components/Practice/textbook";
import type { TestClock, Times } from "./clock";
import type { SessionState } from "./session";
import type { Exam, Question } from "./types";

/** The test as the reader left it, for the way back from the sign-in page. */
interface KeptTest {
  session: SessionState;
  times: Times;
}

const PIECE = "exam";

/** The test the reader left to sign in to Ask AI, once they are back on it. */
export function useKeptTest(exam: Exam): KeptTest | null {
  const kept = useKeptWork<KeptTest>(PIECE);
  return kept && exam.items[kept.session.itemIndex] ? kept : null;
}

/** What Ask AI calls a question of the test. */
export function attachmentOf(question: Question, number: number): QuestionAttachment {
  const label = `Question ${number}`;
  return question.kind === "tbs"
    ? { id: question.id, kind: "simulation", label }
    : {
        id: question.id,
        kind: "multiple-choice",
        label,
        calculation: isCalculationChoices(question.choices.map(({ text }) => textOf(text))),
      };
}

function workOn(id: string, question: Question | null, session: SessionState): ReaderWork {
  if (id.startsWith("TBS-")) {
    return { work: { responses: session.responses[id] ?? {}, checked: id in session.revealed } };
  }
  const picked =
    question?.kind === "mcq"
      ? question.choices.findIndex((choice) => choice.id === session.answers[id])
      : -1;
  return { picked: picked < 0 ? null : picked };
}

/**
 * Tells Ask AI what the exam's screen shows (src/components/AskAI/screen.ts):
 * the question the reader is on, and what they have done with it. Also keeps
 * the test when they leave the page to sign in to Ask AI.
 */
export function useAskAi(props: {
  exam: Exam;
  visible: boolean;
  session: SessionState;
  question: Question | null;
  questionOf: (questionId: string) => Question | null;
  clock: TestClock;
}) {
  const { exam, visible, session, question } = props;
  const latest = useRef(props);
  latest.current = props;

  const number = session.itemIndex + 1;
  const { answers, responses, revealed } = session;
  useEffect(() => {
    if (!visible) return;
    setAskScreen({
      kind: "exam",
      title: exam.title,
      question: question && attachmentOf(question, number),
      workOn: (id) => workOn(id, latest.current.questionOf(id), latest.current.session),
    });
  }, [visible, exam.title, question, number, answers, responses, revealed]);

  useEffect(() => {
    if (!visible) return;
    const stay = onLeaveToSignIn(() => {
      const { session: now, clock } = latest.current;
      keepWork(PIECE, { session: now, times: clock.times } satisfies KeptTest);
    });
    return () => {
      stay();
      setAskScreen(null);
    };
  }, [visible]);
}
