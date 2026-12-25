import {
  VIEW_LIMITS,
  type ReaderView,
  type ReaderWork,
  type ViewPart,
  type ViewQuestion,
  type ViewSection,
} from "@cpabear/core/ask-ai/protocol";
import { isCalculationChoices } from "@cpabear/core/ask-ai/presets";
import { getAskScreen } from "./screen";
import { pageBottom } from "./sheet";
import type { QuestionAttachment } from "./store";

// Where the reader is in the chapter, read from the page itself: the
// headings in the chapter's text carry the same IDs as the book's sections
// (see "Stable References" in AGENTS.md), and practice questions carry their
// question IDs, so the API can find their text from the IDs alone. In the exam
// view and the flashcards, which show one question at a time, it is the
// question or card on that screen instead (screen.ts).

const HEADINGS = "article .markdown :is(h2, h3, h4)[id]";

function headings(): HTMLElement[] {
  return Array.from(document.querySelectorAll<HTMLElement>(HEADINGS));
}

/** The heading's text, without its # link. */
export function headingTitle(id: string): string | null {
  const heading = document.getElementById(id);
  if (!heading || !heading.matches(HEADINGS)) return null;
  const copy = heading.cloneNode(true) as HTMLElement;
  copy.querySelectorAll(".hash-link").forEach((link) => link.remove());
  return copy.textContent?.replace(/\s+/g, " ").trim() || null;
}

/** The reading line: a little below the navbar, or 30% down the window,
 *  where a reader's eyes usually rest. */
export function readingLine(): number {
  const navbar = document.querySelector(".navbar");
  const top = navbar ? navbar.getBoundingClientRect().bottom : 0;
  return Math.max(top + 80, pageBottom() * 0.3);
}

/** The section the reader is reading: the one across the middle of the
 *  window, so a section that fills more than half of it always counts, or null
 *  in a chapter's opening. */
export function currentSection(): string | null {
  if (getAskScreen()) return null;
  const { from, to } = band();
  const middle = (from + to) / 2;
  let current: string | null = null;
  for (const heading of headings()) {
    if (heading.getClientRects().length === 0) continue;
    if (heading.getBoundingClientRect().top > middle) break;
    current = heading.id;
  }
  return current;
}

/* What is on screen */

const QUESTION_ID = /^(MCQ|PRB|TBS)-[A-Z]{3}-\d{5}$/;
/** How long a click or tap in a question marks it as the one the reader is
 *  working on. */
const TOUCH_MS = 10 * 60 * 1000;
/** Less of a section or question than this, in pixels, is not counted. */
const MIN_VISIBLE = 32;

const touches = new Map<string, number>();
let watching = false;

/**
 * Notes when the reader clicks, taps, or types in a practice question, the
 * strongest sign of what they will ask about. Call once; it lasts for the
 * visit and dispatches `ask-ai-view` so the panel can update.
 */
export function watchQuestions(): void {
  if (watching) return;
  watching = true;
  const note = (event: Event) => {
    const target = event.target instanceof Element ? event.target : null;
    const root = target?.closest<HTMLElement>("[data-question]");
    if (!root || !QUESTION_ID.test(root.id)) return;
    // The question's own Ask AI button attaches it anyway.
    if (target?.closest("[data-ask-ai-control]")) return;
    touches.set(root.id, Date.now());
    window.dispatchEvent(new Event("ask-ai-view"));
  };
  document.addEventListener("pointerdown", note, true);
  document.addEventListener("keydown", note, true);
  // Toggling an open-ended question's answer.
  document.addEventListener("toggle", note, true);
}

/** Marks a question as the one the reader is working on, as a click in it
 *  does. Its Ask AI button calls this. */
export function touchQuestion(id: string): void {
  touches.set(id, Date.now());
  window.dispatchEvent(new Event("ask-ai-view"));
}

/** The part of the window the chapter shows in: below the navbar while it
 *  is in view, and on phones above Ask AI's sheet at half its height. */
export function band(): { from: number; to: number } {
  const navbar = document.querySelector(".navbar")?.getBoundingClientRect();
  return {
    from: Math.max(0, navbar && navbar.bottom > 0 ? navbar.bottom : 0),
    to: pageBottom(),
  };
}

/** A practice question on the page, by ID, while it is shown (not hidden
 *  in the reader settings). */
function questionRoot(id: string): HTMLElement | null {
  const root = document.getElementById(id);
  return root?.dataset.question && root.getClientRects().length > 0 ? root : null;
}

/** A practice question's kind and label, as the page shows it. */
export function questionOnPage(id: string): QuestionAttachment | null {
  const screen = getAskScreen();
  if (screen) return screen.question?.id === id ? screen.question : null;
  const root = questionRoot(id);
  const kind = root?.dataset.question;
  if (kind !== "multiple-choice" && kind !== "problem" && kind !== "simulation") return null;
  return { id, kind, label: root!.dataset.questionLabel ?? id };
}

/**
 * Whether a practice question is on screen or just off it: within a
 * quarter of the window (at least 120px) above or below. The question a
 * chat's suggestions are for keeps them until the reader scrolls this far
 * away, so a small scroll does not take them away.
 */
export function questionNear(id: string): boolean {
  const screen = getAskScreen();
  if (screen) return screen.question?.id === id;
  const root = questionRoot(id);
  if (!root) return false;
  const { from, to } = band();
  const margin = Math.max(120, (to - from) * 0.25);
  const rect = root.getBoundingClientRect();
  return rect.bottom > from - margin && rect.top < to + margin;
}

/** How far below the reading line a question's start may sit and still
 *  count as reached, so a small scroll back up does not count. */
const REACHED_SLACK = 48;

/**
 * Whether the reader has reached a practice question and not gone far past
 * it: its start is above the reading line (or just under it), and its end
 * is on screen or within the same margin as questionNear above it. The
 * question the panel suggests questions for keeps them while this holds,
 * so scrolling a little past it does not take them away, but scrolling
 * back up into the text before it does.
 */
export function questionReached(id: string): boolean {
  if (getAskScreen()) return questionNear(id);
  const root = questionRoot(id);
  if (!root) return false;
  const { from, to } = band();
  const margin = Math.max(120, (to - from) * 0.25);
  const rect = root.getBoundingClientRect();
  return rect.bottom > from - margin && rect.top < readingLine() + REACHED_SLACK;
}

function partOf(top: number, bottom: number, from: number, to: number): ViewPart {
  const startShown = top >= from;
  const endShown = bottom <= to;
  if (startShown && endShown) return "all";
  if (startShown) return "start";
  if (endShown) return "end";
  return "middle";
}

const round = (value: number) => Math.round(value * 100) / 100;

export type View = ReaderView & {
  /** What to show the reader for the focus: a question's label, a
   *  section's title, or the chapter's title in its opening. */
  focusLabel: string | null;
  chapter: string | null;
};

/**
 * What the reader can see of the chapter, top to bottom: each section (from
 * one heading to the next) and each practice question that shows, with how
 * much of the screen it fills, and the one they are most likely looking at:
 *
 * 1. a question they clicked or tapped in the last ten minutes that is
 *    still on screen;
 * 2. else the question that fills the most of the screen, when it crosses
 *    the reading line or fills at least 40% of the screen;
 * 3. else the section across the middle of the screen.
 *
 * `workOn` gives what the reader has done with a question. Null outside a
 * chapter. In the exam view and the flashcards, it is the question or card on
 * that screen alone. On phones the Ask AI sheet covers the page, but the page keeps
 * its place, so this reads what the reader saw before opening it.
 */
export function readView(workOn: (id: string) => ReaderWork): View | null {
  const screen = getAskScreen();
  if (screen) {
    const { kind, question, title } = screen;
    return {
      sections: [],
      questions: question
        ? [{ id: question.id, label: question.label, share: 1, part: "all", ...workOn(question.id) }]
        : [],
      focus: question && { kind: "question", id: question.id },
      focusLabel: question?.label ?? null,
      chapter: title,
      ...(kind === "exam" ? { exam: true } : {}),
    };
  }
  const chapter = document.querySelector<HTMLElement>("article .markdown");
  if (!chapter) return null;
  const { from, to } = band();
  const height = to - from;
  if (height <= 0) return null;
  const overlap = (top: number, bottom: number) =>
    Math.max(0, Math.min(bottom, to) - Math.max(top, from));

  // Sections: from each heading to the next, after the opening.
  const box = chapter.getBoundingClientRect();
  const shown = headings().filter((heading) => heading.getClientRects().length > 0);
  const starts = [box.top, ...shown.map((heading) => heading.getBoundingClientRect().top)];
  const ids = [null, ...shown.map((heading) => heading.id)];
  const sections: ViewSection[] = [];
  starts.forEach((top, index) => {
    const bottom = index + 1 < starts.length ? starts[index + 1] : box.bottom;
    const visible = overlap(top, bottom);
    if (visible < MIN_VISIBLE) return;
    sections.push({
      id: ids[index],
      share: round(visible / height),
      part: partOf(top, bottom, from, to),
    });
  });

  // Practice questions, with the reader's answer and their last touch.
  const now = Date.now();
  const line = readingLine();
  type Found = ViewQuestion & { visible: number; crossesLine: boolean };
  const found: Found[] = [];
  for (const root of chapter.querySelectorAll<HTMLElement>("[data-question]")) {
    if (!QUESTION_ID.test(root.id) || root.getClientRects().length === 0) continue;
    const rect = root.getBoundingClientRect();
    const visible = overlap(rect.top, rect.bottom);
    if (visible < MIN_VISIBLE) continue;
    const touchedAt = touches.get(root.id);
    const touched =
      touchedAt && now - touchedAt < TOUCH_MS ? Math.round((now - touchedAt) / 1000) : null;
    const kind = root.dataset.question;
    found.push({
      id: root.id,
      label: root.dataset.questionLabel ?? null,
      share: round(visible / height),
      part: partOf(rect.top, rect.bottom, from, to),
      ...(kind === "problem" ? {} : workOn(root.id)),
      ...(kind === "problem"
        ? { answerShown: Boolean(root.querySelector("details")?.open) }
        : {}),
      touched,
      visible,
      crossesLine: rect.top <= line && rect.bottom >= line,
    });
  }

  let focus: ReaderView["focus"] = null;
  let focusLabel: string | null = null;
  const recent = found
    .filter((question) => question.touched !== null)
    .sort((a, b) => (a.touched ?? 0) - (b.touched ?? 0))[0];
  const largest = [...found].sort((a, b) => b.visible - a.visible)[0];
  const question =
    recent ??
    (largest && (largest.crossesLine || largest.share >= 0.4) ? largest : undefined);
  if (question) {
    focus = { kind: "question", id: question.id };
    focusLabel = question.label;
  } else if (sections.length > 0) {
    const id = currentSection();
    focus = { kind: "section", id };
    focusLabel = id ? headingTitle(id) : null;
  }
  const title = chapter.querySelector("h1")?.textContent?.trim() || null;

  // The focus first, then the most of the screen, but listed top to bottom.
  const kept = new Set(
    [...found]
      .sort((a, b) =>
        a.id === focus?.id ? -1 : b.id === focus?.id ? 1 : b.visible - a.visible,
      )
      .slice(0, VIEW_LIMITS.questions)
      .map((question) => question.id),
  );
  const questions = found
    .filter((question) => kept.has(question.id))
    .map(({ visible: _visible, crossesLine: _crossesLine, ...question }) => question);

  return {
    sections: sections.slice(0, VIEW_LIMITS.sections),
    questions,
    focus,
    focusLabel: focusLabel ?? title,
    chapter: title,
  };
}

/**
 * Whether a multiple-choice question on the page is worked with numbers, so
 * a step-by-step solution helps: most of its choices are amounts. Questions
 * that test remembering a rule have text choices.
 */
export function isCalculation(id: string): boolean {
  const root = document.getElementById(id);
  if (!root) return false;
  const labels = Array.from(
    root.querySelectorAll<HTMLInputElement>('[aria-label="Answer choices"] input'),
  ).map((input) => {
    const labelId = input.getAttribute("aria-labelledby");
    return (labelId ? document.getElementById(labelId)?.textContent : "") ?? "";
  });
  return isCalculationChoices(labels);
}
