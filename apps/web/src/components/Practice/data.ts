import loaders from "@generated/practice-pages/default/loaders.js";
import type { TbsQuestion } from "@cpabear/core/simulation/types";
import { loader } from "@site/src/components/loader";
import type { SectionIndex } from "@cpabear/core/practice/session";
import type { PageContent } from "./textbook";

// A session's questions, read as they are needed from the data
// plugins/practice-pages.ts writes. Each file is a script of its own, so a
// session drawn from a whole exam section opens on its index alone, and each
// chapter's questions follow as the reader gets to them.

/** The IDs and first words of an exam section's questions, by its ID. */
export const indexes = loader<SectionIndex>(
  (exam) => import(`@generated/practice-pages/default/index/${exam}.json`),
);

/** What a chapter's questions are read from. */
export type ChapterSource = {
  set: PageContent;
  chapter: PageContent | null;
  simulations: TbsQuestion[];
};

/** Loads a chapter's questions of the kinds a session has. */
export async function loadChapter(
  uid: string,
  wants: { mcq: boolean; textbook: boolean; tbs: boolean },
): Promise<ChapterSource> {
  const from = loaders[uid];
  const [set, chapter, simulations] = await Promise.all([
    wants.mcq ? from.set() : null,
    wants.mcq && wants.textbook ? from.chapter() : null,
    wants.tbs ? from.simulations() : null,
  ]);
  return {
    set: set?.default ?? (() => null),
    chapter: chapter?.default ?? null,
    simulations: simulations?.default ?? [],
  };
}
