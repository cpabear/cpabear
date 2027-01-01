import { highlightCode } from "@lezer/highlight";
import { highlighter, withMore } from "../src/components/SqlBlock/language";

// Rehype plugin that colors the SQL in the text of the SQL chapters and their
// practice sets, such as `WHERE Status = 'Open'`, as the runnable blocks have it
// (src/components/SqlBlock/language.ts). Only what means something to SQL gets a
// color: a table's or a column's name keeps the color of the text. The classes
// are in custom.css.

type Node = {
  type: string;
  tagName?: string;
  name?: string;
  attributes?: never[];
  data?: Record<string, unknown>;
  value?: string;
  properties?: Record<string, unknown>;
  children?: Node[];
};

const SQL_CHAPTERS = /[\\/]isc[\\/]data-management[\\/]/;

/** SQLite has no use for these words, but the chapters have them, mostly where
 *  they say how another database does something. */
const language = withMore(
  "action fetch first grant next no only revoke rows top truncate",
  "char_length isnull len nvl",
);

const textOf = (node: Node): string => node.value ?? (node.children ?? []).map(textOf).join("");

/** The code's pieces, each in a span with its class if it has one. */
function colored(code: string): Node[] {
  const pieces: Node[] = [];
  highlightCode(
    code,
    language.language.parser.parse(code),
    highlighter,
    (value, classes) => {
      const text: Node = { type: "text", value };
      pieces.push(
        classes
          ? { type: "element", tagName: "span", properties: { className: [classes] }, children: [text] }
          : text,
      );
    },
    () => void pieces.push({ type: "text", value: "\n" }),
  );
  return pieces;
}

function walk(node: Node): void {
  for (const child of node.children ?? []) {
    if (child.tagName === "pre") continue;
    if (child.tagName !== "code") {
      walk(child);
      continue;
    }
    const code = textOf(child);
    // With a space at one end, it is not SQL but a value in a table, such as
    // "h-1001 ", shown for its space.
    if (code.trim() !== code) continue;
    const pieces = colored(code);
    if (pieces.every((piece) => piece.type === "text")) continue;
    // As an element written in the page itself. The theme's own component, which
    // Markdown's code goes through, makes a block of any code that is not plain
    // text.
    delete child.tagName;
    delete child.properties;
    Object.assign(child, {
      type: "mdxJsxTextElement",
      name: "code",
      attributes: [],
      data: { _mdxExplicitJsx: true }, // MDX's own mark for such an element
      children: pieces,
    });
  }
}

export default function rehypeInlineSql() {
  return (tree: Node, file: { path?: string }): void => {
    if (SQL_CHAPTERS.test(file.path ?? "")) walk(tree);
  };
}
