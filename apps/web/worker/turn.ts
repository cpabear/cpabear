import type Anthropic from "@anthropic-ai/sdk";
import type {
  AskAiPage,
  AskAiQuestion,
  QuestionRef,
  ReaderView,
  ReaderWork,
  ViewPart,
  ViewQuestion,
} from "@cpabear/core/ask-ai/protocol";
import type { AnyPreset } from "@cpabear/core/ask-ai/presets";
import {
  ancestry,
  SCREEN_QUESTIONS,
  screenSections,
} from "@cpabear/core/ask-ai/reading";
import { STUDY_PATH } from "@cpabear/core/flashcards/address";
import { SESSION_PATH } from "@cpabear/core/practice/session";
import {
  chapterBlock,
  highlightBlock,
  introBlock,
  isQuestionSet,
  loadPage,
  loadQuestion,
  pageAtPath,
  pageOutline,
  questionBlock,
  readerAnswerBlock,
  sectionBlock,
  sectionText,
} from "./context";
import type { Env } from "./env";

// One question as the model reads it: the book text that goes with it, a
// note on what is on the reader's screen, and the reader's words or a
// preset's prompt (buildTurn), and the follow-up questions the model writes
// after its answer (FollowupSplitter). The chat API (chat.ts) uses both, and
// so does scripts/write-ask-ai-answers.ts, which writes the saved answers
// (packages/core/src/ask-ai/saved.ts) from the same text a reader's question
// would send. Keep this file free of the Worker's own modules (sign-in,
// email), so the script can run it in Node.

export type Quote = { text: string; section: string | null };

/** A question to build: chat.ts's request, or a saved answer's. */
export type TurnRequest = {
  preset: AnyPreset | undefined;
  message: string;
  path: string | null;
  section: string | null;
  question: QuestionRef | null;
  quotes: Quote[];
  view: ReaderView | null;
  /** The reader picked the question from the follow-ups under an answer. */
  followup?: boolean;
  /** For a saved answer written for every reader who asks: leave out what
   *  the reader picked, which differs from reader to reader. */
  withoutPick?: boolean;
};

/** Where a reader is when they ask a suggested question about a flashcard: in
 *  the study view. The card counts as turned over, whichever side was up,
 *  since the answer gives its back away. */
export function turnedCard(key: string): Pick<TurnRequest, "path" | "question" | "view"> {
  const work = { answerShown: true };
  return {
    path: STUDY_PATH,
    question: { id: key, ...work },
    view: {
      sections: [],
      questions: [{ id: key, label: null, part: "all", share: 1, ...work }],
      focus: { kind: "question", id: key },
    },
  };
}

/** A question as the model reads it, and what is stored with it. */
export type BuiltTurn = {
  content: Anthropic.TextBlockParam[];
  context: TurnContext;
};

/** Stored with each question: where the reader was, and which pieces of
 *  book text went with it, by reference, with the hash of each (see
 *  refs.json). A reader's responses to a simulation are in `answers`, not
 *  with the question. */
export type TurnContext = {
  path: string | null;
  page: string | null;
  section: string | null;
  question: QuestionRef | null;
  quotes: Quote[];
  /** True for a follow-up question that the reader picked under an answer,
   *  rather than typed. */
  followup?: true;
  /** What was on the reader's screen (absent before the browser sent it). */
  view?: ReaderView | null;
  /** "chapter:<uid>", "intro:<uid>", "section:<uid>#<id>", "question:<id>" */
  sent: string[];
  hashes: Record<string, string>;
  /** The reader's answer to the chat's question, and their responses to a
   *  simulation, as last told to the model (answerState), so each is told
   *  again only when it changes. */
  answers?: Record<string, string>;
};

/* This question */

/** The reader's answer to a question, to tell whether it changed since the
 *  model last heard it: a short key, or what a simulation's block says. */
function answerState(question: AskAiQuestion, work: ReaderWork, block: string | null): string {
  if (question.kind === "multiple-choice") return `picked:${work.picked ?? "none"}`;
  return question.kind === "simulation" && block ? block : "none";
}

/** Without the responses to a simulation, for the record. */
function withoutWork<T extends ReaderWork>({ work: _, ...rest }: T): Omit<T, "work"> {
  return rest;
}

function percent(share: number): string {
  return `${Math.max(1, Math.round(share * 100))}% of the screen`;
}

const PART_WORDS: Record<ViewPart, string> = {
  all: "all of it",
  start: "its start",
  middle: "part of its middle",
  end: "its end",
};

function ago(seconds: number): string {
  if (seconds < 60) return "just now";
  const minutes = Math.round(seconds / 60);
  return minutes === 1 ? "a minute ago" : `${minutes} minutes ago`;
}

function clip(text: string, length = 80): string {
  // Choices are the book's Markdown, which escapes dollar signs.
  const flat = text.replace(/\\\$/g, "$").replace(/\s+/g, " ").trim();
  return flat.length > length ? `${flat.slice(0, length - 3)}...` : flat;
}

/** A practice question on the screen, named as the reader sees it, or a
 *  flashcard, named by its title in the build. */
function questionName(
  id: string,
  label: string | null,
  question: AskAiQuestion | undefined,
): string {
  if (question?.kind === "flashcard") return `the flashcard "${question.title}" (${id})`;
  return label ? `${label} (${id})` : id;
}

/** What the reader has done with a question on the screen. */
function questionDoing(view: ViewQuestion, question: AskAiQuestion | undefined): string {
  if (question?.kind === "multiple-choice") {
    const choice = view.picked === null || view.picked === undefined ? undefined : question.choices[view.picked];
    return choice
      ? `they answered it, picking "${clip(choice.text)}", which is ${choice.correct ? "correct" : "wrong"}`
      : "they have not answered it";
  }
  if (question?.kind === "problem") {
    return view.answerShown ? "they have opened the book's answer" : "the book's answer is closed";
  }
  if (question?.kind === "simulation") {
    return "a task-based simulation; <reader_responses> says how far they are";
  }
  return "";
}

/** Where a message comes from: a chapter, its practice set, a practice
 *  session (/practice/session), or the flashcards (/flashcards/study). The
 *  questions of a session, and the cards, come from any chapters. */
type Place = "chapter" | "set" | "session" | "cards";

function placeOf(path: string | null): Place {
  const at = path?.replace(/\/+$/, "") ?? "";
  if (at === STUDY_PATH) return "cards";
  if (at === SESSION_PATH) return "session";
  return at.startsWith("/practice/") ? "set" : "chapter";
}

/** Whether the page itself belongs to no chapter, so that the question on it
 *  says which chapter goes with a message. */
const isDrawn = (place: Place) => place === "session" || place === "cards";

const EXAM_SCREEN =
  "They are in the exam view: a screen laid out like the CPA exam's, with one question at a time, a calculator, and a spreadsheet.";

function placeLine(page: AskAiPage, place: Place): string {
  switch (place) {
    case "chapter":
      return `The reader is in the chapter "${page.title}" (${page.exam}).`;
    // A practice set (practice/) is a page of questions only, grouped under
    // its chapter's headings, so its sections are the chapter's.
    case "set":
      return `The reader is on the practice set for the chapter "${page.title}" (${page.exam}): a page of practice questions kept apart from the chapter, grouped under the chapter's section titles. The <section> text comes from the chapter itself.`;
    case "session":
      return `The reader is in a practice session: questions drawn from one or more chapters. The chapter "${page.title}" (${page.exam}) teaches the question they are on. They do not have it open, so the <section> text is not on their screen.`;
    case "cards":
      return `The reader is studying flashcards, one at a time. A card shows its question, and its answer once they turn it over. The chapter "${page.title}" (${page.exam}) teaches the card they are on. They do not have it open, so the <section> text is not on their screen.`;
  }
}

/**
 * <reader_view>: the chapter, then what is on the reader's screen, top to
 * bottom, and what they are most likely looking at.
 */
function readerViewBlock(
  page: AskAiPage,
  view: ReaderView | null,
  reading: { title: string } | undefined,
  questions: Map<string, AskAiQuestion>,
  about: { id: string; preset: boolean } | null,
  place: Place,
): string {
  const lines = [placeLine(page, place)];
  if (view?.exam) lines.push(EXAM_SCREEN);
  const nameOf = (id: string) =>
    questionName(
      id,
      view?.questions.find((item) => item.id === id)?.label ?? null,
      questions.get(id),
    );
  // The question attached to the message, which a preset is about.
  const aboutLine = about
    ? (() => {
        const name = nameOf(about.id);
        return about.preset
          ? `Their message is a suggested question about ${name}.`
          : `Their message comes with ${name} attached: they opened you from it, or asked a suggested question about it earlier.`;
      })()
    : null;
  if (!view || (view.sections.length === 0 && view.questions.length === 0)) {
    if (reading && place === "chapter") {
      lines[0] = lines[0].replace(/\.$/, `, in the section "${reading.title}".`);
    } else if (reading && place === "set") {
      lines.push(`They are in its group "${reading.title}".`);
    }
    if (aboutLine) lines.push(aboutLine);
    return `<reader_view>\n${lines.join("\n")}\n</reader_view>`;
  }
  const titleOf = (id: string | null) =>
    id === null ? "the chapter's opening" : page.sections.find((s) => s.id === id)?.title;
  const sectionLines = view.sections.flatMap((section) => {
    const title = titleOf(section.id);
    if (!title) return [];
    const name = section.id === null ? title : `the section "${title}"`;
    return [`- ${name}: ${PART_WORDS[section.part]}, ${percent(section.share)}`];
  });
  if (sectionLines.length) {
    lines.push("On their screen, from top to bottom:", ...sectionLines);
  }
  const card = place === "cards" ? view.questions[0] : undefined;
  if (card && questions.has(card.id)) {
    lines.push(
      `On their screen: ${nameOf(card.id)}, ${
        card.answerShown
          ? "turned over, so they see its question and its answer"
          : "face up, so they see its question and not its answer"
      }.`,
    );
  } else if (view.questions.length) {
    lines.push(
      sectionLines.length
        ? "Practice questions on their screen, within those sections:"
        : "Practice questions on their screen:",
    );
    for (const item of view.questions) {
      const doing = questionDoing(item, questions.get(item.id));
      const touched = item.touched !== null && item.touched !== undefined
        ? `; they last clicked in it ${ago(item.touched)}`
        : "";
      lines.push(
        `- ${nameOf(item.id)}: ${PART_WORDS[item.part]}, ${percent(item.share)}${doing ? `; ${doing}` : ""}${touched}`,
      );
    }
  }
  const focus = view.focus;
  if (focus?.kind === "question" && focus.id) {
    if (!card) lines.push(`They are most likely looking at ${nameOf(focus.id)}.`);
  } else if (focus?.kind === "section") {
    const title = titleOf(focus.id);
    if (title) {
      lines.push(
        `They are most likely reading ${focus.id === null ? title : `the section "${title}"`}.`,
      );
    }
  }
  if (aboutLine) lines.push(aboutLine);
  return `<reader_view>\n${lines.join("\n")}\n</reader_view>`;
}

export async function buildTurn(
  env: Env,
  request: TurnRequest,
  sentBefore: Set<string>,
  answersBefore: Record<string, string>,
): Promise<BuiltTurn> {
  const blocks: string[] = [];
  const sent: string[] = [];
  const hashes: Record<string, string> = {};
  const answers: Record<string, string> = {};
  const isSent = (ref: string) => sentBefore.has(ref) || sent.includes(ref);
  const add = (ref: string, hash: string, block: string) => {
    if (isSent(ref)) return;
    blocks.push(block);
    sent.push(ref);
    hashes[ref] = hash;
  };
  /** Adds a section's text, unless it, or a heading above it, went
   *  earlier. */
  const addSection = (page: AskAiPage, id: string): void => {
    const section = sectionText(page, id);
    if (!section) return;
    const covered = ancestry(pageOutline(page).sections, section.id).some((above) =>
      isSent(`section:${page.uid}#${above}`),
    );
    if (!covered) {
      add(`section:${page.uid}#${section.id}`, section.hash, sectionBlock(page, section));
    }
  };

  /** Tells the model how the reader answered a question, or how far they are
   *  in a simulation, unless it heard the same before. */
  const tellAnswer = (id: string, found: AskAiQuestion, work: ReaderWork, firstTime: boolean) => {
    const block = readerAnswerBlock(id, found, work);
    const state = answerState(found, work, block);
    if (block && (firstTime || answersBefore[id] !== state)) blocks.push(block);
    answers[id] = state;
  };

  // The page: the chapter, or in a practice session or among the flashcards,
  // which are no chapter's, the chapter of the question or card the reader is
  // on, or opened Ask AI from.
  const place = placeOf(request.path);
  let uid = request.path ? await pageAtPath(env, request.path) : null;
  if (isDrawn(place)) {
    const focused = request.view?.focus?.kind === "question" ? request.view.focus.id : null;
    const on = focused ?? request.question?.id;
    uid = (on && (await loadQuestion(env, on))?.page) || null;
  }
  const page = uid ? await loadPage(env, uid) : null;
  // Such a page has none of the chapter's sections on it.
  const view =
    page && request.view
      ? { ...request.view, sections: isDrawn(place) ? [] : request.view.sections }
      : null;

  // The question the reader opened Ask AI from, with its chapter and the
  // section that teaches it. The reader's answer to it is told again only
  // when it changes.
  let question: AskAiQuestion | null = null;
  if (request.question) {
    question = await loadQuestion(env, request.question.id);
    if (question) {
      const home =
        question.page === page?.uid ? page : await loadPage(env, question.page);
      if (home) {
        add(`chapter:${home.uid}`, home.hash, chapterBlock(home));
        const section = home.sections.find((s) => s.id === question!.section);
        if (section && !isQuestionSet(section)) addSection(home, section.id);
      }
      const firstTime = !isSent(`question:${request.question.id}`);
      add(
        `question:${request.question.id}`,
        question.hash,
        questionBlock(request.question.id, question),
      );
      // A saved answer written for every reader says nothing of the
      // reader's answer, so the question after it tells the model.
      if (!request.withoutPick) {
        tellAnswer(request.question.id, question, request.question, firstTime);
      }
    }
  }

  // Practice questions on the screen, from this chapter, or from any in a
  // session, or the flashcard:
  // what the reader is most likely looking at first, then the ones that fill
  // the most of the screen.
  const screenQuestions = new Map<string, AskAiQuestion>();
  if (question && request.question) screenQuestions.set(request.question.id, question);
  if (page && view) {
    const ordered = [...view.questions].sort((a, b) =>
      a.id === view.focus?.id ? -1 : b.id === view.focus?.id ? 1 : b.share - a.share,
    );
    let added = 0;
    for (const item of ordered) {
      if (screenQuestions.has(item.id)) continue;
      const found = await loadQuestion(env, item.id);
      if (!found || (found.page !== page.uid && !isDrawn(place))) continue;
      screenQuestions.set(item.id, found);
      const firstTime = !isSent(`question:${item.id}`);
      if (firstTime) {
        if (added >= SCREEN_QUESTIONS && item.id !== view.focus?.id) continue;
        add(`question:${item.id}`, found.hash, questionBlock(item.id, found));
        added++;
      }
      // What <reader_view> has no room for.
      if (found.kind === "simulation") tellAnswer(item.id, found, item, firstTime);
    }
  }

  // The chapter and the section the reader is reading: the one they are
  // most likely looking at, or the section of the question they are on.
  const focus = view?.focus ?? null;
  const atOpening = focus?.kind === "section" && focus.id === null;
  const focusQuestion =
    focus?.kind === "question" && focus.id ? screenQuestions.get(focus.id) : undefined;
  const readingId =
    focus?.kind === "section"
      ? focus.id
      : focusQuestion?.page === page?.uid && focusQuestion?.section
        ? focusQuestion.section
        : request.section;
  const reading = page?.sections.find((s) => s.id === readingId);
  if (page) {
    add(`chapter:${page.uid}`, page.hash, chapterBlock(page));
    if (reading && !isQuestionSet(reading)) addSection(page, reading.id);
    else if ((atOpening || (!reading && !question && !focusQuestion)) && page.intro) {
      add(`intro:${page.uid}`, page.hash, introBlock(page));
    }
    // Other sections that fill much of the screen, within a budget
    // (screenSections in packages/core/src/ask-ai/reading.ts).
    const others = screenSections(
      pageOutline(page),
      view?.sections ?? [],
      reading?.id,
      (id) => isSent(id === null ? `intro:${page.uid}` : `section:${page.uid}#${id}`),
    );
    for (const id of others) {
      if (id === null) add(`intro:${page.uid}`, page.hash, introBlock(page));
      else addSection(page, id);
    }
  }

  for (const quote of request.quotes) {
    const title = page?.sections.find((s) => s.id === quote.section)?.title;
    blocks.push(highlightBlock(quote.text, title ?? null));
  }

  const about =
    question && request.question
      ? { id: request.question.id, preset: Boolean(request.preset) }
      : null;
  if (page) {
    blocks.push(readerViewBlock(page, view, reading, screenQuestions, about, place));
  }

  const content: Anthropic.TextBlockParam[] = [];
  if (blocks.length) content.push({ type: "text", text: blocks.join("\n\n") });
  content.push({
    type: "text",
    text: request.preset ? request.preset.prompt : request.message,
  });

  return {
    content,
    context: {
      path: request.path,
      page: uid,
      section: reading ? reading.id : null,
      question: request.question && withoutWork(request.question),
      quotes: request.quotes,
      ...(request.followup ? { followup: true } : {}),
      view: view && { ...view, questions: view.questions.map(withoutWork) },
      sent,
      hashes,
      answers,
    },
  };
}

/* Follow-up questions */

const FOLLOWUPS_OPEN = "<followups>";
const FOLLOWUPS_CLOSE = "</followups>";

/**
 * Splits the model's output into the answer, which streams to the reader,
 * and the follow-up questions it writes after the answer between
 * <followups> tags (prompts.ts), which go out with the "done" event. Text
 * that might be the start of the tag is held back until it is clear.
 */
export class FollowupSplitter {
  answer = "";
  private held = "";
  private tail: string | null = null;

  /** Takes a piece of the model's output; returns the part to show. */
  push(chunk: string): string {
    if (this.tail !== null) {
      this.tail += chunk;
      return "";
    }
    this.held += chunk;
    const at = this.held.indexOf(FOLLOWUPS_OPEN);
    if (at !== -1) {
      const shown = this.held.slice(0, at);
      this.tail = this.held.slice(at + FOLLOWUPS_OPEN.length);
      this.held = "";
      this.answer += shown;
      return shown;
    }
    let keep = 0;
    for (let k = Math.min(FOLLOWUPS_OPEN.length - 1, this.held.length); k > 0; k--) {
      if (FOLLOWUPS_OPEN.startsWith(this.held.slice(-k))) {
        keep = k;
        break;
      }
    }
    const shown = this.held.slice(0, this.held.length - keep);
    this.held = this.held.slice(this.held.length - keep);
    this.answer += shown;
    return shown;
  }

  /** At the end: whatever was held back that turned out not to be a tag. */
  flush(): string {
    const shown = this.tail === null ? this.held : "";
    this.held = "";
    this.answer += shown;
    return shown;
  }

  followups(): string[] {
    if (this.tail === null) return [];
    const end = this.tail.indexOf(FOLLOWUPS_CLOSE);
    return (end === -1 ? this.tail : this.tail.slice(0, end))
      .split("\n")
      .map((line) => line.replace(/^\s*(?:[-*]|\d+[.)])\s*/, "").trim())
      .filter((line) => line.length > 3)
      .slice(0, 3)
      .map((line) => line.slice(0, 160));
  }
}
