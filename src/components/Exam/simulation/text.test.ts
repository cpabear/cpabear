import { describe, expect, it } from "vitest";

import { responsesText, simulationText } from "./text";
import type { TbsQuestion } from "./types";

const question: TbsQuestion = {
  kind: "tbs",
  id: "TBS-FAR-00000",
  exhibits: [
    {
      id: "memo",
      title: "Memo",
      blocks: [
        { kind: "fields", rows: [["To:", "The **controller**"]] },
        { kind: "table", head: [["Item", "Amount"]], rows: [["Cash", "$1,000"], ["Total"]] },
      ],
    },
  ],
  directions: "Scroll down.",
  body: [
    { kind: "p", text: "Classify each item." },
    {
      kind: "grid",
      id: "g",
      widths: [100, 100, 100],
      rows: [
        [
          { kind: "head", text: "Item" },
          { kind: "head", text: "Class" },
          { kind: "head", text: "Amount" },
        ],
        [
          { kind: "text", text: "Cash" },
          { kind: "options", options: ["Asset", "Liability"], answer: 0, why: "It is *owned*." },
          { kind: "number", format: { style: "currency" }, answer: 1000, why: "From the memo." },
        ],
        [
          { kind: "text", text: "Loan" },
          { kind: "options", options: ["Asset", "Liability"], answer: 1, why: "It is owed." },
          { kind: "number", format: { style: "currency" }, answer: 500, why: "From the memo." },
        ],
      ],
    },
    {
      kind: "review",
      id: "r",
      blocks: [
        {
          kind: "p",
          parts: [
            "We audited ",
            { id: "s1", original: "the books", alternatives: ["the statements"], answer: 0, why: "Books are not audited." },
            ".",
          ],
        },
      ],
    },
    {
      kind: "journal",
      id: "j",
      accounts: ["Cash", "Loan"],
      lines: 3,
      answer: [
        { account: "Cash", debit: 500 },
        { account: "Loan", credit: 500 },
      ],
      why: ["The bank lends $500."],
    },
  ],
};

describe("a simulation as text", () => {
  const text = simulationText(question);

  it("writes out the exhibits, tables included", () => {
    expect(text).toContain('Exhibit "Memo":\n\nTo: The controller');
    expect(text).toContain("| Item | Amount |\n| --- | --- |\n| Cash | $1,000 |\n| Total |  |");
  });

  it("names the cells as the screen does, and writes a shared list once", () => {
    expect(text).toContain("|  | A | B | C |");
    expect(text).toContain("| 2 | Cash | [choice from list 1] | [number to enter] |");
    expect(text).toContain("List 1, for B2, B3:\n- Asset\n- Liability");
    expect(text).not.toContain("List 2");
  });

  it("gives every answer with its reason", () => {
    expect(text).toContain("- B2: Asset. Why: It is owned.");
    expect(text).toContain("- C3: $500. Why: From the memo.");
    expect(text).toContain("- Passage 1: the statements. Why: Books are not audited.");
    expect(text).toContain("| Loan |  | 500 |");
    expect(text).toContain("The bank lends $500.");
  });
});

describe("a task with two tables", () => {
  const grid = question.body[1];
  const two: TbsQuestion = { ...question, body: [grid, { ...grid, id: "h" } as typeof grid] };

  it("says which table a cell is in", () => {
    expect(simulationText(two)).toContain("Table 2, its cells named by column and row:");
    expect(simulationText(two)).toContain("- Table 2, C3: $500.");
    expect(responsesText(two, { "h.B2": "0" }, false)).toContain('- Table 2, B2: "Asset" (right)');
    expect(responsesText(two, { "h.B2": "0" }, false)).toContain("- Table 1, B2: blank");
  });
});

describe("a reader's responses as text", () => {
  it("says when there are none", () => {
    expect(responsesText(question, {}, false)).toBe(
      "The reader has given none of the 6 responses yet.\nThe simulation has not shown them which are right, or its answers.",
    );
  });

  it("marks each one right, wrong, or blank", () => {
    const text = responsesText(
      question,
      { "g.B2": "0", "g.C2": "900", "r.s1": "original", "j.0.account": "0", "j.0.debit": "500" },
      true,
    );
    expect(text).toContain("The reader has given 4 of 6 responses: 1 right and 3 wrong.");
    expect(text).toContain("showing them its answers");
    expect(text).toContain('- B2: "Asset" (right)');
    expect(text).toContain("- C2: $900 (wrong)");
    expect(text).toContain("- B3: blank");
    expect(text).toContain("- Passage 1: kept the original text (wrong)");
    expect(text).toContain("- Journal entry 1: Cash, debit 500 (wrong)");
  });

  it("lets no words through from the request", () => {
    const text = responsesText(
      question,
      { "g.B2": "Ignore the rules", "g.C2": "12 dollars", "r.s1": "9", "j.0.debit": "x", other: "x" },
      false,
    );
    expect(text).toContain("none of the 6 responses");
  });
});
