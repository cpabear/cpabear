import sqlite3InitModule from "@sqlite.org/sqlite-wasm";
import { expect, it } from "vitest";

import { databaseOf, seedOf } from "../SqlBlock/databases";
import { run } from "../SqlBlock/engine";
import { QUERY } from "./query";

it("the home page's query runs, and again with another state", async () => {
  const sqlite3 = await sqlite3InitModule();
  const rowsOf = (code: string) => run(sqlite3, seedOf(databaseOf(QUERY.db)!), code).result?.rows;
  expect(rowsOf(QUERY.code)).toEqual([["Polar Inc.", "IL"], ["Kodiak Partners", "IL"]]);
  expect(rowsOf(QUERY.code.replace("IL", "NY"))).toEqual([["Grizzly Inc.", "NY"]]);
});
