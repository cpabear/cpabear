import type { ChapterCards, SectionOutline } from "@cpabear/core/flashcards/types";
import { loader } from "@site/src/components/loader";

// The cards, read as they are needed from the data plugins/flashcards.ts
// writes: an outline for each exam section, and a file of cards for each
// chapter. Each file is a small script of its own, so a whole section opens
// on its outline alone and its chapters follow as the reader gets to them.

/** An exam section's outline, by its ID ("far"). */
export const outlines = loader<SectionOutline>(
  (exam) => import(`@generated/flashcards/default/outlines/${exam}.json`),
);

/** A chapter's cards, by its uid. */
export const chapters = loader<ChapterCards>(
  (uid) => import(`@generated/flashcards/default/chapters/${uid}.json`),
);
