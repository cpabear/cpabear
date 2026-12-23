import type { Exam } from "./types";

export interface SessionState {
  itemIndex: number;
  /** Question id to chosen choice id. A question with an answer shows its result. */
  answers: Record<string, string>;
  /** Question ids the candidate set a reminder on. */
  reminders: Record<string, true>;
}

export type SessionAction =
  | { type: "answer"; questionId: string; choiceId: string }
  | { type: "clearAnswer"; questionId: string }
  | { type: "toggleReminder"; questionId: string }
  | { type: "goTo"; itemIndex: number };

/** A new session, on the given question if the test has it. */
export function initialSession(exam: Exam, startAt?: string): SessionState {
  const start = exam.questions.findIndex((question) => question.id === startAt);
  return { itemIndex: Math.max(start, 0), answers: {}, reminders: {} };
}

function without<T>(record: Record<string, T>, id: string): Record<string, T> {
  const next = { ...record };
  delete next[id];
  return next;
}

export function sessionReducer(exam: Exam) {
  return (state: SessionState, action: SessionAction): SessionState => {
    switch (action.type) {
      case "answer":
        // The result shows as soon as a choice is picked, so the pick stands
        // until the reader clears it to try again.
        if (action.questionId in state.answers) return state;
        return { ...state, answers: { ...state.answers, [action.questionId]: action.choiceId } };
      case "clearAnswer":
        return { ...state, answers: without(state.answers, action.questionId) };
      case "toggleReminder":
        return {
          ...state,
          reminders:
            action.questionId in state.reminders
              ? without(state.reminders, action.questionId)
              : { ...state.reminders, [action.questionId]: true },
        };
      case "goTo": {
        const last = exam.questions.length - 1;
        return { ...state, itemIndex: Math.min(Math.max(action.itemIndex, 0), last) };
      }
    }
  };
}
