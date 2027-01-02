import type { AppCatalog } from "@cpabear/core/app-content";
import { STUDY_PATH } from "@cpabear/core/flashcards/address";
import { studyUrl } from "@cpabear/core/flashcards/session";
import { chaptersOf, readPicks, writePicks } from "@cpabear/core/picks";
import { readQuestion, SESSION_PATH, sessionUrl, versionOf } from "@cpabear/core/practice/session";
import { EXAM_SECTIONS, setUrl } from "@cpabear/core/sections";
import { newSeed } from "@cpabear/core/shuffle";
import type { Settings } from "./settings";

// Addresses. The app's screens have the site's own paths, so an address of one
// opens in the other: a chapter, a practice session, or a deck of flashcards.

/** A new practice session. The app has multiple-choice questions alone. */
export function practiceUrl(
  catalog: AppCatalog,
  uids: ReadonlySet<string>,
  { length, shuffleQuestions, textbook }: Pick<Settings, "length" | "shuffleQuestions" | "textbook">,
): string {
  const from = writePicks(catalog.sections, uids);
  const exams = readPicks(catalog.sections, from).map((pick) => pick.exam);
  return sessionUrl(from, {
    kind: "mcq",
    textbook,
    count: length === "all" ? null : Number(length),
    random: shuffleQuestions,
    seed: newSeed(),
    version: versionOf(catalog.sections, exams),
  });
}

export const flashcardsUrl = (
  catalog: AppCatalog,
  uids: ReadonlySet<string>,
  shuffle: boolean,
): string => studyUrl(writePicks(catalog.sections, uids), shuffle ? newSeed() : null);

const SITES = /^https:\/\/(www\.)?cpabear\.com$/;
export const TABS = ["/textbooks", "/practice", "/flashcards"];

export type Place = { href: string; section?: Settings["section"] };

/** The screen for an address on the site, or null when the app has none. */
export function placeOf(catalog: AppCatalog | null, address: string, site: string): Place | null {
  let url: URL;
  try {
    url = new URL(address, site);
  } catch {
    return null;
  }
  if (url.origin !== new URL(site).origin && !SITES.test(url.origin)) return null;
  const path = url.pathname.replace(/\/$/, "");
  // A question on its own, which may be a simulation, is the site's alone.
  if (path === SESSION_PATH && readQuestion(url.search)) return null;
  if (path === SESSION_PATH || path === STUDY_PATH) return { href: path + url.search };
  if (TABS.includes(path)) return { href: path };

  const [, first, second, ...rest] = path.split("/");
  const exam = TABS.includes(`/${first}`) && EXAM_SECTIONS.find(({ id }) => id === second);
  if (!exam) return null;
  if (path === exam.textbook) return { href: path + url.hash };
  if (path === exam.practice || path === exam.flashcards) {
    return { href: `/${first}`, section: exam.id };
  }
  const chapters = catalog?.sections.flatMap(chaptersOf) ?? [];
  const chapter = chapters.find((c) => c.url === path || setUrl(c.url) === path);
  if (!catalog || !chapter) return null;
  if (chapter.url === path) return { href: path + url.hash };
  // A chapter's practice set is a session of all of its questions here.
  if (rest.length === 0) return null;
  return {
    href: practiceUrl(catalog, new Set([chapter.uid]), {
      length: "all",
      shuffleQuestions: false,
      textbook: true,
    }),
  };
}
