import { describe, expect, it } from "vitest";
import { columnWidths } from "./columns";

const table = (rows: string[][]) => rows.map((row) => row.map((cell) => [cell]));
const sum = (widths: number[]) => widths.reduce((a, b) => a + b, 0);

describe("columnWidths", () => {
  it("gives a small table only what its text needs", () => {
    const widths = columnWidths(table([["Year", "Cost"], ["1", "$400"]]), 360, 16);
    expect(widths[0]).toBe(widths[1]);
    expect(sum(widths)).toBeLessThan(150);
  });

  it("wraps the long column and keeps the amounts whole", () => {
    const rows = table([
      ["Item", "Amount"],
      ["Interest received on municipal bonds during the year", "$1,250,000"],
    ]);
    const [item, amount] = columnWidths(rows, 330, 16);
    expect(item + amount).toBeLessThanOrEqual(330);
    expect(amount).toBeGreaterThanOrEqual("$1,250,000".length * 0.54 * 16);
  });

  it("goes past the room rather than break a word", () => {
    const words = ["Consideration", "Identifiable", "Noncontrolling", "Remeasurement"];
    expect(sum(columnWidths(table([words]), 330, 16))).toBeGreaterThan(330);
  });
});
