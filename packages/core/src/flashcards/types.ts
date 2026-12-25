// The flashcards as the build writes them (apps/web/plugins/flashcards.ts) and
// the study view reads them: the catalog of chapters, an outline for each exam
// section, and each chapter's cards.

export type FlashcardChapter = {
  uid: string;
  title: string;
  /** The chapter's page in the book. */
  url: string;
  /** How many cards it has. */
  cards: number;
};
export type FlashcardPart = { label: string; chapters: FlashcardChapter[] };
export type FlashcardSection = { id: string; parts: FlashcardPart[] };
/** Every chapter with cards, by exam section and part, in the book's order. */
export type FlashcardCatalog = FlashcardSection[];

/** A card in an outline: its ID, its title, and which of its chapter's
 *  headings (by position in `groups`) it is listed under. */
export type OutlineCard = [id: string, title: string, group: number, calculation: 0 | 1];
export type ChapterOutline = { groups: string[]; cards: OutlineCard[] };
/** An exam section's outline: each chapter's, by uid. */
export type SectionOutline = Record<string, ChapterOutline>;

export type CardText = {
  front: string;
  back: string;
  /** The heading of the chapter it tests, by ID and text, for the link to
   *  the book. */
  section: [id: string, text: string];
};
/** A chapter's cards' text, by card ID. */
export type ChapterCards = Record<string, CardText>;
