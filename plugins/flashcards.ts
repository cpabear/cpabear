import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import type { LoadContext, Plugin } from "@docusaurus/types";
import { plainText } from "./book-refs";
import { findQuestions, sectionOf } from "./question-ids";

// Flashcards (a prototype): /flashcards lists the chapters' decks, and
// /flashcards/<chapter's path> studies one. Every card has a front and a back.
// A chapter's deck holds:
//
// - the key ideas written for it in flashcards/, at the chapter's own path
//   (flashcards/far/assets/inventory.md for docs/far/assets/inventory.md).
// - its open-ended practice questions, with their answers on the back. Their
//   text is not copied here: the deck lists their IDs, and the page reads
//   them from the files the build already writes for Ask AI
//   (ask-ai-context/questions/).
//
// Multiple-choice questions are not flashcards: they stay in the chapters and
// the practice sets. A chapter with neither kind of card has no deck.
//
// A deck file has the chapter's uid in its front matter, then one card per
// "## <card-id>" heading: a "title:" line that names the card in the deck's
// outline, an optional "section: <heading-id>" line naming the part of the
// chapter it tests, the front, a line of "???", and the back, both in the
// book's Markdown. A card's ID names it for good: it is the card's address
// (/flashcards/far/assets/inventory?card=lifo-liquidation), so a link to it
// keeps working when its wording changes. The build fails on a deck whose
// chapter, card IDs, titles, sections, or sides are wrong.

export const FLASHCARDS_DIR = "flashcards";

export type RecallCard = {
  /** Unique within its deck: lowercase words joined by hyphens. */
  id: string;
  /** Names the card in the outline, without giving away its answer. */
  title: string;
  front: string;
  back: string;
  /** The heading ID of the part of the chapter it tests. */
  section: string | null;
};

export type DeckSummary = {
  /** The chapter's uid, which names the deck. */
  uid: string;
  title: string;
  exam: string;
  part: string;
  /** The deck's page. */
  url: string;
  /** The chapter's page. */
  chapterUrl: string;
  /** Key ideas written for the deck. */
  recall: number;
  /** Open-ended practice questions with their answers. */
  problems: number;
};

export type Deck = DeckSummary & {
  /** The open-ended questions' IDs, in the book's order. */
  problemIds: string[];
  cards: RecallCard[];
  /** The headings its cards test, by ID. */
  sections: Record<string, SectionHeading>;
};

export type SectionHeading = {
  /** Its text, for the card's link to the book. */
  text: string;
  /** The text of the chapter's main (##) heading it is under, or its own,
   *  which groups the cards in the outline. */
  group: string;
};

export type FlashcardSection = { id: string; parts: { label: string; decks: DeckSummary[] }[] };

/** Props of /flashcards. */
export type FlashcardsIndexProps = { sections: FlashcardSection[] };
/** Props of /flashcards/<chapter>. */
export type DeckPageProps = { deck: Deck };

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

function problemIdsOf(lines: string[]): string[] {
  return findQuestions(lines)
    .filter((q) => q.kind === "problem" && q.id)
    .map((q) => q.id as string);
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

export default function flashcards(context: LoadContext): Plugin {
  return {
    name: "flashcards",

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

      const decks: Deck[] = [];
      const used = new Set<string>();
      const deckOf = (id: string, exam: string, part: string): Deck | null => {
        const doc = docs.get(id);
        if (!doc || id.endsWith("/index")) return null;
        const file = fileOf(doc);
        const relative = path.relative(path.join(context.siteDir, "docs"), file);
        if (!sectionOf(relative)) return null;
        const uid = doc.frontMatter.uid;
        if (typeof uid !== "string") return null;
        const lines = readFileSync(file, "utf8").split("\n");
        const problemIds = problemIdsOf(lines);

        const deckFile = path.join(
          context.siteDir,
          FLASHCARDS_DIR,
          relative.replace(/\.mdx?$/, ".md"),
        );
        const chapter = headings(lines);
        let cards: RecallCard[] = [];
        if (existsSync(deckFile)) {
          used.add(deckFile);
          const shown = path.relative(context.siteDir, deckFile);
          const parsed = parseDeck(shown, readFileSync(deckFile, "utf8"), errors);
          if (parsed.chapter && parsed.chapter !== uid) {
            errors.push(`${shown}: its chapter is "${parsed.chapter}", but the chapter at this path is "${uid}"`);
          }
          for (const card of parsed.cards) {
            if (card.section && !chapter[card.section]) {
              errors.push(`${shown}, card ${card.id}: no heading "${card.section}" in ${uid}`);
            }
          }
          cards = parsed.cards;
        }
        if (cards.length === 0 && problemIds.length === 0) return null;
        // Only the headings its cards test go to the page.
        const sections: Deck["sections"] = {};
        for (const { section } of cards) {
          if (section && chapter[section]) sections[section] = chapter[section];
        }
        return {
          uid,
          title: doc.title,
          exam,
          part,
          url: `/flashcards${doc.permalink}`,
          chapterUrl: doc.permalink,
          recall: cards.length,
          problems: problemIds.length,
          problemIds,
          cards,
          sections,
        };
      };

      const sections: FlashcardSection[] = SECTIONS.map((exam) => {
        const sidebar = version.sidebars[`${exam}Sidebar`] ?? [];
        const parts: FlashcardSection["parts"] = [];
        for (const item of sidebar) {
          if (item.type !== "category") continue;
          const label = item.label as string;
          const found = docIds(item.items as SidebarItem[])
            .map((id) => deckOf(id, exam, label))
            .filter((deck): deck is Deck => deck !== null);
          decks.push(...found);
          if (found.length > 0) {
            parts.push({
              label,
              decks: found.map(({ problemIds: _p, cards: _c, sections: _h, ...summary }) => summary),
            });
          }
        }
        return { id: exam, parts };
      });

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

      actions.addRoute({
        path: "/flashcards",
        component: "@site/src/components/Flashcards/FlashcardsIndex.tsx",
        exact: true,
        props: { sections } satisfies FlashcardsIndexProps,
      });
      for (const deck of decks) {
        actions.addRoute({
          path: deck.url,
          component: "@site/src/components/Flashcards/DeckPage.tsx",
          exact: true,
          props: { deck } satisfies DeckPageProps,
        });
      }
    },
  };
}
