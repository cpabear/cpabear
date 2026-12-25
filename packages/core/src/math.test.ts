import { describe, expect, it } from "vitest";
import { mathText, parseMath } from "./math";

const text = (tex: string) => mathText(parseMath(tex));

describe("parseMath", () => {
  it("reads fractions, roots, and scripts", () => {
    expect(parseMath("\\frac{\\text{Net income}}{2}")).toEqual({
      kind: "fraction",
      top: { kind: "text", text: "Net income" },
      bottom: { kind: "text", text: "2" },
    });
    expect(parseMath("R^2")).toEqual({
      kind: "script",
      base: { kind: "text", text: "R", italic: true },
      sup: { kind: "text", text: "2" },
      sub: null,
    });
  });

  it("keeps a number with its commas in one piece", () => {
    expect(parseMath("10{,}000")).toEqual({ kind: "text", text: "10,000" });
  });

  it("aligns lines at their ampersands", () => {
    const tree = parseMath("\\begin{aligned} \\text{A} &= \\text{B} \\\\ & \\times \\text{C} \\end{aligned}");
    expect(tree.kind).toBe("lines");
    if (tree.kind !== "lines") return;
    expect(tree.lines).toHaveLength(2);
    expect(mathText(tree.lines[0].left)).toBe("A");
    expect(mathText(tree.lines[1].left)).toBe("");
  });

  it("refuses what it cannot draw", () => {
    expect(() => parseMath("\\sum x")).toThrow("\\sum");
    expect(() => parseMath("\\frac{1}")).toThrow("missing");
    expect(() => parseMath("\\begin{cases} 1 \\end{cases}")).toThrow("cases");
  });
});

describe("mathText", () => {
  it("writes a formula on one line", () => {
    expect(text("\\sqrt{2 \\times 48{,}000 \\times 75 \\div 5} = 1{,}200")).toBe(
      "√(2 × 48,000 × 75 ÷ 5) = 1,200",
    );
    expect(text("k_e = D_1 \\div P_0 + g")).toBe("k_e = D₁ ÷ P₀ + g");
    expect(text("0.9^{25}")).toBe("0.9²⁵");
    expect(text("\\frac{0.03}{0.97} \\times \\frac{365}{60 - 10} = 22.58\\%")).toBe(
      "0.03/0.97 × 365/(60 \u2212 10) = 22.58%",
    );
    expect(text("\\left(1 + \\frac{0.01}{0.99}\\right)^{365/20} - 1")).toBe(
      "(1 + 0.01/0.99)^(365/20) \u2212 1",
    );
  });
});
