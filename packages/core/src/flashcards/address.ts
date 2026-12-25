// How the study view's address names it and a card. The site, the build
// (apps/web/plugins/flashcards.ts), and the Worker, which reads the card a question to
// Ask AI is about, all import this file, so keep it free of other imports and
// of browser APIs.

/** The study view. */
export const STUDY_PATH = "/flashcards/study";

/** A card's key: its chapter's uid, a period, and its own ID
 *  (far-inventory.lifo-liquidation). Ask AI uses it as the card's question
 *  ID. */
const CARD_KEY = /^([a-z0-9]+(?:-[a-z0-9]+)*)\.[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function cardKey(chapter: string, id: string): string {
  return `${chapter}.${id}`;
}

/** The uid of the chapter a card belongs to, or null for an ID that is not a
 *  card's. */
export function cardChapter(key: string): string | null {
  return key.length <= 200 ? (CARD_KEY.exec(key)?.[1] ?? null) : null;
}
