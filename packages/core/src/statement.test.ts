import { describe, expect, it } from "vitest";

import { parseStatement } from "./statement";

const STATEMENT = `Bear Co.
Balance Sheets

| Year 2 | Year 1
# Assets
Current assets:
  Cash | $636,000 | $380,000
  Inventories | 850,000
---
    Total current assets | 1,486,000 | 1,140,000
| | ===`;

describe("a statement fence", () => {
  it("reads the heading, the columns, and the rows", () => {
    const { heading, columns, rows } = parseStatement(STATEMENT);
    expect(heading).toEqual(["Bear Co.", "Balance Sheets"]);
    expect(columns).toEqual(["Year 2", "Year 1"]);
    expect(rows).toEqual([
      { kind: "title", text: "Assets" },
      { kind: "line", label: "Current assets:", level: 0, amounts: ["", ""], rules: [null, null] },
      { kind: "line", label: "Cash", level: 1, amounts: ["$636,000", "$380,000"], rules: [null, null] },
      // A rule goes only under an amount, unless it is written as cells.
      { kind: "line", label: "Inventories", level: 1, amounts: ["850,000", ""], rules: ["single", null] },
      {
        kind: "line",
        label: "Total current assets",
        level: 2,
        amounts: ["1,486,000", "1,140,000"],
        rules: [null, "double"],
      },
    ]);
  });

  it("stops without column headings, on a rule with no row, and on too many amounts", () => {
    expect(() => parseStatement("Bear Co.\nCash 5")).toThrow("needs a line of column headings");
    expect(() => parseStatement("Bear Co.\n| Year 1\n---")).toThrow("A rule has no row above it");
    expect(() => parseStatement("Bear Co.\n| Year 1\nCash | 5 | 6")).toThrow("has 2 amounts");
  });
});
