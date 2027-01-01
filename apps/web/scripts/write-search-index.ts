/**
 * Writes what the search window (src/theme/SearchBar) searches, as the last
 * step of `npm run build`: an index for each place a reader can look, so the
 * browser loads only the one it needs.
 *
 *   build/search/textbook     the chapters, and the site's other pages
 *   build/search/practice     every multiple-choice question and simulation
 *   build/search/flashcards   every flashcard
 *
 * The first is made from the pages' HTML, as Pagefind usually works, without
 * what they mark `data-pagefind-ignore`. A question or a card is a record of
 * its own in the other two, made from the data the apps get
 * (write-app-content.ts, which runs first), so a search leads to the very
 * question or card. A result shows the words that it was found by, taken from
 * the record's content, so that holds a question's stem and choices, or a
 * card's front, and never what gives the answer away. An explanation and a
 * card's back are in the record's metadata (`unseen`), which a search reads
 * but no result shows.
 *
 * Each record and each chapter has its exam section as a filter.
 */
import { readdirSync, readFileSync, rmSync } from "node:fs";
import path from "node:path";
import createJiti from "jiti";
import type { CustomRecord, PagefindIndex } from "pagefind";
import {
  APP_CATALOG_FILE,
  APP_CONTENT_DIR,
  type AppCards,
  type AppCatalog,
  type AppQuestions,
} from "@cpabear/core/app-content";
import { questionShard, type AskAiQuestion } from "@cpabear/core/ask-ai/protocol";
import { breakdownText, readBreakdown } from "@cpabear/core/breakdown";
import { cardKey } from "@cpabear/core/flashcards/address";
import { studyUrl } from "@cpabear/core/flashcards/session";
import { chaptersOf } from "@cpabear/core/picks";
import { SESSION_PATH, type SectionIndex } from "@cpabear/core/practice/session";
import type { Block, Inline, RichText } from "@cpabear/core/rich-text";
import { SEARCH_DIR, SEARCH_PLACES, type SearchPlace } from "@cpabear/core/search";
import { EXAM_SECTIONS, setUrl } from "@cpabear/core/sections";
import { plainText } from "../plugins/book-refs";

const ROOT = path.resolve(__dirname, "..");
const BUILD = path.join(ROOT, "build");
const APP = path.join(BUILD, APP_CONTENT_DIR);
const OUT = path.join(BUILD, SEARCH_DIR);

/** The files an index may keep its records in. One for each question or card
 *  would be thousands, and Cloudflare counts every file of the site. */
const MAX_FILES = 300;

// Pagefind is an ES module alone, which jiti, which runs this script, finds
// only when asked to.
const { close, createIndex } = createJiti(__filename, { esmResolve: true })(
  "pagefind",
) as typeof import("pagefind");

const read = <T>(...file: string[]): T =>
  JSON.parse(readFileSync(path.join(...file), "utf8")) as T;

function stop(where: string, errors: string[]): void {
  if (errors.length === 0) return;
  console.error(`[search] ${where}: ${errors.join("; ")}`);
  process.exit(1);
}

/** A formula in words and signs, without LaTeX's commands. */
const formulaWords = (tex: string): string =>
  tex
    .replace(/\\(?:text|mathrm|textbf)\{([^{}]*)\}/g, "$1")
    .replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, "$1 / $2")
    .replace(/\\times/g, "×")
    .replace(/\\div/g, "÷")
    .replace(/\\([$%&#_])/g, "$1")
    .replace(/\\[a-zA-Z]+|[{}\\]/g, " ");

const inlineWords = (text: Inline[]): string =>
  text
    .map((run): string => {
      if (typeof run === "string") return run;
      if ("b" in run) return inlineWords(run.b);
      if ("i" in run) return inlineWords(run.i);
      return "code" in run ? run.code : formulaWords(run.math);
    })
    .join("");

/** The words of a card's or a question's text, on one line. */
const words = (text: RichText): string =>
  text
    .map((block: Block): string => {
      switch (block.kind) {
        case "p":
          return inlineWords(block.text);
        case "list":
          return block.items.map(words).join(" ");
        case "table":
          return block.rows.map((row) => row.map(inlineWords).join(" ")).join(" ");
        case "math":
          return formulaWords(block.tex);
        case "breakdown":
          return breakdownText(readBreakdown(block.code));
        default:
          // An entry, without the types of its accounts.
          return block.code.replace(/\[[a-z]+(?:=[^\]]*)?\]/g, "");
      }
    })
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();

/** The HTML files of the build, by their path in it. */
function htmlFiles(dir = ""): string[] {
  return readdirSync(path.join(BUILD, dir), { withFileTypes: true }).flatMap((entry) => {
    const file = path.posix.join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(file);
    return entry.name.endsWith(".html") ? [file] : [];
  });
}

async function write(place: SearchPlace, fill: (index: PagefindIndex) => Promise<void>) {
  const { index, errors } = await createIndex({ forceLanguage: "en", maxFragments: MAX_FILES });
  stop(place, errors);
  await fill(index!);
  stop(place, (await index!.writeFiles({ outputPath: path.join(OUT, place) })).errors);
}

const records = (list: CustomRecord[]) => async (index: PagefindIndex) => {
  for (const { errors } of await Promise.all(list.map((record) => index.addCustomRecord(record)))) {
    stop("records", errors);
  }
};

async function main() {
  rmSync(OUT, { recursive: true, force: true });
  const catalog = read<AppCatalog>(APP, APP_CATALOG_FILE);
  const questions: CustomRecord[] = [];
  const cards: CustomRecord[] = [];

  for (const section of catalog.sections) {
    const asked = read<AppQuestions>(APP, section.files.questions);
    const decks = read<AppCards>(APP, section.files.cards);
    const index = read<SectionIndex>(
      ROOT,
      ".docusaurus/practice-pages/default/index",
      `${section.id}.json`,
    );
    const filters = { section: [section.id] };
    for (const chapter of chaptersOf(section)) {
      for (const question of asked[chapter.uid] ?? []) {
        const home = question.textbook ? chapter.url : setUrl(chapter.url);
        questions.push({
          url: `${setUrl(chapter.url)}#${question.id}`,
          content: [question.stem, ...question.choices.map(({ text }) => text)].map(words).join(" "),
          language: "en",
          meta: {
            title: chapter.title,
            // The heading that it tests, which for a review question says
            // nothing.
            ...(question.tests && question.tests[0] !== "review-questions"
              ? { note: question.tests[1] }
              : {}),
            // Where it is for a reader who leaves the textbook's questions out
            // of the practice sets.
            home: `${home}#${question.id}`,
            unseen: words(question.explanation),
          },
          filters,
        });
      }
      for (const [id] of index[chapter.uid]?.tbs ?? []) {
        const file = path.join(BUILD, "ask-ai-context/questions", `${questionShard(id)}.json`);
        const found = read<Record<string, AskAiQuestion>>(file)[id];
        if (found?.kind !== "simulation") throw new Error(`${id} is not a simulation`);
        const { task } = found;
        const text = [
          ...task.body.flatMap((block) => (block.kind === "p" ? [block.text] : [])),
          ...task.exhibits.map((exhibit) => exhibit.title),
        ];
        questions.push({
          url: `${SESSION_PATH}?from=${chapter.uid}&type=tbs#${id}`,
          content: plainText(text.join(" ")).replace(/\*\*|__/g, "").replace(/\s+/g, " "),
          language: "en",
          meta: {
            title: task.title ?? chapter.title,
            note: "Simulation",
            unseen: chapter.title,
          },
          filters,
        });
      }
      for (const card of decks[chapter.uid] ?? []) {
        cards.push({
          url: studyUrl(chapter.uid, null, { key: cardKey(chapter.uid, card.id) }),
          content: words(card.front),
          language: "en",
          meta: { title: card.title, note: chapter.title, unseen: words(card.back) },
          filters,
        });
      }
    }
  }

  // The practice and flashcards pages are left out of the textbook's index:
  // what they hold is in the other two.
  const pages = htmlFiles().filter((file) => !/^(?:practice|flashcards)(?:\/|\.html$)/.test(file));
  const codes = new Set<string>(EXAM_SECTIONS.map(({ id }) => id));
  const textbook = async (index: PagefindIndex) => {
    const added = await Promise.all(
      pages.map((file) => {
        const html = readFileSync(path.join(BUILD, file), "utf8");
        const section = /^textbook\/([a-z]+)[/.]/.exec(file)?.[1];
        const content =
          section && codes.has(section)
            ? html.replace("<html", `<html data-pagefind-filter="section:${section}"`)
            : html;
        return index.addHTMLFile({ sourcePath: file, content });
      }),
    );
    for (const { errors } of added) stop("pages", errors);
  };

  const fill: Record<SearchPlace, (index: PagefindIndex) => Promise<void>> = {
    textbook,
    practice: records(questions),
    flashcards: records(cards),
  };
  await Promise.all(SEARCH_PLACES.map((place) => write(place, fill[place])));
  await close();
  const count = (n: number) => n.toLocaleString("en-US");
  console.log(
    `[search] ${count(pages.length)} pages, ${count(questions.length)} questions, and ${count(cards.length)} flashcards`,
  );
}

main().catch((error) => {
  console.error("[search]", error);
  process.exit(1);
});
