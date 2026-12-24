import { useSyncExternalStore } from "react";
import type { ReaderWork } from "./protocol";
import type { QuestionAttachment } from "./store";

// A screen that covers the page and shows one question at a time: the exam
// view of a practice set or session (src/components/Exam). While one is up,
// Ask AI reads the question on it (page.ts) instead of measuring the page,
// which is hidden underneath. The screen says what it shows and what the
// reader has done there, so nothing here or in page.ts reads its markup.

export type AskScreen = {
  /** What the reader is practicing, such as "Inventory Practice Set". */
  title: string;
  /** The question on the screen, or null while it loads. */
  question: QuestionAttachment | null;
  /** The reader's work on a question of the test. */
  workOn: (id: string) => ReaderWork;
};

let screen: AskScreen | null = null;
const listeners = new Set<() => void>();

/** Puts a screen up, or says what it shows now. Null takes it down. */
export function setAskScreen(next: AskScreen | null): void {
  if (next === screen) return;
  screen = next;
  for (const listener of [...listeners]) listener();
  // The panel reads what is on screen again, as it does after a scroll.
  window.dispatchEvent(new Event("ask-ai-view"));
}

export function getAskScreen(): AskScreen | null {
  return screen;
}

/** Whether a screen covers the page. */
export function useIsAskScreen(): boolean {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => screen !== null,
    () => false,
  );
}
