import type { AskAiPage } from "./protocol";

// Which of a chapter's sections Ask AI reads with a message, shared by the
// chat API (buildTurn in worker/turn.ts), which sends their text, and the
// spotlight (spotlight.ts), which shows the reader what goes. Both work from
// a chapter's outline: each section's level, parent, and the length of its
// own text, as plugins/ask-ai-context.ts writes it. The spotlight reads the
// outline from ask-ai-context/outlines/<uid>.json, so it can tell which
// sections fit in the budget without loading the book's text.

/** About 10,000 tokens: a long section is sent from the reader's own
 *  subsection instead of its whole `##` section. */
export const SECTION_CHARS = 40_000;
/** Added where a section's text is cut at SECTION_CHARS. */
export const SECTION_CUT = "\n\n[The section goes on.]";
/** Book text, in characters, for sections on the screen beyond the one the
 *  reader is reading. */
export const SCREEN_SECTION_CHARS = 24_000;
/** Less of the screen than this, a section beyond the one the reader is
 *  reading is only named. */
export const SCREEN_SECTION_SHARE = 0.25;
/** Practice questions on the screen whose full text goes with a message,
 *  besides the one the chat is about. */
export const SCREEN_QUESTIONS = 2;

export type OutlineSection = {
  id: string;
  level: number;
  parent: string | null;
  /** The length of the section's own text, from its heading to the next
   *  heading of any level. */
  chars: number;
  /** A chapter's set of review or practice questions, whose text is only
   *  question markers, so it is never sent as a section. */
  set?: true;
};

export type Outline = {
  /** The length of the text before the first heading. */
  intro: number;
  sections: OutlineSection[];
};

const QUESTION_SET = /^(Review|Practice) (Questions|Problems)\b/;

export function isQuestionSetTitle(title: string): boolean {
  return QUESTION_SET.test(title);
}

export function outlineOf(page: AskAiPage): Outline {
  return {
    intro: page.intro.length,
    sections: page.sections.map((section) => ({
      id: section.id,
      level: section.level,
      parent: section.parent,
      chars: section.text.length,
      ...(isQuestionSetTitle(section.title) ? { set: true as const } : {}),
    })),
  };
}

type Heading = { id: string; level: number; parent: string | null };

/** The index just past a section's last subsection. */
export function subtreeEnd(sections: readonly Heading[], index: number): number {
  const { level } = sections[index];
  let end = index + 1;
  while (end < sections.length && sections[end].level > level) end++;
  return end;
}

/** The IDs of a section and every heading above it. */
export function ancestry(sections: readonly Heading[], id: string): string[] {
  const byId = new Map(sections.map((section) => [section.id, section]));
  const ids: string[] = [];
  let current = byId.get(id);
  while (current) {
    ids.push(current.id);
    current = current.parent ? byId.get(current.parent) : undefined;
  }
  return ids;
}

export type SectionSpan = {
  /** The heading the text starts at, and the index just past its last
   *  subsection. */
  index: number;
  end: number;
  /** The length of the text sent, with the note where it is cut. */
  length: number;
};

/**
 * The text that goes for a reader reading under heading `id`: its whole `##`
 * section, subsections and all, when that is not too long, so the model sees
 * the section the subsection belongs to; otherwise the reader's own
 * subsection, cut at SECTION_CHARS if even that is too long.
 */
export function sectionSpan(
  sections: readonly OutlineSection[],
  id: string,
): SectionSpan | null {
  if (!sections.some((section) => section.id === id)) return null;
  const top = ancestry(sections, id).at(-1)!;
  for (const candidate of [top, id]) {
    const index = sections.findIndex((section) => section.id === candidate);
    const end = subtreeEnd(sections, index);
    // The parts are joined with a blank line between them.
    const parts = sections.slice(index, end);
    const length =
      parts.reduce((sum, part) => sum + part.chars, 0) + 2 * (parts.length - 1);
    if (length <= SECTION_CHARS || candidate === id) {
      return {
        index,
        end,
        length: length > SECTION_CHARS ? SECTION_CHARS + SECTION_CUT.length : length,
      };
    }
  }
  return null;
}

/**
 * The other sections on the screen whose text goes with a message, beside
 * the one the reader is reading: each that fills at least
 * SCREEN_SECTION_SHARE of the screen, in the order the view lists them, as
 * sectionSpan resolves it, while the text fits in SCREEN_SECTION_CHARS. A
 * section whose text went already, or whose heading's did (`sent`, which
 * this also asks about the sections it adds), costs nothing; one too long
 * for what is left is skipped, and a later, shorter one may still fit.
 * Returns the headings whose text goes, with null for the chapter's opening.
 */
export function screenSections(
  outline: Outline,
  view: readonly { id: string | null; share: number }[],
  readingId: string | null | undefined,
  sent: (id: string | null) => boolean,
): (string | null)[] {
  const { sections } = outline;
  const added: (string | null)[] = [];
  const isSent = (id: string | null) => added.includes(id) || sent(id);
  let budget = SCREEN_SECTION_CHARS;
  for (const item of view) {
    if (item.share < SCREEN_SECTION_SHARE || item.id === readingId) continue;
    if (item.id === null) {
      if (outline.intro > 0 && outline.intro <= budget && !isSent(null)) {
        added.push(null);
        budget -= outline.intro;
      }
      continue;
    }
    const found = sections.find((section) => section.id === item.id);
    if (!found || found.set) continue;
    const span = sectionSpan(sections, found.id);
    if (!span) continue;
    const id = sections[span.index].id;
    if (ancestry(sections, id).some(isSent) || span.length > budget) continue;
    added.push(id);
    budget -= span.length;
  }
  return added;
}
