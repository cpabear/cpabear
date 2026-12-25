import { useEffect } from "react";
import { setAskScreen } from "@site/src/components/AskAI/screen";
import { onLeaveToSignIn } from "@site/src/components/AskAI/store";
import { keepWork, useKeptWork } from "@site/src/components/Practice/keptWork";
import type { StudyCard } from "@cpabear/core/flashcards/session";

const PIECE = "flashcard";

/** The card that was turned over when the reader left to sign in to Ask AI,
 *  once they are back. */
export function useKeptTurned(): string | null {
  return useKeptWork<string>(PIECE);
}

/**
 * Tells Ask AI which card is on screen (src/components/AskAI/screen.ts), and
 * whether it is turned over, so that it knows whether the reader sees the
 * answer. Also keeps the side that is up when they leave the page to sign in
 * to Ask AI. The card itself is in the page's address.
 */
export function useAskAi(card: StudyCard, turned: boolean): void {
  useEffect(() => {
    setAskScreen({
      kind: "flashcards",
      title: card.chapter.title,
      question: {
        id: card.key,
        kind: "flashcard",
        label: card.title,
        calculation: card.calculation,
      },
      workOn: (id) => (id === card.key ? { answerShown: turned } : {}),
    });
    return onLeaveToSignIn(() => {
      if (turned) keepWork(PIECE, card.key);
    });
  }, [card, turned]);

  useEffect(() => () => setAskScreen(null), []);
}
