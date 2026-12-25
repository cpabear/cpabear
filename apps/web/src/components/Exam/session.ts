import type { ResponseChanges, Responses } from "@cpabear/core/simulation/types";
import type { Exam } from "./types";

export interface SessionState {
  itemIndex: number;
  /** Multiple-choice question id to chosen choice id. A question with an answer shows its result. */
  answers: Record<string, string>;
  /** Simulation id to the responses given in it. An entry is never empty. */
  responses: Record<string, Responses>;
  /** Simulation ids whose correct answer the reader has opened. */
  revealed: Record<string, true>;
  /** Simulation id to how many times the reader has started it over. */
  restarts: Record<string, number>;
  /** Question ids the candidate set a reminder on. */
  reminders: Record<string, true>;
}

export type SessionAction =
  | { type: "answer"; questionId: string; choiceId: string }
  | { type: "respond"; questionId: string; changes: ResponseChanges }
  | { type: "reveal"; questionId: string }
  | { type: "clear"; questionId: string }
  | { type: "toggleReminder"; questionId: string }
  | { type: "goTo"; itemIndex: number };

/** A new session, on the given question if the test has it. */
export function initialSession(exam: Exam, startAt?: string): SessionState {
  const start = exam.items.findIndex((item) => item.id === startAt);
  return {
    itemIndex: Math.max(start, 0),
    answers: {},
    responses: {},
    revealed: {},
    restarts: {},
    reminders: {},
  };
}

function without<T>(record: Record<string, T>, id: string): Record<string, T> {
  if (!(id in record)) return record;
  const next = { ...record };
  delete next[id];
  return next;
}

/** Applies changes to a simulation's responses; null removes a response. */
function applyChanges(responses: Responses | undefined, changes: ResponseChanges): Responses {
  const next = { ...responses };
  for (const [id, value] of Object.entries(changes)) {
    if (value === null) delete next[id];
    else next[id] = value;
  }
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
      case "respond": {
        const next = applyChanges(state.responses[action.questionId], action.changes);
        return {
          ...state,
          // A simulation with every response cleared is unattempted again.
          responses:
            Object.keys(next).length === 0
              ? without(state.responses, action.questionId)
              : { ...state.responses, [action.questionId]: next },
        };
      }
      case "reveal":
        if (action.questionId in state.revealed) return state;
        return { ...state, revealed: { ...state.revealed, [action.questionId]: true } };
      case "clear": {
        const { questionId } = action;
        return {
          ...state,
          answers: without(state.answers, questionId),
          responses: without(state.responses, questionId),
          revealed: without(state.revealed, questionId),
          restarts: { ...state.restarts, [questionId]: (state.restarts[questionId] ?? 0) + 1 },
        };
      }
      case "toggleReminder":
        return {
          ...state,
          reminders:
            action.questionId in state.reminders
              ? without(state.reminders, action.questionId)
              : { ...state.reminders, [action.questionId]: true },
        };
      case "goTo": {
        const last = exam.items.length - 1;
        return { ...state, itemIndex: Math.min(Math.max(action.itemIndex, 0), last) };
      }
    }
  };
}
