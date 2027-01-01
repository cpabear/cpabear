// How SQL is colored, in the same classes for the code that the build writes
// into the page (plugins/remark-sql.ts) and for the editor that takes its
// place, so nothing changes when it does.

import { SQLDialect, SQLite } from "@codemirror/lang-sql";
import { highlightCode, tagHighlighter, tags } from "@lezer/highlight";

/** SQLite's punctuation and types, with the words and the functions that a
 *  learner meets. CodeMirror's own list has every word that means something
 *  somewhere, and would color a column named State. */
export const dialect = SQLDialect.define({
  ...SQLite.spec,
  keywords:
    "add all alter and as asc autoincrement before begin between by cascade case check collate column commit constraint create cross default delete desc distinct drop each else end escape except exists foreign from full glob group having if in index inner insert intersect into is join key left like limit natural not null nulls offset on or order outer over partition pragma primary recursive references rename replace restrict returning right rollback select set table temp then transaction trigger union unique update using values view when where window with without",
  builtin:
    "abs avg coalesce concat count iif ifnull instr julianday length lower ltrim max min nullif round rtrim strftime substr substring sum trim upper",
});

/** The same dialect with a few more keywords and functions. */
export const withMore = (keywords: string, functions: string): SQLDialect =>
  SQLDialect.define({
    ...dialect.spec,
    keywords: `${dialect.spec.keywords} ${keywords}`,
    builtin: `${dialect.spec.builtin} ${functions}`,
  });

export const highlighter = tagHighlighter([
  { tag: [tags.keyword, tags.bool, tags.null], class: "sql-word" },
  { tag: tags.standard(tags.name), class: "sql-function" },
  { tag: tags.typeName, class: "sql-type" },
  { tag: tags.string, class: "sql-text" },
  { tag: tags.number, class: "sql-number" },
  { tag: tags.comment, class: "sql-comment" },
]);

const escaped = (text: string): string =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

/** The lines of a query as HTML. */
export function linesOf(code: string): string[] {
  const lines = [""];
  highlightCode(
    code,
    dialect.language.parser.parse(code),
    highlighter,
    (text, classes) => {
      lines[lines.length - 1] += classes ? `<span class="${classes}">${escaped(text)}</span>` : escaped(text);
    },
    () => void lines.push(""),
  );
  return lines;
}
