import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import type { LoadContext, Plugin } from "@docusaurus/types";
import { findQuestions, sectionOf } from "./question-ids";

// Flashcards (a prototype): /flashcards lists a deck for every chapter, and
// /flashcards/<chapter's path> studies one. A chapter's deck holds:
//
// - its multiple-choice questions, in the chapter and in its practice set,
//   as question cards: pick a choice, then see why. Their text is not copied
//   here: the deck lists their IDs, and the page reads them from the files
//   the build already writes for Ask AI (ask-ai-context/questions/).
// - its open-ended practice questions, the same way, as recall cards with
//   their answers on the back.
// - the recall cards written for it in flashcards/, at the chapter's own
//   path (flashcards/far/assets/inventory.md for docs/far/assets/inventory.md).
//
// A deck file has the chapter's uid in its front matter, then one card per
// "## <card-id>" heading: an optional "section: <heading-id>" line naming the
// part of the chapter it tests, the front, a line of "???", and the back, both
// in the book's Markdown. A card's ID names it for good, so the reader's
// progress follows it when its wording changes. The build fails on a deck
// whose chapter, card IDs, sections, or sides are wrong.

export const FLASHCARDS_DIR = "flashcards";

export type RecallCard = {
  /** Unique within its deck: lowercase words joined by hyphens. */
  id: string;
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
  /** Multiple-choice questions, in the chapter and in its practice set. */
  questions: number;
  /** Open-ended practice questions with their answers. */
  problems: number;
  /** Recall cards written for the deck. */
  recall: number;
};

export type Deck = DeckSummary & {
  /** The question and problem IDs, in the book's order. */
  questionIds: string[];
  /** Which of them are in the chapter's practice set, not the chapter. */
  setIds: string[];
  cards: RecallCard[];
  /** The chapter's headings, by ID, for the "Read in the book" links. */
  sections: Record<string, string>;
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
const SECTION_LINE = /^section:\s*(\S+)\s*$/;
const DIVIDER = /^\?\?\?\s*$/;

function docIds(items: SidebarItem[]): string[] {
  return items.flatMap((item) => {
    if (item.type === "doc" || item.type === "ref") return [item.id as string];
    if (item.type === "category") return docIds(item.items as SidebarItem[]);
    return [];
  });
}

/** Each heading's ID and its text, without Markdown emphasis. */
function headings(lines: string[]): Record<string, string> {
  const found: Record<string, string> = {};
  let fence = false;
  for (const line of lines) {
    if (FENCE.test(line)) fence = !fence;
    if (fence) continue;
    const match = HEADING.exec(line);
    if (match) found[match[3]] = match[2].replace(/[*_`]/g, "");
  }
  return found;
}

function questionIds(lines: string[]): string[] {
  return findQuestions(lines)
    .filter((q) => (q.kind === "multiple-choice" || q.kind === "problem") && q.id)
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
  let current: { id: string; section: string | null; lines: string[] } | null = null;
  let fence = false;
  const finish = () => {
    if (!current) return;
    const at = `${file}, card ${current.id}`;
    const divider = current.lines.findIndex((line) => DIVIDER.test(line));
    if (divider < 0) {
      errors.push(`${at}: no "???" line between its front and back`);
    } else {
      const front = current.lines.slice(0, divider).join("\n").trim();
      const back = current.lines.slice(divider + 1).join("\n").trim();
      if (!front) errors.push(`${at}: the front is empty`);
      if (!back) errors.push(`${at}: the back is empty`);
      cards.push({ id: current.id, front, back, section: current.section });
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
      current = { id, section: null, lines: [] };
      continue;
    }
    if (!current) {
      if (line.trim()) errors.push(`${file}: text before the first card: "${line.trim().slice(0, 40)}"`);
      continue;
    }
    const section = current.lines.every((l) => !l.trim()) ? SECTION_LINE.exec(line) : null;
    if (section && current.section === null) current.section = section[1];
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

      // Each chapter's practice set, by the chapter's uid.
      const sets = new Map<string, string[]>();
      const practice = (plugins?.practice as DocsContent | undefined)?.loadedVersions[0];
      for (const doc of practice?.docs ?? []) {
        const chapter = doc.frontMatter.chapter;
        if (typeof chapter !== "string") continue;
        sets.set(chapter, questionIds(readFileSync(fileOf(doc), "utf8").split("\n")));
      }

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
        const own = questionIds(lines);
        const setIds = sets.get(uid) ?? [];
        const ids = [...own, ...setIds];

        const deckFile = path.join(
          context.siteDir,
          FLASHCARDS_DIR,
          relative.replace(/\.mdx?$/, ".md"),
        );
        const sections = headings(lines);
        let cards: RecallCard[] = [];
        if (existsSync(deckFile)) {
          used.add(deckFile);
          const shown = path.relative(context.siteDir, deckFile);
          const parsed = parseDeck(shown, readFileSync(deckFile, "utf8"), errors);
          if (parsed.chapter && parsed.chapter !== uid) {
            errors.push(`${shown}: its chapter is "${parsed.chapter}", but the chapter at this path is "${uid}"`);
          }
          for (const card of parsed.cards) {
            if (card.section && !sections[card.section]) {
              errors.push(`${shown}, card ${card.id}: no heading "${card.section}" in ${uid}`);
            }
          }
          cards = parsed.cards;
        }
        return {
          uid,
          title: doc.title,
          exam,
          part,
          url: `/flashcards${doc.permalink}`,
          chapterUrl: doc.permalink,
          questions: ids.filter((q) => q.startsWith("MCQ-")).length,
          problems: ids.filter((q) => q.startsWith("PRB-")).length,
          recall: cards.length,
          questionIds: ids,
          setIds,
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
              decks: found.map(
                ({ questionIds: _q, setIds: _s, cards: _c, sections: _h, ...summary }) => summary,
              ),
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
