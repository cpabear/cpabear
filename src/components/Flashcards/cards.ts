import { questionShard, type AskAiQuestion } from "@site/src/components/AskAI/protocol";
import type { Deck, DeckSummary } from "@site/plugins/flashcards";

// A deck's cards, put together in the browser. Key ideas come with the page;
// the book's open-ended questions are read from the files the build writes
// for Ask AI (ask-ai-context/questions/), so the deck pages do not carry a
// second copy of them.

export type CardKind = "recall" | "problem";

export type StudyCard = {
  /** Names the card in the reader's progress: a key idea's deck and ID, or
   *  an open-ended question's ID. */
  key: string;
  /** The heading ID of the part of the chapter it tests. */
  section: string | null;
  front: string;
  back: string;
} & ({ kind: "recall" } | { kind: "problem"; id: string });

export const KIND_LABELS: Record<CardKind, string> = {
  recall: "Key ideas",
  problem: "Open-ended questions",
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
 *  the open-ended questions. */
export async function loadCards(deck: Deck): Promise<StudyCard[]> {
  const files = await Promise.all(
    [...new Set(deck.problemIds.map(questionShard))].map(
      async (shard) => [shard, await readShard(shard)] as const,
    ),
  );
  const byShard = new Map(files);

  const cards: StudyCard[] = deck.cards.map((card) => ({
    kind: "recall",
    key: `${deck.uid}/${card.id}`,
    section: card.section,
    front: card.front,
    back: card.back,
  }));
  for (const id of deck.problemIds) {
    const question = byShard.get(questionShard(id))?.[id];
    if (question?.kind !== "problem" || !question.answer) continue;
    cards.push({
      kind: "problem",
      key: id,
      id,
      section: question.section,
      front: unnumber(question.text),
      back: unnumber(question.answer),
    });
  }
  return cards;
}

export const number = (n: number) => n.toLocaleString("en-US");
export const plural = (n: number, one: string, many = `${one}s`) => `${number(n)} ${n === 1 ? one : many}`;

/** "23 key ideas and 4 open-ended questions". */
export function deckLine(deck: Pick<DeckSummary, "recall" | "problems">): string {
  return [
    deck.recall > 0 ? plural(deck.recall, "key idea") : null,
    deck.problems > 0 ? plural(deck.problems, "open-ended question") : null,
  ]
    .filter((part): part is string => part !== null)
    .join(" and ");
}
