// Runs a reader's SQL in SQLite and says what came of it. Each run has a new
// database in memory, made from the block's own tables, so nothing from the
// run before is in the way: a CREATE TABLE works twice, and an UPDATE starts
// from the rows that the chapter shows. engine.worker.ts runs this in the
// browser, and sqlBlock.test.ts in Node.

import type { Sqlite3Static, SqlValue } from "@sqlite.org/sqlite-wasm";

import type { Value } from "./databases";

/** The most rows of a result or a table that the block shows. */
export const MOST_ROWS = 500;
/** Where counting a result's rows stops. */
const MOST_COUNTED = 100_000;

export type Grid = { columns: string[]; rows: Value[][]; total: number };
export type NamedGrid = Grid & { name: string };

export type Outcome = {
  /** The last statement's rows, for a run that ends in a query. */
  result?: Grid;
  /** How many statements ran, and the rows that each one changed. */
  statements: number;
  changed: number[];
  /** SQLite's own message, when a statement failed. */
  error?: string;
  /** The tables and views as the run left them. */
  tables: NamedGrid[];
  ms: number;
};

const valueOf = (value: SqlValue): Value =>
  value === null || typeof value === "number" || typeof value === "string"
    ? value
    : typeof value === "bigint"
      ? String(value)
      : `x'${[...new Uint8Array(value as Uint8Array)].map((byte) => byte.toString(16).padStart(2, "0")).join("")}'`;

const NOTHING = /^(?:\s|;|--[^\n]*(?:\n|$)|\/\*[\s\S]*?(?:\*\/|$))*$/;
const CHANGES = /^(?:\s|--[^\n]*\n|\/\*[\s\S]*?\*\/)*(?:insert|update|delete|replace|with)\b/i;

/** Splits a text into its statements. SQLite says where each one ends, since a
 *  semicolon may also be in a text, a comment, or a trigger. */
export function statementsOf(sqlite3: Sqlite3Static, code: string): string[] {
  const found: string[] = [];
  let start = 0;
  for (let at = code.indexOf(";"); at >= 0; at = code.indexOf(";", at + 1)) {
    const text = code.slice(start, at + 1);
    if (!sqlite3.capi.sqlite3_complete(text)) continue;
    found.push(text);
    start = at + 1;
  }
  found.push(code.slice(start));
  return found.filter((text) => !NOTHING.test(text));
}

/** SQLite's message without the code that its JavaScript puts before it. */
const messageOf = (error: unknown): string =>
  (error instanceof Error ? error.message : String(error)).replace(/^SQLITE_\w+: sqlite3 result code \d+: /, "");

type Connection = InstanceType<Sqlite3Static["oo1"]["DB"]>;

function read(db: Connection, sql: string): Grid | undefined {
  const statement = db.prepare(sql);
  try {
    const columns = statement.columnCount ? statement.getColumnNames() : [];
    const rows: Value[][] = [];
    let total = 0;
    while (statement.step()) {
      total += 1;
      if (total <= MOST_ROWS) rows.push(statement.get([]).map(valueOf));
      if (total >= MOST_COUNTED) break;
    }
    return columns.length ? { columns, rows, total } : undefined;
  } finally {
    statement.finalize();
  }
}

export function run(sqlite3: Sqlite3Static, seed: string, code: string): Outcome {
  const db = new sqlite3.oo1.DB(":memory:");
  try {
    db.exec(seed);
    const outcome: Outcome = { statements: 0, changed: [], tables: [], ms: 0 };
    const startedAt = performance.now();
    try {
      for (const statement of statementsOf(sqlite3, code)) {
        const before = db.changes(true);
        outcome.result = read(db, statement);
        outcome.statements += 1;
        if (CHANGES.test(statement) && !outcome.result) outcome.changed.push(db.changes(true) - before);
      }
    } catch (error) {
      outcome.error = messageOf(error);
      delete outcome.result;
    }
    outcome.ms = performance.now() - startedAt;
    const names = db.selectValues(
      "SELECT name FROM sqlite_schema WHERE type IN ('table', 'view') AND name NOT LIKE 'sqlite_%' ORDER BY rowid",
    );
    for (const name of names.map(String)) {
      try {
        const grid = read(db, `SELECT * FROM "${name.replaceAll('"', '""')}"`);
        if (grid) outcome.tables.push({ name, ...grid });
      } catch {
        // A view may read a table that is gone.
      }
    }
    return outcome;
  } finally {
    db.close();
  }
}
