import { describe, expect, it } from "vitest";

import { parseJournalEntry } from "./journal";

describe("a journal fence", () => {
  it("reads the date, the sides, the amounts, and the account types", () => {
    expect(
      parseJournalEntry("Jan 1, Year 1\nDr. Cash[a] 10,000\nCr. Common Stock[e] $10,000.50"),
    ).toEqual({
      date: "Jan 1, Year 1",
      entries: [
        {
          account: "Cash",
          amount: 10000,
          isDebitRow: true,
          isCreditRow: false,
          accountTypes: [{ label: "Asset" }],
        },
        {
          account: "Common Stock",
          amount: 10000.5,
          isDebitRow: false,
          isCreditRow: true,
          accountTypes: [{ label: "Equity" }],
        },
      ],
    });
  });

  it("needs neither a date nor a type", () => {
    const { date, entries } = parseJournalEntry("Dr. Cash 5\nCr. Sales 5");
    expect(date).toBeUndefined();
    expect(entries.map((entry) => entry.accountTypes)).toEqual([undefined, undefined]);
  });

  it("gives each account a line names its own type", () => {
    const line = "Cr. Cash (or Materials, Payables)[Cash=a, Materials=a, Payables=l] 600,000";
    expect(parseJournalEntry(line).entries[0]).toMatchObject({
      account: "Cash (or Materials, Payables)",
      accountTypes: [
        { account: "Cash", label: "Asset" },
        { account: "Materials", label: "Asset" },
        { account: "Payables", label: "Liability" },
      ],
    });
  });

  it("stops on an unknown type, a malformed one, and an account the line does not name", () => {
    expect(() => parseJournalEntry("Dr. Cash[zz] 5")).toThrow('Unknown account type code "zz"');
    expect(() => parseJournalEntry("Dr. Cash[Cash=] 5")).toThrow("Malformed account type");
    expect(() => parseJournalEntry("Dr. Cash[Goodwill=a] 5")).toThrow('"Goodwill" is not part');
  });
});
