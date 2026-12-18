import { questionShard, type AskAiQuestion } from "@site/src/components/AskAI/protocol";
import type { Deck, DeckSummary } from "@site/plugins/flashcards";

// A deck's cards, put together in the browser. Recall cards come with the
// page; the book's questions are read from the files the build writes for
// Ask AI (ask-ai-context/questions/), so the deck pages do not carry a second
// copy of every question.

export type CardKind = "recall" | "problem" | "question";

type Base = {
  /** Names the card in the reader's progress: a question's ID, or a recall
   *  card's deck and ID. */
  key: string;
  /** The heading ID of the part of the chapter it tests. */
  section: string | null;
};

export type StudyCard = Base &
  (
    | { kind: "recall"; front: string; back: string }
    | { kind: "problem"; id: string; front: string; back: string }
    | {
        kind: "question";
        id: string;
        stem: string;
        choices: { text: string; note: string; correct: boolean }[];
        explanation: string;
        /** In the chapter's practice set, not the chapter. */
        inSet: boolean;
      }
  );

export const KIND_LABELS: Record<CardKind, string> = {
  recall: "Key ideas",
  problem: "Open-ended questions",
  question: "Multiple-choice questions",
};

const shards = new Map<string, Promise<Record<string, AskAiQuestion>>>();

function readShard(shard: string): Promise<Record<string, AskAiQuestion>> {
  let pending = shards.get(shard);
  if (!pending) {
    pending = fetch(`/ask-ai-context/questions/${shard}.json`).then((response) => {
      if (!response.ok) throw new Error(`questions ${shard}: ${response.status}`);
      return response.json() as Promise<Record<string, AskAiQuestion>>;
    });
    pending.catch(() => shards.delete(shard));
    shards.set(shard, pending);
  }
  return pending;
}

/** An open-ended question and its answer are kept as items of a numbered
 *  list ("1. ..."); a card shows them alone. */
const unnumber = (text: string) => text.replace(/^\s*\d+\.\s+/, "");

/** Every card of a deck, in the book's order: the key ideas first, then
 *  the open-ended questions, then the multiple-choice questions. */
export async function loadCards(deck: Deck): Promise<StudyCard[]> {
  const ids = deck.questionIds;
  const files = await Promise.all(
    [...new Set(ids.map(questionShard))].map(async (shard) => [shard, await readShard(shard)] as const),
  );
  const byShard = new Map(files);
  const inSet = new Set(deck.setIds);

  const recall: StudyCard[] = deck.cards.map((card) => ({
    kind: "recall",
    key: `${deck.uid}/${card.id}`,
    section: card.section,
    front: card.front,
    back: card.back,
  }));
  const problems: StudyCard[] = [];
  const questions: StudyCard[] = [];
  for (const id of ids) {
    const question = byShard.get(questionShard(id))?.[id];
    if (!question) continue;
    if (question.kind === "problem" && question.answer) {
      problems.push({
        kind: "problem",
        key: id,
        id,
        section: question.section,
        front: unnumber(question.text),
        back: unnumber(question.answer),
      });
    } else if (question.kind === "multiple-choice") {
      questions.push({
        kind: "question",
        key: id,
        id,
        section: question.section,
        stem: question.stem,
        choices: question.choices,
        explanation: question.explanation,
        inSet: inSet.has(id),
      });
    }
  }
  return [...recall, ...problems, ...questions];
}

export const number = (n: number) => n.toLocaleString("en-US");
export const plural = (n: number, one: string, many = `${one}s`) => `${number(n)} ${n === 1 ? one : many}`;

export function deckSize(deck: DeckSummary): number {
  return deck.recall + deck.problems + deck.questions;
}

/** "23 key ideas, 4 open-ended questions, and 38 multiple-choice questions". */
export function deckLine(deck: Pick<DeckSummary, "recall" | "problems" | "questions">): string {
  const parts = [
    deck.recall > 0 ? plural(deck.recall, "key idea") : null,
    deck.problems > 0 ? plural(deck.problems, "open-ended question") : null,
    deck.questions > 0 ? plural(deck.questions, "multiple-choice question") : null,
  ].filter((part): part is string => part !== null);
  if (parts.length <= 2) return parts.join(" and ");
  return `${parts.slice(0, -1).join(", ")}, and ${parts[parts.length - 1]}`;
}
