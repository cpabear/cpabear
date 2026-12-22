import type {
  FlashcardCatalog,
  FlashcardChapter,
  SectionOutline,
} from "@site/plugins/flashcards";
import { examSection } from "@site/src/components/sections";

// What the reader studies, as the pages' addresses hold it:
//
//   /flashcards?section=far&deck=far-inventory,far-cash
//   /flashcards/study?deck=far-inventory,far-cash&shuffle=1234&card=far-cash.kiting
//
// `deck` is a list of chapters' uids, in which an exam section's ID stands
// for all of its chapters. `shuffle` is a seed that decides the order of the
// cards, and `card` is the one on screen.

export type StudyCard = {
  /** The card's address: its chapter's uid, a period, and its own ID. */
  key: string;
  /** Its ID in its chapter. */
  id: string;
  title: string;
  /** The chapter's heading it is listed under. */
  group: string;
  chapter: FlashcardChapter;
};

/** The chapters picked from one exam section. */
export type Pick = { exam: string; chapters: FlashcardChapter[]; whole: boolean };

export const chaptersOf = (section: FlashcardCatalog[number]): FlashcardChapter[] =>
  section.parts.flatMap((part) => part.chapters);

/** The chapters a `deck` names, in the book's order. */
export function readDeck(catalog: FlashcardCatalog, deck: string | null): Pick[] {
  const names = new Set((deck ?? "").split(","));
  return catalog.flatMap((section): Pick[] => {
    const all = chaptersOf(section);
    const picked = names.has(section.id) ? all : all.filter((chapter) => names.has(chapter.uid));
    if (picked.length === 0) return [];
    return [{ exam: section.id, chapters: picked, whole: picked.length === all.length }];
  });
}

/** The `deck` for a set of chapters' uids. */
export function writeDeck(catalog: FlashcardCatalog, uids: ReadonlySet<string>): string {
  return catalog
    .flatMap((section) => {
      const all = chaptersOf(section).map((chapter) => chapter.uid);
      const picked = all.filter((uid) => uids.has(uid));
      return picked.length > 0 && picked.length === all.length ? [section.id] : picked;
    })
    .join(",");
}

export const countCards = (chapters: FlashcardChapter[]): number =>
  chapters.reduce((sum, chapter) => sum + chapter.cards, 0);

/** "Inventory", "All of FAR", or "3 chapters". */
export function deckName(picks: Pick[]): string {
  const chapters = picks.flatMap((pick) => pick.chapters);
  if (chapters.length === 1) return chapters[0].title;
  if (picks.length === 1 && picks[0].whole) return `All of ${examSection(picks[0].exam).code}`;
  return plural(chapters.length, "chapter");
}

/** Every card of the chapters picked, in the book's order. */
export function cardsOf(picks: Pick[], outlines: ReadonlyMap<string, SectionOutline>): StudyCard[] {
  return picks.flatMap(({ exam, chapters }) =>
    chapters.flatMap((chapter) => {
      const outline = outlines.get(exam)?.[chapter.uid];
      if (!outline) return [];
      return outline.cards.map(([id, title, group]) => ({
        key: `${chapter.uid}.${id}`,
        id,
        title,
        group: outline.groups[group],
        chapter,
      }));
    }),
  );
}

// The addresses are put together by hand, since URLSearchParams would write
// the commas as %2C. Every part is lowercase words, hyphens, and numbers,
// besides an open-ended question's ID, so nothing needs escaping.

export function studyUrl(deck: string, seed: number | null, card?: StudyCard | null): string {
  return [
    `/flashcards/study?deck=${deck}`,
    seed ? `shuffle=${seed}` : null,
    card ? `card=${card.key}` : null,
  ]
    .filter((part) => part !== null)
    .join("&");
}

export function pickerUrl(section: string, deck: string): string {
  return `/flashcards?section=${section}${deck ? `&deck=${deck}` : ""}`;
}

export const newSeed = (): number => 1 + Math.floor(Math.random() * 9999);

export function readSeed(value: string | null): number | null {
  return value && /^[1-9]\d{0,8}$/.test(value) ? Number(value) : null;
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

export const number = (n: number): string => n.toLocaleString("en-US");
export const plural = (n: number, one: string): string => `${number(n)} ${one}${n === 1 ? "" : "s"}`;
