import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { LoadContext, Plugin } from "@docusaurus/types";
import { isCalculationCard } from "../src/components/AskAI/presets";
import type { AskAiQuestion } from "../src/components/AskAI/protocol";
import { cardKey, STUDY_PATH } from "../src/components/Flashcards/address";
import { ASK_AI_DIR, logSavedAnswers, writeCardAnswers } from "./ask-ai-context";
import { hash, plainText } from "./book-refs";
import { sectionOf } from "./question-ids";

// Flashcards (a prototype): /flashcards picks what to study, and
// /flashcards/study studies it: every card of an exam section, of the
// chapters picked, or of one chapter. Every card has a front and a back,
// written for it in flashcards/, at the chapter's own path
// (flashcards/far/assets/inventory.md for docs/far/assets/inventory.md). The
// book's practice questions are not flashcards: they stay in the chapters and
// the practice sets, since a card is far shorter. A chapter without a deck is
// not listed.
//
// A deck file has the chapter's uid in its front matter, then one card per
// "## <card-id>" heading: a "title:" line that names the card in the outline
// and over the progress bar, a "section: <heading-id>" line naming the part of
// the chapter it tests, the front, a line of "???", and the back,
// both in the book's Markdown. A "calculation: yes" or "calculation: no" line
// beside those two corrects the guess about whether the card is worked with
// numbers (isCalculationCard). A card's ID names it for good: it is part of
// the card's address (card=far-inventory.lifo-liquidation), so a link to it
// keeps working when its wording changes. The build fails on a deck whose
// chapter, card IDs, titles, sections, or sides are wrong, and on a card that
// is too long (tooLong).
//
// The cards reach the browser in three kinds of file, as generated data that
// src/components/Flashcards/data.ts imports when it needs them: the catalog
// (every chapter and its number of cards, on both pages), an outline for each
// exam section (its cards' titles), and a file for each chapter (its cards'
// text). So a whole section opens on its outline alone, and each chapter's
// text follows as the reader gets to it.
//
// The build also writes each chapter's cards for Ask AI, which reads the card
// on the reader's screen (ask-ai-context/cards/<uid>.json, for the Worker), and
// its saved answers to their suggested questions
// (ask-ai-context/card-answers/<uid>.json).

export const FLASHCARDS_DIR = "flashcards";

type DeckCard = {
  /** Unique within its deck: lowercase words joined by hyphens. */
  id: string;
  /** Names the card in the outline, without giving away its answer. */
  title: string;
  front: string;
  back: string;
  /** The heading ID of the part of the chapter it tests. */
  section: string;
  /** Whether it is worked with numbers, which decides Ask AI's suggested
   *  questions for it (src/components/AskAI/presets.ts). */
  calculation: boolean;
};

export type FlashcardChapter = {
  uid: string;
  title: string;
  /** The chapter's page in the book. */
  url: string;
  /** How many cards it has. */
  cards: number;
};
export type FlashcardPart = { label: string; chapters: FlashcardChapter[] };
/** A card as the page that picks chapters shows it: text with nothing in it but
 *  bold. */
export type SampleCard = { chapter: string; front: string; back: string };
export type FlashcardSection = { id: string; parts: FlashcardPart[]; sample: SampleCard | null };
/** Every chapter with cards, by exam section and part, in the book's order. */
export type FlashcardCatalog = FlashcardSection[];

/** A card in an outline: its ID, its title, and which of its chapter's
 *  headings (by position in `groups`) it is listed under. */
export type OutlineCard = [id: string, title: string, group: number, calculation: 0 | 1];
export type ChapterOutline = { groups: string[]; cards: OutlineCard[] };
/** An exam section's outline: each chapter's, by uid. */
export type SectionOutline = Record<string, ChapterOutline>;

export type CardText = {
  front: string;
  back: string;
  /** The heading of the chapter it tests, by ID and text, for the link to
   *  the book. */
  section: [id: string, text: string];
};
/** A chapter's cards' text, by card ID. */
export type ChapterCards = Record<string, CardText>;

type SectionHeading = {
  /** Its text, for the card's link to the book. */
  text: string;
  /** The text of the chapter's main (##) heading it is under, or its own,
   *  which groups the cards in the outline. */
  group: string;
};

type Doc = {
  id: string;
  title: string;
  source: string;
  permalink: string;
  frontMatter: Record<string, unknown>;
};
type SidebarItem =
  | { type: "doc" | "ref"; id: string; label?: string }
  | { type: "category"; label: string; items: SidebarItem[] }
  | { type: string; [key: string]: unknown };
type LoadedVersion = { docs: Doc[]; sidebars: Record<string, SidebarItem[]> };
type DocsContent = { loadedVersions: LoadedVersion[] };

const SECTIONS = ["far", "aud", "reg", "bar", "isc", "tcp"];
/** The card each exam section shows on /flashcards, by its key: short on both
 *  sides, and with no Markdown but bold. */
const SAMPLES: Record<string, string> = {
  far: "far-financial-ratio-analysis.quick-ratio",
  aud: "aud-risk-assessment-procedures.inherent-risk-definition",
  reg: "reg-c-corporation.form-1120-due-date",
  bar: "bar-budgeting-forecasting-and-projection.rolling-budget",
  isc: "isc-it-infrastructure.shadow-it",
  tcp: "tcp-s-corporations.negative-aaa",
};
const NOT_PLAIN = /[$|`[\]\n\\]/;
const HEADING = /^(#{2,6})\s+(.+?)\s*\{\/\*\s*#([A-Za-z0-9-]+)\s*\*\/\}\s*$/;
const FENCE = /^\s*(```|~~~)/;
const CARD_HEADING = /^##\s+(\S+)\s*$/;
const CARD_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const TITLE_LINE = /^title:\s*(\S.*?)\s*$/;
const SECTION_LINE = /^section:\s*(\S+)\s*$/;
const CALCULATION_LINE = /^calculation:\s*(yes|no)\s*$/;
const DIVIDER = /^\?\?\?\s*$/;

function docIds(items: SidebarItem[]): string[] {
  return items.flatMap((item) => {
    if (item.type === "doc" || item.type === "ref") return [item.id as string];
    if (item.type === "category") return docIds(item.items as SidebarItem[]);
    return [];
  });
}

/** Each heading's ID, with its text (without Markdown) and the main
 *  heading it is under. */
function headings(lines: string[]): Record<string, SectionHeading> {
  const found: Record<string, SectionHeading> = {};
  let group = "";
  let fence = false;
  for (const line of lines) {
    if (FENCE.test(line)) fence = !fence;
    if (fence) continue;
    const match = HEADING.exec(line);
    if (!match) continue;
    const text = plainText(match[2]);
    if (match[1] === "##") group = text;
    found[match[3]] = { text, group: group || text };
  }
  return found;
}

// A card is read at a glance, whole, on a phone. These limits keep its question
// and answer, which show together once it is turned, to about one screen.
/** The most characters a front and a back may have, as read. A front is a term,
 *  a few keywords, or a clipped question. One that gives amounts, dates, or
 *  other figures to work with may be longer. */
const FRONT_LIMIT = 90;
const FIGURES_FRONT_LIMIT = 150;
const BACK_LIMIT = 320;
/** A row of a table, an entry, or a query, or a formula of its own, takes the
 *  room of about this many characters, and a card with any may have this many
 *  in all, both sides together. */
const ROW = 45;
const FIGURE_LIMIT = 640;

/** The length of one side of a card: the characters of its words, without
 *  Markdown, its rows of tables, entries, queries, and formulas, and whether
 *  its words give any figures. */
function measure(text: string): { characters: number; rows: number; figures: boolean } {
  const words: string[] = [];
  let rows = 0;
  let fence = false;
  let math = false;
  for (const line of text.split("\n")) {
    if (FENCE.test(line)) {
      fence = !fence;
    } else if (!fence && line.trim() === "$$") {
      math = !math;
      if (math) rows += 1;
    } else if (fence || math) {
      if (fence && line.trim()) rows += 1;
    } else if (/^\s*\|/.test(line)) {
      if (!/^\s*\|[\s:|-]+\|?\s*$/.test(line)) rows += 1;
    } else if (/^\s*\$\$/.test(line)) {
      rows += 1;
    } else {
      words.push(line);
    }
  }
  const read = words
    .join(" ")
    .replace(/\]\([^)]*\)/g, "")
    .replace(/\\[a-zA-Z]+/g, " ")
    .replace(/[*`\\[\]{}$]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return { characters: read.length, rows, figures: /\d/.test(read) };
}

/** What makes a card too long, if anything does. */
function tooLong(front: string, back: string): string | null {
  const [f, b] = [measure(front), measure(back)];
  const frontLimit = f.figures ? FIGURES_FRONT_LIMIT : FRONT_LIMIT;
  if (f.characters > frontLimit) {
    return `the front has ${f.characters} characters, over the limit of ${frontLimit}`;
  }
  if (b.characters > BACK_LIMIT) {
    return `the back has ${b.characters} characters, over the limit of ${BACK_LIMIT}`;
  }
  const rows = f.rows + b.rows;
  const size = f.characters + b.characters + rows * ROW;
  if (rows > 0 && size > FIGURE_LIMIT) {
    return `its words and ${rows} rows come to ${size}, over the limit of ${FIGURE_LIMIT} (a row counts as ${ROW} characters)`;
  }
  return null;
}

/** Reads a deck file: its chapter's uid and its cards. Problems go in
 *  `errors`, each naming the file and the card. */
export function parseDeck(
  file: string,
  text: string,
  errors: string[],
): { chapter: string | null; cards: DeckCard[] } {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  let start = 0;
  let chapter: string | null = null;
  if (lines[0]?.trim() === "---") {
    const end = lines.indexOf("---", 1);
    for (const line of lines.slice(1, end)) {
      const match = /^chapter:\s*(\S+)\s*$/.exec(line);
      if (match) chapter = match[1];
    }
    start = end + 1;
  }
  if (!chapter) errors.push(`${file}: no "chapter:" in its front matter`);

  const cards: DeckCard[] = [];
  let current: {
    id: string;
    title: string;
    section: string | null;
    calculation: boolean | null;
    lines: string[];
  } | null = null;
  let fence = false;
  const finish = () => {
    if (!current) return;
    const at = `${file}, card ${current.id}`;
    const { id, title, section } = current;
    if (!title) errors.push(`${at}: no "title:" line`);
    if (!section) errors.push(`${at}: no "section:" line`);
    if (title && cards.some((card) => card.title === title)) {
      errors.push(`${at}: the title "${title}" is used twice`);
    }
    const divider = current.lines.findIndex((line) => DIVIDER.test(line));
    if (divider < 0) {
      errors.push(`${at}: no "???" line between its front and back`);
    } else {
      const front = current.lines.slice(0, divider).join("\n").trim();
      const back = current.lines.slice(divider + 1).join("\n").trim();
      if (!front) errors.push(`${at}: the front is empty`);
      if (!back) errors.push(`${at}: the back is empty`);
      const long = tooLong(front, back);
      if (long) errors.push(`${at}: ${long}`);
      const calculation = current.calculation ?? isCalculationCard(front, back);
      cards.push({ id, title, front, back, section: section ?? "", calculation });
    }
    current = null;
  };
  for (const line of lines.slice(start)) {
    if (FENCE.test(line)) fence = !fence;
    const heading = fence ? null : CARD_HEADING.exec(line);
    if (heading) {
      finish();
      const id = heading[1];
      if (!CARD_ID.test(id)) errors.push(`${file}: card ID "${id}" is not lowercase words joined by hyphens`);
      if (cards.some((card) => card.id === id)) errors.push(`${file}: card ID "${id}" is used twice`);
      current = { id, title: "", section: null, calculation: null, lines: [] };
      continue;
    }
    if (!current) {
      if (line.trim()) errors.push(`${file}: text before the first card: "${line.trim().slice(0, 40)}"`);
      continue;
    }
    // Its "title:" and "section:" lines, and a "calculation:" line if it has
    // one, come before the front.
    const opening = current.lines.every((l) => !l.trim());
    const title = opening && !current.title ? TITLE_LINE.exec(line) : null;
    const section = opening && current.section === null ? SECTION_LINE.exec(line) : null;
    const calculation = opening ? CALCULATION_LINE.exec(line) : null;
    if (title) current.title = title[1];
    else if (section) current.section = section[1];
    else if (calculation) current.calculation = calculation[1] === "yes";
    else current.lines.push(line);
  }
  finish();
  return { chapter, cards };
}

const PLUGIN = "flashcards";
/** Where the generated data is, as routes and imports name it. */
const DATA = `@generated/${PLUGIN}/default`;

export default function flashcards(context: LoadContext): Plugin {
  /** Each chapter's cards as Ask AI reads them, by the chapter's uid and then
   *  the card's key (src/components/Flashcards/address.ts). */
  const forAskAi = new Map<string, Record<string, AskAiQuestion>>();

  return {
    name: PLUGIN,

    getPathsToWatch() {
      return [path.join(context.siteDir, FLASHCARDS_DIR, "**/*.md")];
    },

    async allContentLoaded({ allContent, actions }) {
      const plugins = allContent["docusaurus-plugin-content-docs"];
      const version = (plugins?.default as DocsContent | undefined)?.loadedVersions[0];
      if (!version) return;
      const docs = new Map(version.docs.map((doc) => [doc.id, doc]));
      const fileOf = (doc: Doc) => path.join(context.siteDir, doc.source.replace(/^@site\//, ""));
      const errors: string[] = [];
      const used = new Set<string>();
      forAskAi.clear();

      const chapterOf = (
        id: string,
      ): { chapter: FlashcardChapter; outline: ChapterOutline; cards: ChapterCards } | null => {
        const doc = docs.get(id);
        if (!doc || id.endsWith("/index")) return null;
        const file = fileOf(doc);
        const relative = path.relative(path.join(context.siteDir, "docs"), file);
        if (!sectionOf(relative)) return null;
        const uid = doc.frontMatter.uid;
        if (typeof uid !== "string") return null;
        const lines = readFileSync(file, "utf8").split("\n");
        const heads = headings(lines);

        const outline: ChapterOutline = { groups: [], cards: [] };
        const cards: ChapterCards = {};
        const asked: Record<string, AskAiQuestion> = {};

        const deckFile = path.join(
          context.siteDir,
          FLASHCARDS_DIR,
          relative.replace(/\.mdx?$/, ".md"),
        );
        if (existsSync(deckFile)) {
          used.add(deckFile);
          const shown = path.relative(context.siteDir, deckFile);
          const deck = parseDeck(shown, readFileSync(deckFile, "utf8"), errors);
          if (deck.chapter && deck.chapter !== uid) {
            errors.push(`${shown}: its chapter is "${deck.chapter}", but the chapter at this path is "${uid}"`);
          }
          for (const { id: cardId, title, front, back, section, calculation } of deck.cards) {
            const heading = heads[section];
            if (section && !heading) {
              errors.push(`${shown}, card ${cardId}: no heading "${section}" in ${uid}`);
            }
            const { text, group } = heading ?? { text: doc.title, group: doc.title };
            let at = outline.groups.indexOf(group);
            if (at < 0) at = outline.groups.push(group) - 1;
            outline.cards.push([cardId, title, at, calculation ? 1 : 0]);
            cards[cardId] = { front, back, section: [section, text] };
            asked[cardKey(uid, cardId)] = {
              kind: "flashcard",
              page: uid,
              section,
              hash: hash([title, front, back].join("\n")),
              title,
              front,
              back,
              calculation,
            };
          }
        }
        if (outline.cards.length === 0) return null;
        forAskAi.set(uid, asked);
        return {
          chapter: { uid, title: doc.title, url: doc.permalink, cards: outline.cards.length },
          outline,
          cards,
        };
      };

      const catalog: FlashcardCatalog = [];
      const files: [name: string, data: unknown][] = [];
      for (const exam of SECTIONS) {
        const parts: FlashcardPart[] = [];
        const outlines: SectionOutline = {};
        let sample: SampleCard | null = null;
        for (const item of version.sidebars[`${exam}Sidebar`] ?? []) {
          if (item.type !== "category") continue;
          const chapters: FlashcardChapter[] = [];
          for (const id of docIds(item.items as SidebarItem[])) {
            const found = chapterOf(id);
            if (!found) continue;
            chapters.push(found.chapter);
            outlines[found.chapter.uid] = found.outline;
            files.push([`chapters/${found.chapter.uid}.json`, found.cards]);
            for (const [cardId, { front, back }] of Object.entries(found.cards)) {
              if (cardKey(found.chapter.uid, cardId) !== SAMPLES[exam]) continue;
              sample = { chapter: found.chapter.title, front, back };
            }
          }
          if (chapters.length > 0) parts.push({ label: item.label as string, chapters });
        }
        if (!sample || NOT_PLAIN.test(sample.front + sample.back)) {
          errors.push(`the sample card "${SAMPLES[exam]}" is missing or not plain text (SAMPLES in plugins/flashcards.ts)`);
        }
        catalog.push({ id: exam, parts, sample });
        files.push([`outlines/${exam}.json`, outlines]);
      }
      files.push(["catalog.json", catalog]);

      // A deck file at a path with no chapter.
      const root = path.join(context.siteDir, FLASHCARDS_DIR);
      if (existsSync(root)) {
        for (const entry of readdirSync(root, { recursive: true, encoding: "utf8" })) {
          const file = path.join(root, entry);
          if (!file.endsWith(".md") || path.basename(file) === "README.md") continue;
          if (!used.has(file)) {
            errors.push(`${path.relative(context.siteDir, file)}: no chapter at the same path in docs/`);
          }
        }
      }

      if (errors.length > 0) {
        const message = `Flashcards:\n  ${errors.join("\n  ")}`;
        if (process.env.NODE_ENV === "production") throw new Error(message);
        console.warn(message);
      }

      await Promise.all(files.map(([name, data]) => actions.createData(name, JSON.stringify(data))));
      const page = (route: string, component: string, props?: Record<string, unknown>) =>
        actions.addRoute({
          path: route,
          component: `@site/src/components/Flashcards/${component}.tsx`,
          exact: true,
          modules: { catalog: `${DATA}/catalog.json` },
          ...(props ? { props } : {}),
        });
      page("/flashcards", "IndexPage");
      page(STUDY_PATH, "StudyPage");
      for (const id of SECTIONS) page(`/flashcards/${id}`, "PickerPage", { sectionId: id });
    },

    async postBuild({ outDir }) {
      const dir = path.join(outDir, ASK_AI_DIR, "cards");
      mkdirSync(dir, { recursive: true });
      for (const [uid, cards] of forAskAi) {
        writeFileSync(path.join(dir, `${uid}.json`), JSON.stringify(cards));
      }
      logSavedAnswers(writeCardAnswers(context.siteDir, outDir, forAskAi), PLUGIN, "flashcard");
    },
  };
}
