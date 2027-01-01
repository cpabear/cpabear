import sqlite3InitModule, { type Sqlite3Static } from "@sqlite.org/sqlite-wasm";
import { beforeAll, describe, expect, it } from "vitest";

import { databaseOf, seedOf, type Value } from "../SqlBlock/databases";
import { run } from "../SqlBlock/engine";
import { QUERIES } from "./queries";

let sqlite3: Sqlite3Static;
beforeAll(async () => {
  sqlite3 = await sqlite3InitModule();
});

const rowsOf = (code: string, db = "bear-sales"): Value[][] => {
  const { error, result } = run(sqlite3, seedOf(databaseOf(db)!), code);
  expect(error).toBeUndefined();
  return result!.rows;
};
const [inIllinois, whoOwes, noCustomer, paidTwice] = QUERIES.map(({ code }) => code);
const paymentsDb = QUERIES[3].db;
const lines = (code: string, drop: RegExp) => code.split("\n").filter((line) => !drop.test(line)).join("\n");

describe("the home page's queries", () => {
  it("find the customers in a state", () => {
    expect(rowsOf(inIllinois)).toEqual([["Polar Inc.", "IL"], ["Kodiak Partners", "IL"]]);
    expect(rowsOf(inIllinois.replace("IL", "NY"))).toEqual([["Grizzly Inc.", "NY"]]);
  });

  it("rank the customers by what they owe", () => {
    const names = (rows: Value[][]) => rows.map(([name]) => name);
    expect(rowsOf(whoOwes)[0]).toEqual(["Grizzly Inc.", 75000]);
    expect(names(rowsOf(whoOwes)).slice(2)).toEqual(["Kodiak Partners", "Panda Industries"]);
    expect(names(rowsOf(lines(whoOwes, /^WHERE/))).slice(2)).toEqual(["Panda Industries", "Kodiak Partners"]);
  });

  it("find the invoice without a customer", () => {
    expect(rowsOf(noCustomer)).toEqual([[5007, 199, 4000]]);
    expect(rowsOf(lines(noCustomer, /^WHERE/))).toHaveLength(8);
  });

  it("find the invoices paid twice", () => {
    expect(rowsOf(paidTwice, paymentsDb)).toEqual([[302, "552", 2]]);
    const grouped = paidTwice.replace("GROUP BY VendorID, InvoiceNumber", "GROUP BY VendorID, UPPER(TRIM(InvoiceNumber))");
    expect(rowsOf(grouped, paymentsDb)).toHaveLength(2);
  });
});
