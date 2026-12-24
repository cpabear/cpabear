import {
  questionShard,
  type AskAiMeta,
  type AskAiPage,
  type AskAiQuestion,
  type AskAiSection,
  type ReaderWork,
} from "../src/components/AskAI/protocol";
import {
  outlineOf,
  sectionSpan,
  isQuestionSetTitle,
  SECTION_CHARS,
  SECTION_CUT,
  type Outline,
} from "../src/components/AskAI/reading";
import {
  parseSavedId,
  type SavedAnswer,
  savedAnswersFile,
  savedAnswersIn,
  type SavedAnswers,
  type SavedCardAnswers,
} from "../src/components/AskAI/saved";
import { responsesText, simulationText } from "../src/components/Exam/simulation/text";
import { cardChapter } from "../src/components/Flashcards/address";
import type { PracticeCatalog } from "../src/components/Practice/session";
import type { Env } from "./env";

// The book's text for a question, read from the files the build writes under
// /ask-ai-context/ (plugins/ask-ai-context.ts) through the static assets
// binding. Files change only with a new deployment, which starts new
// isolates, so each isolate keeps what it has read.

const DIR = "/ask-ai-context";
const cache = new Map<string, unknown>();
/** A chapter's file is up to about 70 KB and a question file about 200 KB,
 *  so this keeps the cache well inside a Worker's memory. */
const CACHE_ENTRIES = 60;

async function readAsset<T>(env: Env, file: string): Promise<T | null> {
  if (cache.has(file)) return cache.get(file) as T | null;
  const response = await env.ASSETS.fetch(`https://assets.local${DIR}/${file}`);
  const value = response.ok ? ((await response.json()) as T) : null;
  if (cache.size >= CACHE_ENTRIES) {
    cache.delete(cache.keys().next().value as string);
  }
  cache.set(file, value);
  return value;
}

const UID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const QUESTION_ID = /^(MCQ|PRB|EX|TBS)-(FAR|AUD|REG|BAR|ISC|TCP)-\d{5}$/;

export async function bookVersion(env: Env): Promise<string | null> {
  const meta = await readAsset<AskAiMeta>(env, "meta.json");
  const version = meta?.version as { label?: string; commit?: string } | null;
  if (!version) return null;
  return (
    [version.label, version.commit?.slice(0, 7)].filter(Boolean).join(" ") ||
    null
  );
}

/** The uid of the chapter at a URL path, such as /far/assets/inventory. */
export async function pageAtPath(
  env: Env,
  path: string,
): Promise<string | null> {
  const paths = await readAsset<Record<string, string>>(env, "paths.json");
  if (!paths) return null;
  let normalized = path;
  try {
    normalized = decodeURI(path);
  } catch {
    // Keep the path as sent.
  }
  if (normalized.length > 1) normalized = normalized.replace(/\/+$/, "");
  return paths[normalized] ?? null;
}

/** Every chapter with practice questions, for naming a practice session
 *  (plugins/practice-pages.ts writes the file). */
export async function loadPracticeCatalog(env: Env): Promise<PracticeCatalog> {
  return (await readAsset<PracticeCatalog>(env, "practice.json")) ?? [];
}

export async function loadPage(
  env: Env,
  uid: string,
): Promise<AskAiPage | null> {
  if (!UID.test(uid)) return null;
  return readAsset<AskAiPage>(env, `pages/${uid}.json`);
}

/** A practice question, simulation, or exercise by its ID, or a flashcard by
 *  its key. */
export async function loadQuestion(
  env: Env,
  id: string,
): Promise<AskAiQuestion | null> {
  const uid = cardChapter(id);
  if (uid) {
    const cards = await readAsset<Record<string, AskAiQuestion>>(env, `cards/${uid}.json`);
    return cards && Object.hasOwn(cards, id) ? cards[id] : null;
  }
  if (!QUESTION_ID.test(id)) return null;
  const shard = await readAsset<Record<string, AskAiQuestion>>(
    env,
    `questions/${questionShard(id)}.json`,
  );
  return shard?.[id] ?? null;
}

/** A saved answer by its ID (src/components/AskAI/saved.ts), if this build
 *  serves it. */
export async function loadSavedAnswer(
  env: Env,
  id: string,
): Promise<SavedAnswer | null> {
  const parsed = parseSavedId(id);
  if (!parsed) return null;
  const file = await readAsset<SavedAnswers | SavedCardAnswers>(
    env,
    savedAnswersFile(parsed.question),
  );
  const answers = savedAnswersIn(file, parsed.question)?.answers;
  return answers?.find((answer) => answer.id === id) ?? null;
}

/* Sections */

/** A chapter's outline, worked out once per chapter file. */
const outlines = new WeakMap<AskAiPage, Outline>();

export function pageOutline(page: AskAiPage): Outline {
  let outline = outlines.get(page);
  if (!outline) {
    outline = outlineOf(page);
    outlines.set(page, outline);
  }
  return outline;
}

export type SectionText = {
  /** The heading the text starts at. */
  id: string;
  title: string;
  hash: string;
  text: string;
};

/**
 * The text to send for a reader reading under heading `id`: its whole `##`
 * section when that is not too long, otherwise the reader's own subsection,
 * cut short if even that is too long (sectionSpan in
 * src/components/AskAI/reading.ts, which the spotlight shares).
 */
export function sectionText(page: AskAiPage, id: string): SectionText | null {
  const span = sectionSpan(pageOutline(page).sections, id);
  if (!span) return null;
  const section = page.sections[span.index];
  const text = page.sections
    .slice(span.index, span.end)
    .map((part) => part.text)
    .join("\n\n");
  return {
    id: section.id,
    title: section.title,
    hash: section.hash,
    text:
      text.length > SECTION_CHARS ? `${text.slice(0, SECTION_CHARS)}${SECTION_CUT}` : text,
  };
}

/** Practice sets, whose text is only question markers, the problems, and
 *  their answers. A question in one is sent without its section. */
export function isQuestionSet(section: AskAiSection | undefined): boolean {
  return Boolean(section && isQuestionSetTitle(section.title));
}

/* What the model reads */

function attribute(value: string): string {
  return value.replace(/"/g, "'");
}

/** The chapter's title and outline. Each entry links to its section, and
 *  the model is told to link only to these. */
export function chapterBlock(page: AskAiPage): string {
  const outline = page.sections
    .map(
      (section) =>
        `${"  ".repeat(Math.max(0, section.level - 2))}- [${section.title}](${page.url}#${section.id})`,
    )
    .join("\n");
  return [
    `<chapter title="${attribute(page.title)}" exam_section="${page.exam}"${page.part ? ` part="${attribute(page.part)}"` : ""} url="${page.url}">`,
    "Outline:",
    outline,
    "</chapter>",
  ].join("\n");
}

export function sectionBlock(page: AskAiPage, section: SectionText): string {
  return [
    `<section chapter="${attribute(page.title)}" title="${attribute(section.title)}" url="${page.url}#${section.id}">`,
    section.text,
    "</section>",
  ].join("\n");
}

export function introBlock(page: AskAiPage): string {
  return [
    `<section chapter="${attribute(page.title)}" title="Introduction" url="${page.url}">`,
    page.intro,
    "</section>",
  ].join("\n");
}

export function questionBlock(id: string, question: AskAiQuestion): string {
  if (question.kind === "multiple-choice") {
    const choices = question.choices
      .map((choice, index) =>
        [
          `Choice ${index + 1}${choice.correct ? " (the correct answer)" : ""}: ${choice.text}`,
          choice.note ? `The book's explanation of this choice: ${choice.note}` : null,
        ]
          .filter(Boolean)
          .join("\n"),
      )
      .join("\n\n");
    return [
      `<question id="${id}" kind="multiple-choice">`,
      question.stem,
      "",
      choices,
      "",
      `The book's overall explanation: ${question.explanation}`,
      "</question>",
    ].join("\n");
  }
  if (question.kind === "problem") {
    return [
      `<question id="${id}" kind="practice-question">`,
      question.text,
      "",
      question.answer
        ? `The book's answer: ${question.answer}`
        : "The book's answer is not available.",
      "</question>",
    ].join("\n");
  }
  if (question.kind === "simulation") {
    return [
      `<question id="${id}" kind="simulation">`,
      simulationText(question.task),
      "</question>",
    ].join("\n");
  }
  if (question.kind === "flashcard") {
    return [
      `<question id="${id}" kind="flashcard" title="${attribute(question.title)}">`,
      `The card's question: ${question.front}`,
      "",
      `The card's answer: ${question.back}`,
      "</question>",
    ].join("\n");
  }
  return [`<question id="${id}" kind="exercise">`, question.text, "</question>"].join(
    "\n",
  );
}

/** Whether the reader has answered a multiple-choice question, and how, or
 *  their responses to a simulation. */
export function readerAnswerBlock(
  id: string,
  question: AskAiQuestion,
  { picked, work }: ReaderWork,
): string | null {
  if (question.kind === "simulation") {
    return [
      `<reader_responses question="${attribute(id)}">`,
      responsesText(question.task, work?.responses ?? {}, work?.checked ?? false),
      "</reader_responses>",
    ].join("\n");
  }
  if (question.kind !== "multiple-choice") return null;
  const choice =
    typeof picked === "number" ? question.choices[picked] : undefined;
  const open = `<reader_answer question="${attribute(id)}">`;
  if (!choice) {
    return `${open}The reader has not answered this question yet.</reader_answer>`;
  }
  return `${open}The reader picked choice ${picked! + 1} (${choice.text}), which is ${choice.correct ? "correct" : "wrong"}.</reader_answer>`;
}

export function highlightBlock(
  text: string,
  sectionTitle: string | null,
): string {
  return [
    `<highlight${sectionTitle ? ` section="${attribute(sectionTitle)}"` : ""}>`,
    text,
    "</highlight>",
  ].join("\n");
}
