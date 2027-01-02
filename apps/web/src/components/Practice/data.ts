import loaders from "@generated/practice-pages/default/loaders.js";
import type { TbsQuestion } from "@cpabear/core/simulation/types";
import { loader } from "@site/src/components/loader";
import { chapterWith, type SectionIndex } from "@cpabear/core/practice/session";
import { EXAM_SECTIONS } from "@cpabear/core/sections";
import type { PageContent } from "./textbook";

// A session's questions, read as they are needed from the data
// plugins/practice-pages.ts writes. Each file is a script of its own, so a
// session drawn from a whole exam section opens on its index alone, and each
// chapter's questions follow as the reader gets to them.

/** The IDs and first words of an exam section's questions, by its ID. */
export const indexes = loader<SectionIndex>(
  (exam) => import(`@generated/practice-pages/default/index/${exam}.json`),
);

/** The uid of the chapter that a question is in, or null when there is no such
 *  question. Its ID names the exam section it was written for, so the others are
 *  looked at only when it has moved to one of them. */
export async function findChapter(question: string): Promise<string | null> {
  const own = question.split("-")[1].toLowerCase();
  const others = EXAM_SECTIONS.map(({ id }) => id as string).filter((id) => id !== own);
  for (const exam of [own, ...others]) {
    const uid = chapterWith(await indexes.load(exam), question);
    if (uid) return uid;
  }
  return null;
}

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
