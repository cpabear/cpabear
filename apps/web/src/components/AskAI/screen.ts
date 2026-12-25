import { useSyncExternalStore } from "react";
import type { ReaderWork } from "@cpabear/core/ask-ai/protocol";
import type { QuestionAttachment } from "./store";

// A screen that shows one question at a time in place of a page of the book:
// the exam view of a practice set or session (src/components/Exam), or the
// flashcards (src/components/Flashcards). While one is up, Ask AI reads the
// question on it (page.ts) instead of measuring the page. The screen says what
// it shows and what the reader has done there, so nothing here or in page.ts
// reads its markup.

export type AskScreen = {
  /** The exam view covers the page and has a layout of its own beside the
   *  panel. The flashcards are a page of the site like a chapter. */
  kind: "exam" | "flashcards";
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

/** Calls back whenever the screen changes. */
export function onAskScreen(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getAskScreen(): AskScreen | null {
  return screen;
}

/** Which kind of screen is up, or null on a page of the book. */
export function useAskScreenKind(): AskScreen["kind"] | null {
  return useSyncExternalStore(
    onAskScreen,
    () => screen?.kind ?? null,
    () => null,
  );
}

/** Whether the exam view covers the page. */
export function useIsExam(): boolean {
  return useAskScreenKind() === "exam";
}
