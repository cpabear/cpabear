import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import type { LoadContext, Plugin } from "@docusaurus/types";
import { practiceAnswers, questionText } from "./ask-ai-context";
import { plainText } from "./book-refs";
import { findQuestions, sectionOf } from "./question-ids";

// Flashcards (a prototype): /flashcards picks what to study, and
// /flashcards/study studies it: every card of an exam section, of the
// chapters picked, or of one chapter. Every card has a front and a back. A
// chapter's cards are:
//
// - the key ideas written for it in flashcards/, at the chapter's own path
//   (flashcards/far/assets/inventory.md for docs/far/assets/inventory.md).
// - its open-ended practice questions, with their answers on the back, read
//   from the chapter itself.
//
// Multiple-choice questions are not flashcards: they stay in the chapters and
// the practice sets. A chapter with neither kind of card is not listed.
//
// A deck file has the chapter's uid in its front matter, then one card per
// "## <card-id>" heading: a "title:" line that names the card in the outline
// and over the progress bar, an optional "section: <heading-id>" line naming
// the part of the chapter it tests, the front, a line of "???", and the back,
// both in the book's Markdown. A card's ID names it for good: it is part of
// the card's address (card=far-inventory.lifo-liquidation), so a link to it
// keeps working when its wording changes. The build fails on a deck whose
// chapter, card IDs, titles, sections, or sides are wrong.
//
// The cards reach the browser in three kinds of file, as generated data that
// src/components/Flashcards/data.ts imports when it needs them: the catalog
// (every chapter and its number of cards, on both pages), an outline for each
// exam section (its cards' titles), and a file for each chapter (its cards'
// text). So a whole section opens on its outline alone, and each chapter's
// text follows as the reader gets to it.

export const FLASHCARDS_DIR = "flashcards";

type RecallCard = {
  /** Unique within its deck: lowercase words joined by hyphens. */
  id: string;
  /** Names the card in the outline, without giving away its answer. */
  title: string;
  front: string;
  back: string;
  /** The heading ID of the part of the chapter it tests. */
  section: string | null;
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
export type FlashcardSection = { id: string; parts: FlashcardPart[] };
/** Every chapter with cards, by exam section and part, in the book's order. */
export type FlashcardCatalog = FlashcardSection[];

/** A card in an outline: its ID, its title, and which of its chapter's
 *  headings (by position in `groups`) it is listed under. */
export type OutlineCard = [id: string, title: string, group: number];
export type ChapterOutline = { groups: string[]; cards: OutlineCard[] };
/** An exam section's outline: each chapter's, by uid. */
export type SectionOutline = Record<string, ChapterOutline>;

export type CardText = {
  front: string;
  back: string;
  /** The heading of the chapter it tests, by ID and text, for the link to
   *  the book. */
  section?: [id: string, text: string];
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
const HEADING = /^(#{2,6})\s+(.+?)\s*\{\/\*\s*#([A-Za-z0-9-]+)\s*\*\/\}\s*$/;
const FENCE = /^\s*(```|~~~)/;
const CARD_HEADING = /^##\s+(\S+)\s*$/;
const CARD_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const TITLE_LINE = /^title:\s*(\S.*?)\s*$/;
const SECTION_LINE = /^section:\s*(\S+)\s*$/;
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

const PROBLEMS_GROUP = "Open-ended questions";

/** A question and its answer are written as items of a numbered list
 *  ("1. ..." or "**1.** ..."); a card shows them alone. */
const unnumber = (text: string) => text.replace(/^\s*(?:\d+\.|\*\*\d+\.\*\*)\s+/, "");

/** A question's opening words, without Markdown, for the outline. */
function opening(text: string): string {
  const words = plainText(text.split(/\n\s*\n/)[0]).replace(/\\(.)/g, "$1").split(/\s+/);
  return words.length > 10 ? `${words.slice(0, 9).join(" ").replace(/[,;:.]$/, "")}...` : words.join(" ");
}

/** A chapter's open-ended practice questions that have an answer. */
function problemCards(lines: string[]): { id: string; title: string; text: CardText }[] {
  const problems = findQuestions(lines).filter((q) => q.kind === "problem");
  const answers = practiceAnswers(lines, problems);
  return problems.flatMap((question) => {
    const { text, answer } = questionText(question, lines, new Map(), answers);
    if (!question.id || typeof text !== "string" || typeof answer !== "string") return [];
    const front = unnumber(text);
    return [{ id: question.id, title: opening(front), text: { front, back: unnumber(answer) } }];
  });
}

/** Reads a deck file: its chapter's uid and its cards. Problems go in
 *  `errors`, each naming the file and the card. */
export function parseDeck(
  file: string,
  text: string,
  errors: string[],
): { chapter: string | null; cards: RecallCard[] } {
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

  const cards: RecallCard[] = [];
  let current: { id: string; title: string; section: string | null; lines: string[] } | null = null;
  let fence = false;
  const finish = () => {
    if (!current) return;
    const at = `${file}, card ${current.id}`;
    const { id, title, section } = current;
    if (!title) errors.push(`${at}: no "title:" line`);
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
      cards.push({ id, title, front, back, section });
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
      current = { id, title: "", section: null, lines: [] };
      continue;
    }
    if (!current) {
      if (line.trim()) errors.push(`${file}: text before the first card: "${line.trim().slice(0, 40)}"`);
      continue;
    }
    // Its "title:" and "section:" lines come before the front.
    const opening = current.lines.every((l) => !l.trim());
    const title = opening && !current.title ? TITLE_LINE.exec(line) : null;
    const section = opening && current.section === null ? SECTION_LINE.exec(line) : null;
    if (title) current.title = title[1];
    else if (section) current.section = section[1];
    else current.lines.push(line);
  }
  finish();
  return { chapter, cards };
}

const PLUGIN = "flashcards";
/** Where the generated data is, as routes and imports name it. */
const DATA = `@generated/${PLUGIN}/default`;

export default function flashcards(context: LoadContext): Plugin {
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
        const add = (cardId: string, title: string, group: string, text: CardText) => {
          let at = outline.groups.indexOf(group);
          if (at < 0) at = outline.groups.push(group) - 1;
          outline.cards.push([cardId, title, at]);
          cards[cardId] = text;
        };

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
          for (const { id: cardId, title, front, back, section } of deck.cards) {
            const heading = section ? heads[section] : undefined;
            if (section && !heading) {
              errors.push(`${shown}, card ${cardId}: no heading "${section}" in ${uid}`);
            }
            add(cardId, title, heading?.group ?? doc.title, {
              front,
              back,
              ...(section && heading ? { section: [section, heading.text] } : {}),
            });
          }
        }
        for (const { id: cardId, title, text } of problemCards(lines)) {
          add(cardId, title, PROBLEMS_GROUP, text);
        }
        if (outline.cards.length === 0) return null;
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
        for (const item of version.sidebars[`${exam}Sidebar`] ?? []) {
          if (item.type !== "category") continue;
          const chapters: FlashcardChapter[] = [];
          for (const id of docIds(item.items as SidebarItem[])) {
            const found = chapterOf(id);
            if (!found) continue;
            chapters.push(found.chapter);
            outlines[found.chapter.uid] = found.outline;
            files.push([`chapters/${found.chapter.uid}.json`, found.cards]);
          }
          if (chapters.length > 0) parts.push({ label: item.label as string, chapters });
        }
        catalog.push({ id: exam, parts });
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
      for (const [route, component] of [
        ["/flashcards", "PickerPage"],
        ["/flashcards/study", "StudyPage"],
      ]) {
        actions.addRoute({
          path: route,
          component: `@site/src/components/Flashcards/${component}.tsx`,
          exact: true,
          modules: { catalog: `${DATA}/catalog.json` },
        });
      }
    },
  };
}
