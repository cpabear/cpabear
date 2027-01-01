import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkParse from "remark-parse";
import { unified } from "unified";
import { readBreakdown } from "@cpabear/core/breakdown";
import { parseJournalEntry } from "@cpabear/core/journal";
import { parseMath } from "@cpabear/core/math";
import type { Align, Block, Inline, RichText } from "@cpabear/core/rich-text";

// Turns the Markdown of a flashcard or a practice question into the data the
// apps draw (packages/core/src/rich-text.ts). It reads what those use, and
// throws on anything else, a formula or a fence with a mistake in it included,
// so that nothing goes missing on a phone without the build saying so.

type Node = {
  type: string;
  value?: string;
  lang?: string | null;
  ordered?: boolean | null;
  start?: number | null;
  align?: (Align | null)[] | null;
  children?: Node[];
};

const processor = unified().use(remarkParse).use(remarkGfm).use(remarkMath);

const fail = (node: Node): never => {
  throw new Error(`the apps have no way to show "${node.type}" yet (apps/web/scripts/rich-text.ts)`);
};

/** Joins plain runs next to each other, and puts a line that was wrapped in
 *  the source back in one piece. */
function join(runs: Inline[]): Inline[] {
  const joined: Inline[] = [];
  for (const run of runs) {
    const last = joined.at(-1);
    if (typeof run === "string" && typeof last === "string") joined[joined.length - 1] = last + run;
    else joined.push(run);
  }
  return joined.map((run) => (typeof run === "string" ? run.replace(/[ \t]*\n[ \t]*/g, " ") : run));
}

function inline(nodes: Node[] = []): Inline[] {
  return join(
    nodes.flatMap((node): Inline[] => {
      switch (node.type) {
        case "text":
          return [node.value ?? ""];
        case "strong":
          return [{ b: inline(node.children) }];
        case "emphasis":
          return [{ i: inline(node.children) }];
        case "inlineCode":
          return [{ code: node.value ?? "" }];
        case "inlineMath":
          parseMath(node.value ?? "");
          return [{ math: node.value ?? "" }];
        // The words alone: a question's links lead to the book, which the app
        // links to from the question itself.
        case "link":
          return inline(node.children);
        default:
          return fail(node);
      }
    }),
  );
}

function block(node: Node): Block {
  switch (node.type) {
    case "paragraph":
      return { kind: "p", text: inline(node.children) };
    case "list":
      return {
        kind: "list",
        start: node.ordered ? (node.start ?? 1) : null,
        items: (node.children ?? []).map((item) => (item.children ?? []).map(block)),
      };
    case "table":
      return {
        kind: "table",
        align: (node.align ?? []).map((align) => align ?? "left"),
        rows: (node.children ?? []).map((row) =>
          (row.children ?? []).map((cell) => inline(cell.children)),
        ),
      };
    case "math":
      parseMath(node.value ?? "");
      return { kind: "math", tex: node.value ?? "" };
    case "code": {
      const code = node.value ?? "";
      if (node.lang === "journal") {
        if (parseJournalEntry(code).entries.length === 0) throw new Error("an empty journal entry");
        return { kind: "journal", code };
      }
      if (node.lang === "breakdown") {
        readBreakdown(code);
        return { kind: "breakdown", code };
      }
      // No card or question has a financial statement yet.
      if (node.lang === "statement") return fail({ type: "statement" });
      return { kind: "code", code };
    }
    default:
      return fail(node);
  }
}

/** Most of the texts are one plain sentence, which needs no parser. */
const PLAIN = /^(?!\s|\d+[.)]\s|[-+]\s)[^\\*_`~|<>&[\]$#\n:@]*$/;

export function toRichText(markdown: string): RichText {
  const text = markdown.trim();
  // A dollar sign is escaped in the book, and the only escape in most texts.
  const plain = text.replace(/\\\$/g, "");
  if (PLAIN.test(plain)) return [{ kind: "p", text: [text.replace(/\\\$/g, "$")] }];
  return (processor.parse(text) as Node).children!.map(block);
}
