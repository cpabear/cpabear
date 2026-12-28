import { describe, expect, it } from "vitest";
import { markCodes, splitCodes } from "./section-codes";

const codes = (text: string) =>
  (splitCodes(text) ?? []).filter((piece) => piece.code).map((piece) => piece.text);

describe("section codes", () => {
  it("finds a code that stands on its own", () => {
    expect(codes("Financial Accounting and Reporting (FAR)")).toEqual(["FAR"]);
    expect(codes("All of FAR, AUD, and REG")).toEqual(["FAR", "AUD", "REG"]);
    expect(codes("REG's chapters and TCP: Trusts")).toEqual(["REG", "TCP"]);
    expect(codes("Read the TCP textbook. ISC.")).toEqual(["TCP", "ISC"]);
  });

  it("keeps the text whole", () => {
    const text = "All of FAR and AUD, then 3 chapters";
    expect(splitCodes(text)!.map((piece) => piece.text).join("")).toBe(text);
  });

  it("leaves question IDs, other words, and the network protocol alone", () => {
    expect(splitCodes("MCQ-FAR-00001")).toBeNull();
    expect(splitCodes("TBS-TCP-00057.tbs-steps")).toBeNull();
    expect(splitCodes("FARMS, a bar chart, and BARS")).toBeNull();
    expect(splitCodes("TCP/IP, TCP 443, and TCP port 22")).toBeNull();
  });

  it("leaves the ISC License alone", () => {
    expect(splitCodes("lucide-react (ISC License)")).toBeNull();
    expect(splitCodes("under the ISC license")).toBeNull();
  });

  it("marks HTML's text and not its tags", () => {
    expect(markCodes('How to Study <em title="FAR">FAR</em>')).toBe(
      'How to Study <em title="FAR"><span class="cpab-code">FAR</span></em>',
    );
    expect(markCodes("Inventory")).toBe("Inventory");
  });
});
