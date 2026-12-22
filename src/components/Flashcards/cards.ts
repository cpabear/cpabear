import { questionShard, type AskAiQuestion } from "@site/src/components/AskAI/protocol";
import type { Deck, DeckSummary } from "@site/plugins/flashcards";

// A deck's cards, put together in the browser. Key ideas come with the page;
// the book's open-ended questions are read from the files the build writes
// for Ask AI (ask-ai-context/questions/), so the deck pages do not carry a
// second copy of them.

export type CardKind = "recall" | "problem";

export type StudyCard = {
  kind: CardKind;
  /** Names the card in its address: a key idea's ID in its deck, or an
   *  open-ended question's ID. */
  id: string;
  /** Names the card in the outline. */
  title: string;
  /** The outline's heading over the card. */
  group: string;
  /** Where the book teaches or asks it. */
  bookUrl: string;
  /** The heading that link leads to, for a key idea. */
  bookSection: string | null;
  front: string;
  back: string;
};

const PROBLEMS_GROUP = "Open-ended questions";

/** The key ideas, in the chapter's order. */
export function ideaCards(deck: Deck): StudyCard[] {
  return deck.cards.map((card) => {
    const heading = card.section ? deck.sections[card.section] : undefined;
    return {
      kind: "recall",
      id: card.id,
      title: card.title,
      group: heading?.group ?? deck.title,
      bookUrl: card.section ? `${deck.chapterUrl}#${card.section}` : deck.chapterUrl,
      bookSection: heading?.text ?? null,
      front: card.front,
      back: card.back,
    };
  });
}

async function readShard(shard: string): Promise<Record<string, AskAiQuestion>> {
  const response = await fetch(`/ask-ai-context/questions/${shard}.json`);
  if (!response.ok) throw new Error(`questions ${shard}: ${response.status}`);
  return (await response.json()) as Record<string, AskAiQuestion>;
}

/** An open-ended question and its answer are kept as items of a numbered
 *  list ("1. ..."); a card shows them alone. */
const unnumber = (text: string) => text.replace(/^\s*\d+\.\s+/, "");

/** A question's opening words, without Markdown, for the outline. */
function opening(text: string): string {
  const words = text
    .split(/\n\s*\n/)[0]
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*`]/g, "")
    .replace(/\\(.)/g, "$1")
    .split(/\s+/);
  return words.length > 10 ? `${words.slice(0, 9).join(" ").replace(/[,;:.]$/, "")}...` : words.join(" ");
}

/** The chapter's open-ended questions, in its order. */
export async function loadProblemCards(deck: Deck): Promise<StudyCard[]> {
  const shards = [...new Set(deck.problemIds.map(questionShard))];
  const files = await Promise.all(shards.map(async (shard) => [shard, await readShard(shard)] as const));
  const byShard = new Map(files);
  return deck.problemIds.flatMap((id): StudyCard[] => {
    const question = byShard.get(questionShard(id))?.[id];
    if (question?.kind !== "problem" || !question.answer) return [];
    const front = unnumber(question.text);
    return [
      {
        kind: "problem",
        id,
        title: opening(front),
        group: PROBLEMS_GROUP,
        bookUrl: `${deck.chapterUrl}#${id}`,
        bookSection: null,
        front,
        back: unnumber(question.answer),
      },
    ];
  });
}

/** The cards in an order the seed decides, so a shuffled deck keeps its order
 *  when the reader goes back, reloads the page, or shares its address. */
export function shuffled<T>(items: T[], seed: number): T[] {
  let state = seed >>> 0;
  // Mulberry32: a small generator that gives the same numbers for a seed.
  const random = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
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
