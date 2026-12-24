import type { FlashcardChapter, SectionOutline } from "@site/plugins/flashcards";
import type { Pick } from "@site/src/components/ChapterPicker/picks";
import { cardKey, STUDY_PATH } from "./address";

// What the reader studies, as the pages' addresses hold it:
//
//   /flashcards/far?deck=far-inventory,far-cash-and-receivables
//   /flashcards/study?deck=far-inventory,far-cash-and-receivables&shuffle=1234&card=far-cash-and-receivables.kiting
//
// `deck` is a list of chapters (src/components/ChapterPicker/picks.ts).
// `shuffle` is a seed that decides the order of the cards, and `card` is the
// one on screen.

export type StudyCard = {
  /** The card's address (address.ts). */
  key: string;
  /** Its ID in its chapter. */
  id: string;
  title: string;
  /** The chapter's heading it is listed under. */
  group: string;
  /** Whether it is worked with numbers, which decides Ask AI's suggested
   *  questions for it. */
  calculation: boolean;
  chapter: FlashcardChapter;
};

export const countCards = (chapters: FlashcardChapter[]): number =>
  chapters.reduce((sum, chapter) => sum + chapter.cards, 0);

/** Every card of the chapters picked, in the book's order. */
export function cardsOf(
  picks: Pick<FlashcardChapter>[],
  outlines: ReadonlyMap<string, SectionOutline>,
): StudyCard[] {
  return picks.flatMap(({ exam, chapters }) =>
    chapters.flatMap((chapter) => {
      const outline = outlines.get(exam)?.[chapter.uid];
      if (!outline) return [];
      return outline.cards.map(([id, title, group, calculation]) => ({
        key: cardKey(chapter.uid, id),
        id,
        title,
        group: outline.groups[group],
        calculation: calculation === 1,
        chapter,
      }));
    }),
  );
}

// The addresses are put together by hand, since URLSearchParams would write
// the commas as %2C. Every part is lowercase words, hyphens, and numbers, so
// nothing needs escaping.

export function studyUrl(deck: string, seed: number | null, card?: StudyCard | null): string {
  return [
    `${STUDY_PATH}?deck=${deck}`,
    seed ? `shuffle=${seed}` : null,
    card ? `card=${card.key}` : null,
  ]
    .filter((part) => part !== null)
    .join("&");
}

export function pickerUrl(section: string, deck: string): string {
  return `/flashcards/${section}${deck ? `?deck=${deck}` : ""}`;
}
