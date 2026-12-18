import { band, headings, type View } from "./page";
import {
  ancestry,
  isQuestionSetTitle,
  screenSections,
  sectionSpan,
  SCREEN_QUESTIONS,
  type Outline,
  type OutlineSection,
} from "./reading";

// What Ask AI reads with the next message, as parts of the page, for the
// spotlight (Spotlight.tsx). It follows what the Worker sends (buildTurn in
// worker/turn.ts), with the same rules for sections (reading.ts):
//
// - the question the chat is about, and the section that teaches it;
// - up to two practice questions on screen, the focus first;
// - the section the reader is reading, or the one their question is in: its
//   whole `##` section when that is not too long;
// - other sections that fill a quarter of the screen, while their text fits
//   in the budget.
//
// The lengths come from the chapter's outline, which the build writes
// (plugins/ask-ai-context.ts). Until it loads, or where it is missing, such
// as on the dev server, the lengths of the text on the page stand in for it.
// What the Worker sent with earlier messages is not known here, so the
// spotlight shows everything on screen that the chat has, even what does not
// need to go again.

export type Box = { top: number; bottom: number };

export type Region = {
  key: string;
  /** The focus is what Ask AI reads first; the rest is read with it. */
  role: "focus" | "included";
  /** In window coordinates, not clipped to the screen. */
  box: Box;
  /** The chapter's top-level blocks the region covers. */
  blocks: HTMLElement[];
};

export type Spot = {
  regions: Region[];
  /** The part of the window the chapter shows in, under the navbar. */
  from: number;
  to: number;
};

type Heading = { id: string | null; level: number; top: number };

/** The chapter's blocks from each heading to the next, the opening first,
 *  leaving out practice questions, which are regions of their own. */
function sectionBlocks(chapter: HTMLElement): Map<string | null, HTMLElement[]> {
  const map = new Map<string | null, HTMLElement[]>([[null, []]]);
  let current: string | null = null;
  for (const child of Array.from(chapter.children) as HTMLElement[]) {
    if (child.matches("h2[id], h3[id], h4[id]")) {
      current = child.id;
      map.set(current, []);
    }
    if (child.dataset.question) continue;
    map.get(current)!.push(child);
  }
  return map;
}

/** The chapter's outline from the page itself, for when the build's is not
 *  loaded: close to it, but the rendered text is not the book's Markdown. */
function pageOutline(
  shown: HTMLElement[],
  blocks: Map<string | null, HTMLElement[]>,
): Outline {
  const chars = (id: string | null) =>
    (blocks.get(id) ?? []).reduce((sum, block) => sum + (block.textContent?.length ?? 0), 0);
  const sections: OutlineSection[] = [];
  const above: { id: string; level: number }[] = [];
  for (const heading of shown) {
    const level = Number(heading.tagName.slice(1));
    while (above.length > 0 && above.at(-1)!.level >= level) above.pop();
    sections.push({
      id: heading.id,
      level,
      parent: above.at(-1)?.id ?? null,
      chars: chars(heading.id),
      ...(isQuestionSetTitle(heading.textContent?.trim() ?? "") ? { set: true as const } : {}),
    });
    above.push({ id: heading.id, level });
  }
  return { intro: chars(null), sections };
}

export function spot(
  view: View | null,
  attached: string | null,
  outline: Outline | null,
): Spot | null {
  const chapter = document.querySelector<HTMLElement>("article .markdown");
  if (!chapter || !view) return null;
  const { from, to } = band();
  const chapterBox = chapter.getBoundingClientRect();
  const shown = headings().filter((h) => h.getClientRects().length > 0);
  const marks: Heading[] = [
    { id: null, level: 1, top: chapterBox.top },
    ...shown.map((h) => ({
      id: h.id,
      level: Number(h.tagName.slice(1)),
      top: h.getBoundingClientRect().top,
    })),
  ];
  const blocks = sectionBlocks(chapter);
  const book = outline ?? pageOutline(shown, blocks);

  /** The page from heading `id` to the next heading, or with `whole`, to
   *  the end of its last subsection. */
  const sectionRegion = (
    id: string | null,
    role: Region["role"],
    whole = false,
  ): Region | null => {
    const index = marks.findIndex((mark) => mark.id === id);
    if (index < 0) return null;
    let end = index + 1;
    if (whole && id !== null) {
      while (end < marks.length && marks[end].level > marks[index].level) end++;
    }
    return {
      key: `${whole ? "whole" : "section"}:${id ?? ""}`,
      role,
      box: {
        top: marks[index].top,
        bottom: end < marks.length ? marks[end].top : chapterBox.bottom,
      },
      blocks: marks.slice(index, end).flatMap((mark) => blocks.get(mark.id) ?? []),
    };
  };
  const questionRegion = (id: string, role: Region["role"]): Region | null => {
    const root = document.getElementById(id);
    if (!root?.dataset.question || root.getClientRects().length === 0) return null;
    const rect = root.getBoundingClientRect();
    return {
      key: `question:${id}`,
      role,
      box: { top: rect.top, bottom: rect.bottom },
      blocks: [root],
    };
  };
  /** The section a question sits in: the last heading above it. */
  const sectionAround = (box: Box): string | null => {
    let found: string | null = null;
    marks.forEach((mark, index) => {
      if (index > 0 && mark.top <= box.top) found = mark.id;
    });
    return found;
  };

  const regions: Region[] = [];
  const add = (region: Region | null) => {
    if (region && !regions.some((r) => r.key === region.key)) regions.push(region);
  };
  /** The headings whose text goes, whole, with null for the opening. */
  const sent = new Set<string | null>();
  const covered = (id: string) => ancestry(book.sections, id).some((above) => sent.has(above));
  /** A section's text, as the Worker sends it for a reader reading there:
   *  its whole `##` section, or its own text when that is too long. */
  const addSection = (id: string) => {
    const section = book.sections.find((s) => s.id === id);
    if (!section || section.set) return;
    const span = sectionSpan(book.sections, id);
    if (!span) return;
    const top = book.sections[span.index].id;
    if (covered(top)) return;
    sent.add(top);
    add(sectionRegion(top, "included", true));
  };
  const addOpening = () => {
    if (sent.has(null)) return;
    sent.add(null);
    add(sectionRegion(null, "included"));
  };

  const focus = view.focus;
  const roleOf = (id: string): Region["role"] =>
    focus?.kind === "question" && focus.id === id ? "focus" : "included";

  // The question the chat is about, with the section that teaches it.
  const about = attached ? questionRegion(attached, roleOf(attached)) : null;
  if (about) {
    add(about);
    const around = sectionAround(about.box);
    if (around) addSection(around);
  }

  // Practice questions on screen, the focus first, then those that fill the
  // most of it.
  [...view.questions]
    .filter((q) => q.id !== attached)
    .sort((a, b) => (a.id === focus?.id ? -1 : b.id === focus?.id ? 1 : b.share - a.share))
    .slice(0, SCREEN_QUESTIONS)
    .forEach((q) => add(questionRegion(q.id, roleOf(q.id))));

  // The section the reader is reading: the focus, or the section of the
  // question they are on. The focus itself, from its heading to the next,
  // shows apart from the rest of its `##` section.
  let readingId: string | null | undefined;
  if (focus?.kind === "section") {
    readingId = focus.id;
    add(sectionRegion(focus.id, "focus"));
  } else if (focus?.kind === "question" && focus.id) {
    const root = regions.find((r) => r.key === `question:${focus.id}`);
    readingId = root ? sectionAround(root.box) : undefined;
  }
  const reading = book.sections.find((s) => s.id === readingId);
  if (reading && !reading.set) addSection(reading.id);
  else if (focus?.kind === "section" && focus.id === null) addOpening();
  else if (!reading && !attached && book.intro > 0) addOpening();

  // Other sections that fill much of the screen, within the budget.
  for (const id of screenSections(book, view.sections, reading?.id, (id) => sent.has(id))) {
    if (id === null) addOpening();
    else {
      sent.add(id);
      add(sectionRegion(id, "included", true));
    }
  }

  return { regions, from, to };
}
