import { describe, expect, it } from "vitest";
import { flashcardPresets, isCalculationCard } from "./presets";
import { choiceMarks, parseSavedId, savedAnswersFile, savedAnswersIn, savedId, savedKey } from "./saved";

describe("saved answers' IDs", () => {
  it("name a question or a flashcard, a preset, and a version", () => {
    expect(parseSavedId("MCQ-FAR-00012.mcq-concept.v2")).toEqual({
      question: "MCQ-FAR-00012",
      preset: "mcq-concept",
      version: 2,
    });
    const id = savedId(savedKey("far-inventory.lifo-liquidation", "card-detail"), 1);
    expect(id).toBe("far-inventory.lifo-liquidation.card-detail.v1");
    expect(parseSavedId(id)).toEqual({
      question: "far-inventory.lifo-liquidation",
      preset: "card-detail",
      version: 1,
    });
    expect(parseSavedId("TBS-FAR-00001.tbs-exhibits.v1")).toEqual({
      question: "TBS-FAR-00001",
      preset: "tbs-exhibits",
      version: 1,
    });
  });

  it("are refused when malformed", () => {
    for (const id of [
      "far-inventory.card-detail.v1",
      "../far.x.card-detail.v1",
      "far-.x.card-detail.v1",
      "EX-FAR-00001.tbs-steps.v1",
      "far-inventory.lifo-liquidation.card-detail",
    ]) {
      expect(parseSavedId(id)).toBeNull();
    }
  });
});

describe("saved answers' files", () => {
  const answers = { question: "far-inventory.lifo-liquidation", answers: [] };

  it("are one a question, or one a chapter for its flashcards", () => {
    expect(savedAnswersFile("MCQ-FAR-00012")).toBe("answers/mcq-far-00012.json");
    expect(savedAnswersFile("TBS-FAR-00001")).toBe("answers/tbs-far-00001.json");
    expect(savedAnswersFile(answers.question)).toBe("card-answers/far-inventory.json");
    expect(savedAnswersIn({ [answers.question]: answers }, answers.question)).toBe(answers);
    expect(savedAnswersIn({}, answers.question)).toBeNull();
    expect(savedAnswersIn({}, "far-inventory.constructor")).toBeNull();
  });
});

describe("the marks on an answer that explains each choice", () => {
  it("follow the question's key, whatever the labels leave out", () => {
    const text = "The answer is $12,000.\n\n**$10,000.** Too low.\n\n**$12,000, net.** This is the answer.";
    const choices = [
      { text: "\\$10,000", correct: false },
      { text: "\\$12,000, net of tax", correct: true },
    ];
    expect(choiceMarks(text, choices)).toEqual({ "$10,000.": "wrong", "$12,000, net.": "right" });
    expect(choiceMarks(text, choices.slice(1))).toBeNull();
  });

  it("tell apart two choices with the same words in another order", () => {
    const text = "Compare the two.\n\n**Lower; higher.** Turned around.\n\n**Higher; lower.** This is the answer.";
    const choices = [
      { text: "Higher; lower", correct: true },
      { text: "Lower; higher", correct: false },
    ];
    expect(choiceMarks(text, choices)).toEqual({ "Lower; higher.": "wrong", "Higher; lower.": "right" });
  });

  it("allow a label with an asterisk in its code", () => {
    const text = "Count the rows.\n\n**`COUNT(*)`.** Every row.\n\n**`COUNT(Discount)`.** Skips NULLs.";
    const choices = [
      { text: "`COUNT(*)`", correct: true },
      { text: "`COUNT(Discount)`", correct: false },
    ];
    expect(choiceMarks(text, choices)).toEqual({
      "`COUNT(*)`.": "right",
      "`COUNT(Discount)`.": "wrong",
    });
  });
});

describe("a flashcard's suggested questions", () => {
  const ids = (calculation: boolean) => flashcardPresets(calculation).map(({ id }) => id);

  it("come three to a card", () => {
    expect(ids(false)).toEqual(["card-detail", "card-example", "card-matters"]);
    expect(ids(true)).toEqual(["card-detail", "card-steps", "card-matters"]);
  });

  it("take a card for a calculation when its answer is worked out from its figures", () => {
    const cases: [front: string, back: string, calculation: boolean][] = [
      ["LIFO liquidation", "Selling more units than the company buys.", false],
      ["DTL \\$50,000, DTA \\$30,000, allowance \\$10,000", "\\$50,000 - (\\$30,000 - \\$10,000)", true],
      ["Bonds bought for \\$50,000, fair value \\$53,000. Entry?", "```journal\nDr. Bonds[a] 3,000\nCr. Gain[g] 3,000\n```", true],
      ["Days in inventory 70, sales 40, payables 35?", "**75 days** = 70 + 40 - 35.", true],
      // The same amount on both sides, and only a date is new.
      ["\\$5,000 of services in December. Entry?", "```journal\nDr. Receivables[a] 5,000\nCr. Revenue[r] 5,000\n```", false],
      ["\\$5,000 of supplies used, never expensed", "Assets are overstated \\$5,000, from January 1.", false],
      // Lists and names with numbers in them.
      ["Fair value hierarchy: Levels 1, 2, and 3", "- **Level 1:** quoted prices\n- **Level 2:** other inputs", false],
      ["Form 10-Q deadlines, by filer", "- Large accelerated: **40 days**\n- Non-accelerated: **45 days**", false],
    ];
    for (const [front, back, calculation] of cases) {
      expect([front, isCalculationCard(front, back)]).toEqual([front, calculation]);
    }
  });
});
