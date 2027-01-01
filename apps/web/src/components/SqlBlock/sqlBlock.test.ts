// Runs every runnable query of the chapters in SQLite, on the database that
// its fence names, and compares what comes back with the table that the
// chapter prints under it.

import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import sqlite3InitModule, { type Sqlite3Static } from "@sqlite.org/sqlite-wasm";
import { beforeAll, describe, expect, it } from "vitest";

import { sqlMeta } from "../../../plugins/remark-sql";
import { columnNames, DATABASES, databaseOf, seedOf, type Value } from "./databases";
import { MOST_ROWS, run, statementsOf, type Outcome } from "./engine";
import { linesOf } from "./language";

let sqlite3: Sqlite3Static;
beforeAll(async () => {
  sqlite3 = await sqlite3InitModule();
});
const on = (db: string, code: string): Outcome => run(sqlite3, seedOf(databaseOf(db)!), code);

type Printed = { columns: string[]; rows: string[][] };
type Fence = { at: string; db: string; error: boolean; code: string; printed?: Printed };

const cells = (line: string): string[] =>
  line.trim().replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim().replace(/\\\$|\*\*/g, ""));

/** The first table after a fence, before the next heading, fence, or question. */
function tableAfter(lines: string[]): Printed | undefined {
  const end = lines.findIndex((line) => /^(#{1,6} |```|<MultipleChoice)/.test(line));
  const near = end < 0 ? lines : lines.slice(0, end);
  const start = near.findIndex((line) => line.startsWith("|"));
  if (start < 0) return undefined;
  const rows = near.slice(start).findIndex((line) => !line.startsWith("|"));
  const table = near.slice(start, rows < 0 ? undefined : start + rows);
  return { columns: cells(table[0]), rows: table.slice(2).map(cells) };
}

const docs = path.resolve(import.meta.dirname, "../../../docs");
const fences: Fence[] = readdirSync(docs, { recursive: true })
  .map(String)
  .filter((file) => /\.mdx?$/.test(file))
  .flatMap((file) => {
    const lines = readFileSync(path.join(docs, file), "utf8").split("\n");
    return lines.flatMap((line, i) => {
      const meta = /^```sql (.+)$/.exec(line)?.[1];
      if (!meta) return [];
      const { db, error, problem } = sqlMeta(meta);
      if (problem) throw new Error(`${file}:${i + 1}: ${problem}`);
      const end = lines.indexOf("```", i);
      return [
        {
          at: `${file}:${i + 1}`,
          db: db!,
          error,
          code: lines.slice(i + 1, end).join("\n"),
          printed: tableAfter(lines.slice(end + 1)),
        },
      ];
    });
  });

const printed = (value: Value): string => (value === null ? "NULL" : String(value));
/** An amount as the chapter may print it: 1,234 for 1234, and 4.00 for 4. */
const plain = (cell: string): string => {
  const number = cell.replaceAll(",", "");
  return /^-?\d+(\.\d+)?$/.test(number) ? String(Number(number)) : cell;
};

describe("the chapters' runnable SQL", () => {
  it("is there", () => expect(fences.length).toBeGreaterThan(30));

  it.each(fences)("$at runs", ({ db, error, code, printed: table }) => {
    const outcome = on(db, code);
    if (error) {
      // The chapter quotes SQLite's message in a comment under the statement.
      expect(code).toContain(`-- Error: ${outcome.error}`);
      return;
    }
    expect(outcome.error).toBeUndefined();
    const { result } = outcome;
    if (!result || !table || table.columns.join() !== result.columns.join()) return;
    const got = result.rows.map((row) => row.map(printed).map(plain).join(" | "));
    const said = table.rows.map((row) => row.map(plain).join(" | "));
    // Without ORDER BY, a database may answer in any order.
    if (!/ORDER BY/i.test(code)) {
      got.sort();
      said.sort();
    }
    expect(got).toEqual(said);
  });

  const answers = (start: string): Value[][][] =>
    fences.filter(({ code }) => code.startsWith(start)).map(({ db, code }) => on(db, code).result?.rows ?? []);

  it("finds what the text says it finds", () => {
    expect(answers("SELECT p.PaymentID, p.VendorID, p.PaymentDate")).toEqual([[[9005, 303, "2026-11-09", 2400]]]);
    expect(answers("SELECT VendorID, VendorName")[0].map(([id]) => id)).toEqual([304, 305, 306]);
    expect(answers("-- Invoices whose customer does not exist")).toEqual([[[5007, 199, 4000]]]);
    expect(answers("-- Customers with no invoices")).toEqual([[["Sun Bear Sporting"]]]);
    expect(answers("SELECT i.InvoiceID, i.Amount, SUM(")).toEqual([[]]);
    expect(answers("SELECT PONumber, COUNT(*)")).toEqual([[[7003, 2]]]);
    expect(answers("SELECT po.PONumber, po.VendorID")).toEqual([[[7004, 260]]]);
    expect(answers("SELECT BuyerID, COUNT(DISTINCT")).toEqual([[[31, 2]]]);
    expect(answers("SELECT EntryID, Description")[0].map(([id]) => id)).toEqual([702, 703, 705]);
    expect(answers("SELECT JournalID, PostDate")).toEqual([[[803, "2026-12-09", "4100", 1500]]]);
  });
});

describe("the databases", () => {
  it.each(Object.keys(DATABASES))("%s is what the block shows", (name) => {
    const { tables, error } = on(name, "");
    expect(error).toBeUndefined();
    expect(tables.map(({ name, columns, rows }) => ({ name, columns, rows }))).toEqual(
      databaseOf(name)!.tables.map((table) => ({ name: table.name, columns: columnNames(table), rows: table.rows })),
    );
  });
});

describe("a run", () => {
  it("splits statements where SQLite does", () => {
    const code = "SELECT ';'; -- a; b\nSELECT 2;\n-- the end;\n";
    expect(statementsOf(sqlite3, code)).toHaveLength(2);
    expect(on("empty", code).result?.rows).toEqual([[2]]);
    expect(on("empty", "-- nothing\n").statements).toBe(0);
  });

  it("starts from the same tables each time", () => {
    const first = on("bear-sales", "DELETE FROM Invoices;");
    expect(first.changed).toEqual([8]);
    expect(first.tables.find(({ name }) => name === "Invoices")?.total).toBe(0);
    expect(on("bear-sales", "SELECT COUNT(*) FROM Invoices").result?.rows).toEqual([[8]]);
  });

  it("counts the rows that each statement changed, and keeps SQLite's own words for an error", () => {
    const outcome = on(
      "bear-sales",
      "UPDATE Customers SET State = 'IL' WHERE State = 'NY'; UPDATE Customers SET CreditLimit = 1; SELEC 1;",
    );
    expect(outcome).toMatchObject({ statements: 2, changed: [1, 5], error: 'near "SELEC": syntax error' });
  });

  it("stops keeping rows, but goes on counting them", () => {
    const { result } = on("empty", "WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 2000) SELECT i FROM n");
    expect(result).toMatchObject({ total: 2000 });
    expect(result?.rows).toHaveLength(MOST_ROWS);
  });
});

describe("the code in the page", () => {
  it("is the same text, in color", () => {
    const code = "SELECT a\nFROM t\n\nWHERE b < 'x & y'";
    const text = linesOf(code)
      .join("\n")
      .replace(/<[^>]+>/g, "")
      .replaceAll("&lt;", "<")
      .replaceAll("&gt;", ">")
      .replaceAll("&amp;", "&");
    expect(text).toBe(code);
    expect(linesOf("SELECT SUM(Amount)")).toEqual([
      '<span class="sql-word">SELECT</span> <span class="sql-function">SUM</span>(Amount)',
    ]);
  });

  it("reads what a fence says", () => {
    expect(sqlMeta("").problem).toBeUndefined();
    expect(sqlMeta("db=bear-sales error")).toMatchObject({ db: "bear-sales", error: true, problem: undefined });
    expect(sqlMeta("db=bear").problem).toContain("no database");
    expect(sqlMeta("title=x").problem).toContain("means nothing");
  });
});
