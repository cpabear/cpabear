import { describe, expect, it } from "vitest";

import { picksList, readPicks, type Catalog, type Chapter } from "./picks";

const chapters = (...uids: string[]) => uids.map((uid): Chapter => ({ uid, title: uid.toUpperCase() }));
const catalog: Catalog<Chapter> = [
  {
    id: "far",
    parts: [
      { label: "Assets", chapters: chapters("cash", "inventory") },
      { label: "Liabilities", chapters: chapters("bonds") },
      { label: "Equity", chapters: chapters("stock", "dividends") },
    ],
  },
  { id: "aud", parts: [{ label: "Reports", chapters: chapters("opinions", "letters") }] },
];
const listOf = (list: string) => picksList(catalog, readPicks(catalog, list));

describe("the list of what is picked", () => {
  it("names a whole section, a whole part, and single chapters", () => {
    expect(listOf("far")).toEqual(["All of FAR"]);
    expect(listOf("cash,inventory,stock")).toEqual(["Assets (all 2 chapters)", "STOCK"]);
  });

  it("names the one chapter of a part, rather than the part", () => {
    expect(listOf("bonds")).toEqual(["BONDS"]);
  });

  it("says which section a line is from when there is more than one", () => {
    expect(listOf("aud,cash")).toEqual(["FAR: CASH", "All of AUD"]);
    expect(listOf("")).toEqual([]);
  });
});
