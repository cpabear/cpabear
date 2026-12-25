import type { RichText } from "./rich-text";
import type { Catalog } from "./picks";
import type { FlashcardChapter } from "./flashcards/types";
import type { Newest, PracticeChapter } from "./practice/session";

// The book as the apps download it: a catalog, and two files for each exam
// section, its flashcards and its questions. The site's build writes them
// (apps/web/scripts/write-app-content.ts) and serves them like any other file.
//
// The catalog is always at the same address, and names the section files, whose
// names hold a hash of what is in them. So a phone that has a file never needs
// it again, and learns of a change from the catalog alone.

/** Where the files are, on the site. The number goes up when their shape
 *  changes in a way that an app already on phones could not read, and the
 *  build then writes both, until no one has the old app. */
export const APP_CONTENT_DIR = "app-content/v1";
export const APP_CATALOG_FILE = "catalog.json";

/** A chapter, with its number of flashcards and questions. */
export type AppChapter = PracticeChapter & FlashcardChapter;

export type AppSection = Catalog<AppChapter>[number] & {
  newest: Newest;
  /** The section's files, by name. */
  files: { cards: string; questions: string };
};

export type AppCatalog = {
  /** The date of the book this is, as readers see it ("December 25, 2026"). */
  version: string;
  sections: AppSection[];
};

/** The heading of the chapter that a card or a question tests. */
export type Tests = [id: string, text: string];

export type AppCard = {
  /** Its ID in its chapter (flashcards/address.ts). */
  id: string;
  title: string;
  front: RichText;
  back: RichText;
  tests: Tests;
};
/** A section's cards, by their chapter's uid, in the chapter's order. */
export type AppCards = Record<string, AppCard[]>;

export type AppChoice = { text: RichText; note: RichText; correct: boolean };
export type AppQuestion = {
  id: string;
  /** From the chapter itself, rather than from its practice set. */
  textbook: boolean;
  tests: Tests | null;
  stem: RichText;
  choices: AppChoice[];
  explanation: RichText;
};
/** A section's multiple-choice questions, by chapter, in its order. */
export type AppQuestions = Record<string, AppQuestion[]>;
