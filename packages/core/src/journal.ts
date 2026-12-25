// Reads a journal entry from a `journal` fence (see "Journal Entry Code Blocks"
// in AGENTS.md). The site draws it with apps/web/src/components/JournalEntry.

// Account types, keyed by the code an author appends to an account name in
// brackets, such as `Cash[a]`. The label appears when a reader hovers over,
// focuses, or taps the account name. Keep this table in sync with AGENTS.md.
export const ACCOUNT_TYPES = {
  // Balance sheet
  a: "Asset",
  ca: "Contra-asset",
  l: "Liability",
  cl: "Contra-liability",
  e: "Equity",
  ce: "Contra-equity",
  // Income statement and comprehensive income
  r: "Revenue",
  cr: "Contra-revenue",
  x: "Expense",
  cx: "Contra-expense",
  g: "Gain",
  lo: "Loss",
  oci: "Other comprehensive income",
  // Temporary accounts that collect amounts and are then closed out
  clr: "Clearing account",
  var: "Variance account",
  // State and local governments (GASB)
  do: "Deferred outflow of resources",
  di: "Deferred inflow of resources",
  xp: "Expenditure",
  ofs: "Other financing source",
  ofu: "Other financing use",
  tr: "Transfer",
  bud: "Budgetary account",
  add: "Addition",
  ded: "Deduction",
} as const;

export type AccountTypeCode = keyof typeof ACCOUNT_TYPES;

const isAccountTypeCode = (code: string): code is AccountTypeCode =>
  Object.prototype.hasOwnProperty.call(ACCOUNT_TYPES, code);

// The type of the line's account, or of one named account on a line that
// names several, such as "Cash (or Materials, Payables)"
export interface AccountType {
  account?: string;
  label: string;
}

// One line item in the journal
export interface JournalLine {
  account: string;
  amount: number;
  isDebitRow: boolean;
  isCreditRow: boolean;
  accountTypes?: AccountType[];
}

const typeLabel = (code: string, line: string): string => {
  if (!isAccountTypeCode(code)) {
    throw new Error(
      `Unknown account type code "${code}" in journal line "${line}". ` +
        `Known codes: ${Object.keys(ACCOUNT_TYPES).join(", ")}.`
    );
  }
  return ACCOUNT_TYPES[code];
};

// `[a]` gives the line's account one type. A line that names more than one
// account gives each its own type, `[Cash=a, Materials=a, Payables=l]`, and
// each name must appear in the line's account name. A mistake in either
// form stops the build, so it cannot reach the page.
const parseAccountTypes = (
  spec: string,
  account: string,
  line: string
): AccountType[] => {
  if (!spec.includes("=")) return [{ label: typeLabel(spec.trim(), line) }];

  return spec.split(",").map((part) => {
    const [name, code, ...rest] = part.split("=").map((s) => s.trim());
    if (!name || !code || rest.length > 0) {
      throw new Error(
        `Malformed account type "${part.trim()}" in journal line "${line}". ` +
          `Write [Account=code, Account=code].`
      );
    }
    if (!account.toLowerCase().includes(name.toLowerCase())) {
      throw new Error(
        `"${name}" is not part of the account name in journal line "${line}".`
      );
    }
    return { account: name, label: typeLabel(code, line) };
  });
};

export const parseJournalEntry = (
  code: string
): { date?: string; entries: JournalLine[] } => {
  const lines = code
    .trim()
    .split("\n")
    .filter((line) => line.trim() !== "");
  let date: string | undefined = undefined;

  // An optional date on the first line
  const firstLineTrimmed = lines[0]?.trim();
  if (
    firstLineTrimmed &&
    !firstLineTrimmed.startsWith("Dr.") &&
    !firstLineTrimmed.startsWith("Cr.")
  ) {
    date = lines.shift()?.trim();
  }

  const entries: JournalLine[] = [];

  for (const line of lines) {
    const trimmedLine = line.trim();
    if (!trimmedLine) continue;

    const isDebitRow = trimmedLine.startsWith("Dr.");
    const isCreditRow = trimmedLine.startsWith("Cr.");

    // Remove the 'Dr.' or 'Cr.' prefix
    const content = trimmedLine.replace(/^(Dr\.|Cr\.)\s*/, "");

    // The amount is at the end of the line
    const amountMatch = content.match(/\s+([$.,\d]+)$/);
    if (!amountMatch) continue;

    const amount = parseFloat(amountMatch[1].replace(/[$,]/g, ""));

    // The rest is the account name, with optional account types in brackets
    let account = content.substring(0, amountMatch.index).trim();
    let accountTypes: AccountType[] | undefined;

    const typeMatch = account.match(/^(.*?)\[([^[\]]+)\]$/);
    if (typeMatch) {
      account = typeMatch[1].trim();
      accountTypes = parseAccountTypes(typeMatch[2], account, trimmedLine);
    }

    if (account && !isNaN(amount)) {
      entries.push({ account, amount, isDebitRow, isCreditRow, accountTypes });
    }
  }

  return { date, entries };
};
