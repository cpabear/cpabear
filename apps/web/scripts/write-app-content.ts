/**
 * Writes the book for the mobile apps (apps/mobile), as the last step of
 * `npm run build`: a catalog of the chapters, and each exam section's
 * flashcards and multiple-choice questions, as data that native views can draw
 * (packages/core/src/app-content.ts has the shapes).
 *
 *   build/app-content/v1/catalog.json
 *   build/app-content/v1/files/far-cards.3f2a9c1b04.json
 *   build/app-content/v1/files/far-questions.77b1e0d2aa.json
 *
 * The apps look at the catalog for what has changed, so a correction to a card
 * reaches them with the site's next deploy, without an update to the app. A
 * file's name holds a hash of what is in it, so phones and Cloudflare can keep
 * it for good.
 *
 * It reads what the site's own plugins have just written, so the apps and the
 * site cannot differ. A card or a question that the apps could not show fails
 * the build (rich-text.ts).
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import {
  APP_CATALOG_FILE,
  APP_CONTENT_DIR,
  type AppCard,
  type AppCards,
  type AppCatalog,
  type AppQuestion,
  type AppQuestions,
} from "@cpabear/core/app-content";
import type { AskAiPage, AskAiQuestion } from "@cpabear/core/ask-ai/protocol";
import type { ChapterCards, FlashcardCatalog, SectionOutline } from "@cpabear/core/flashcards/types";
import { chaptersOf } from "@cpabear/core/picks";
import type { PracticeCatalog, SectionIndex } from "@cpabear/core/practice/session";
import type { RichText } from "@cpabear/core/rich-text";
import { withoutDrawings } from "../plugins/remark-drawings";
import { toRichText } from "./rich-text";

const ROOT = path.resolve(__dirname, "..");
const BUILD = path.join(ROOT, "build");
const CONTEXT = path.join(BUILD, "ask-ai-context");
const PRACTICE = path.join(ROOT, ".docusaurus/practice-pages/default");
const FLASHCARDS = path.join(ROOT, ".docusaurus/flashcards/default");
const OUT = path.join(BUILD, APP_CONTENT_DIR);

const read = <T>(...file: string[]): T =>
  JSON.parse(readFileSync(path.join(...file), "utf8")) as T;

if (!existsSync(CONTEXT)) {
  console.error("There is no build to read. Run `npm run build`.");
  process.exit(1);
}

const problems: string[] = [];
/** A text for the apps, naming the card or question if it has a problem. */
function rich(id: string, part: string, markdown: string): RichText {
  try {
    return toRichText(markdown);
  } catch (error) {
    problems.push(`${id}, ${part}: ${(error as Error).message}`);
    return [];
  }
}

// Every multiple-choice question, by ID.
type ChoiceQuestion = Extract<AskAiQuestion, { kind: "multiple-choice" }>;
const questions = new Map<string, ChoiceQuestion>();
for (const file of readdirSync(path.join(CONTEXT, "questions"))) {
  if (!file.startsWith("mcq-")) continue;
  const shard = read<Record<string, ChoiceQuestion>>(CONTEXT, "questions", file);
  for (const [id, question] of Object.entries(shard)) questions.set(id, question);
}

function questionsOf(uid: string, index: SectionIndex): AppQuestion[] {
  const { sections } = read<AskAiPage>(CONTEXT, "pages", `${uid}.json`);
  const titles = new Map(sections.map((section) => [section.id, section.title]));
  return index[uid].mcq.map(([id, , textbook]): AppQuestion => {
    const question = questions.get(id);
    if (!question) throw new Error(`${id} is in ${uid}'s list, but has no text`);
    const title = question.section && titles.get(question.section);
    return {
      id,
      textbook: textbook === 1,
      tests: question.section && title ? [question.section, title] : null,
      stem: rich(id, "question", question.stem),
      choices: question.choices.map(({ text, note, correct }, i) => ({
        text: rich(id, `choice ${i + 1}`, text),
        note: rich(id, `choice ${i + 1}'s explanation`, note),
        correct,
      })),
      explanation: rich(id, "explanation", withoutDrawings(question.explanation)),
    };
  });
}

function cardsOf(uid: string, outline: SectionOutline): AppCard[] {
  const texts = read<ChapterCards>(FLASHCARDS, "chapters", `${uid}.json`);
  return outline[uid].cards.map(([id, title]) => ({
    id,
    title,
    front: rich(`${uid}.${id}`, "front", texts[id].front),
    back: rich(`${uid}.${id}`, "back", texts[id].back),
    tests: texts[id].section,
  }));
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(path.join(OUT, "files"), { recursive: true });

function write(name: string, data: AppCards | AppQuestions): string {
  const text = JSON.stringify(data);
  const hash = createHash("sha256").update(text).digest("hex").slice(0, 10);
  const file = `files/${name}.${hash}.json`;
  writeFileSync(path.join(OUT, file), text);
  return file;
}

const practice = read<PracticeCatalog>(CONTEXT, "practice.json");
const decks = new Map(
  read<FlashcardCatalog>(FLASHCARDS, "catalog.json").flatMap((section) =>
    chaptersOf(section).map((chapter) => [chapter.uid, chapter.cards] as const),
  ),
);

const catalog: AppCatalog = {
  version: read<{ version: { label: string } }>(CONTEXT, "meta.json").version.label,
  sections: practice.map((section) => {
    const index = read<SectionIndex>(PRACTICE, "index", `${section.id}.json`);
    const outline = read<SectionOutline>(FLASHCARDS, "outlines", `${section.id}.json`);
    const uids = chaptersOf(section).map((chapter) => chapter.uid);
    const cards = Object.fromEntries(
      uids.filter((uid) => outline[uid]).map((uid) => [uid, cardsOf(uid, outline)]),
    );
    const asked = Object.fromEntries(uids.map((uid) => [uid, questionsOf(uid, index)]));
    return {
      ...section,
      parts: section.parts.map((part) => ({
        ...part,
        chapters: part.chapters.map((chapter) => ({
          ...chapter,
          cards: decks.get(chapter.uid) ?? 0,
        })),
      })),
      files: {
        cards: write(`${section.id}-cards`, cards),
        questions: write(`${section.id}-questions`, asked),
      },
    };
  }),
};

if (problems.length > 0) {
  console.error(`[app content] The apps cannot show these:\n  ${problems.join("\n  ")}`);
  process.exit(1);
}
writeFileSync(path.join(OUT, APP_CATALOG_FILE), JSON.stringify(catalog));

const count = (of: (chapter: AppCatalog["sections"][number]["parts"][number]["chapters"][number]) => number) =>
  catalog.sections
    .flatMap(chaptersOf)
    .reduce((sum, chapter) => sum + of(chapter), 0)
    .toLocaleString("en-US");
console.log(
  `[app content] ${count((c) => c.cards)} flashcards and ${count((c) => c.set + c.textbook)} questions for the apps`,
);
