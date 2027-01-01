import React, { lazy, Suspense } from "react";
import Link from "@docusaurus/Link";
import { Download } from "lucide-react";
import { STUDY_API, type ChapterName, type Download as File } from "@cpabear/core/account/study";
import { cardChapter } from "@cpabear/core/flashcards/address";
import { studyUrl } from "@cpabear/core/flashcards/session";
import { SESSION_PATH } from "@cpabear/core/practice/session";
import SectionCode from "@site/src/components/SectionCode";
import { Bone } from "./Skeletons";

// What the admin pages about readers' questions (QuestionsPage.tsx) and their
// answers (AnswersPage.tsx) share.

// The renderer comes with KaTeX and the book's own blocks, so it loads with the
// first answer that is opened.
const Answer = lazy(() => import("@site/src/components/AskAI/Answer"));

/** Text in Markdown, as Ask AI shows it. */
export function Text({ children }: { children: string }): React.JSX.Element {
  return (
    <Suspense fallback={<Bone width="12rem" />}>
      <Answer text={children} streaming={false} newTab />
    </Suspense>
  );
}

/** Where the site shows a practice question, a simulation, or a flashcard. */
export function placeOf(id: string): string {
  const deck = cardChapter(id);
  if (deck) return studyUrl(deck, null, { key: id });
  // A simulation has no page of its own: a session of its section's opens on it.
  if (id.startsWith("TBS-")) {
    return `${SESSION_PATH}?from=${id.split("-")[1].toLowerCase()}&type=tbs#${id}`;
  }
  return `/question?id=${id}`;
}

/** "FAR Inventory", as a link to the chapter. */
export function Chapter({ chapter }: { chapter: ChapterName }): React.JSX.Element {
  return (
    <Link to={chapter.url}>
      <SectionCode>{chapter.exam.toUpperCase()}</SectionCode> {chapter.title}
    </Link>
  );
}

/** A file of everything, which the browser saves. */
export function FileLink({ what, children }: { what: File; children: string }): React.JSX.Element {
  return (
    <a href={`${STUDY_API.download}?what=${what}&days=0`} download>
      <Download size={14} aria-hidden />
      {children}
    </a>
  );
}

export const percent = (share: number | null): string =>
  share === null ? "None yet" : `${Math.round(share * 100)}%`;
