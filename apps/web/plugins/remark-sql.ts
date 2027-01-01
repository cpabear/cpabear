// Makes the SQL of a chapter run. A fence that names a database,
// ```sql db=bear-sales, becomes a <SqlBlock> (src/components/SqlBlock), with
// the database's tables over the code and a button that runs it in SQLite. A
// fence that names none stays as it is: code to read.
//
// A fence whose point is the error that SQLite answers with says so, with the
// word "error" after the database. The reader sees the same block. It is for
// sqlBlock.test.ts, which runs every one of these fences.

import { DATABASES, databaseOf } from "../src/components/SqlBlock/databases";
import { linesOf } from "../src/components/SqlBlock/language";

type Node = {
  type: string;
  lang?: string | null;
  meta?: string | null;
  value?: string;
  name?: string;
  children?: Node[];
  position?: { start: { line: number } };
  attributes?: { type: string; name: string; value: string }[];
  data?: Record<string, unknown>;
};
type VFile = { path?: string };

/** Reads what follows "sql" on a fence's first line. */
export function sqlMeta(meta: string): { db?: string; error: boolean; problem?: string } {
  const words = meta.trim().split(/\s+/).filter(Boolean);
  const db = words.find((word) => word.startsWith("db="))?.slice(3);
  const unknown = words.find((word) => !word.startsWith("db=") && word !== "error");
  const problem = unknown
    ? `"${unknown}" means nothing here: a fence takes db=<name> and "error"`
    : db === undefined
      ? words.length
        ? 'name its database before "error"'
        : undefined
      : databaseOf(db)
        ? undefined
        : `there is no database "${db}". There are ${Object.keys(DATABASES).join(", ")}`;
  return { db, error: words.includes("error"), problem };
}

/** The chapter's import of the component, so that only the chapters with SQL
 *  to run load it. */
const IMPORT: Node = {
  type: "mdxjsEsm",
  value: "",
  data: {
    estree: {
      type: "Program",
      sourceType: "module",
      body: [
        {
          type: "ImportDeclaration",
          specifiers: [{ type: "ImportDefaultSpecifier", local: { type: "Identifier", name: "SqlBlock" } }],
          source: { type: "Literal", value: "@site/src/components/SqlBlock", raw: '"@site/src/components/SqlBlock"' },
          attributes: [],
        },
      ],
    },
  },
};

export default function remarkSql() {
  return (tree: Node, file: VFile): void => {
    let found = false;
    const visit = (node: Node, inQuestion: boolean): void => {
      node.children?.forEach((child, i) => {
        if (child.type !== "code" || child.lang !== "sql") {
          visit(child, inQuestion || child.name === "MultipleChoice" || child.name === "PracticeQuestion");
          return;
        }
        const { db, problem } = sqlMeta(child.meta ?? "");
        const wrong = problem ?? (db && inQuestion ? "a query in a question cannot run, since that could give its answer away" : "");
        if (wrong) {
          throw new Error(`${file.path ?? "chapter"}:${child.position?.start.line ?? ""}: the SQL: ${wrong}`);
        }
        if (!db) return;
        found = true;
        const code = child.value ?? "";
        node.children![i] = {
          type: "mdxJsxFlowElement",
          name: "SqlBlock",
          attributes: Object.entries({ db, code, html: linesOf(code).join("\n") }).map(([name, value]) => ({
            type: "mdxJsxAttribute",
            name,
            value,
          })),
          children: [],
          data: { _mdxExplicitJsx: true },
        };
      });
    };
    visit(tree, false);
    if (found) tree.children!.unshift(IMPORT);
  };
}
