import React, { useEffect, useId, useRef, useState } from "react";
import styles from "./styles.module.css";
import clsx from "clsx";

// Account types, keyed by the code an author appends to an account name in
// brackets, such as `Cash[a]`. The label appears when a reader hovers over,
// focuses, or taps the account name. Keep this table in sync with AGENTS.md.
const ACCOUNT_TYPES = {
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

type AccountTypeCode = keyof typeof ACCOUNT_TYPES;

const isAccountTypeCode = (code: string): code is AccountTypeCode =>
  Object.prototype.hasOwnProperty.call(ACCOUNT_TYPES, code);

// The type of the line's account, or of one named account on a line that
// names several, such as "Cash (or Materials, Payables)"
interface AccountType {
  account?: string;
  label: string;
}

// One line item in the journal
interface Entry {
  account: string;
  amount: number;
  isDebitRow: boolean;
  isCreditRow: boolean;
  accountTypes?: AccountType[];
}

interface JournalEntryProps {
  code: string;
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

const parseJournalEntry = (
  code: string
): { date?: string; entries: Entry[] } => {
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

  const entries: Entry[] = [];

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

export default function JournalEntry({
  code,
}: JournalEntryProps): React.JSX.Element | null {
  const { date, entries } = parseJournalEntry(code);
  const baseId = useId();

  // Mouse users see an account's type on hover and keyboard users on focus,
  // both in CSS. A tap toggles it, since touch screens have no hover, and
  // Escape hides it until the pointer or focus leaves.
  const [tappedIndex, setTappedIndex] = useState<number | null>(null);
  const [dismissedIndex, setDismissedIndex] = useState<number | null>(null);
  const pointerType = useRef<string>("mouse");
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (tappedIndex === null) return;
    const close = (event: PointerEvent) => {
      const target = event.target as Element | null;
      const tapped = gridRef.current?.querySelector(
        `[data-index="${tappedIndex}"]`
      );
      if (!tapped?.contains(target)) setTappedIndex(null);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setTappedIndex(null);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [tappedIndex]);

  if (entries.length === 0) {
    return null;
  }

  const hasDate = Boolean(date);

  const firstDebitIndex = entries.findIndex((entry) => !entry.isCreditRow);
  const firstCreditIndex = entries.findIndex((entry) => entry.isCreditRow);

  return (
    <div className={styles.journalContainer}>
      <div
        ref={gridRef}
        className={clsx(
          styles.journalGrid,
          hasDate ? styles.withDate : styles.withoutDate
        )}
      >
        {/* Header Row */}
        {hasDate && <div className={styles.headerDate} />}
        <div className={styles.headerAccount} />
        <div className={clsx(styles.headerAmount, styles.headerDebit)}>
          Debit
        </div>
        <div className={clsx(styles.headerAmount, styles.headerCredit)}>
          Credit
        </div>

        {/* Date cell */}
        {hasDate && (
          <div
            className={styles.dateCell}
            style={{ gridColumn: 1, gridRow: `2 / span ${entries.length}` }}
          >
            {date}
          </div>
        )}

        {/* Entry rows */}
        {entries.map((entry, index) => {
          const rowIndex = 2 + index;
          const isFirstDebit = !entry.isCreditRow && index === firstDebitIndex;
          const isFirstCredit = entry.isCreditRow && index === firstCreditIndex;
          const hasDecimals = entry.amount % 1 !== 0;

          const options: Intl.NumberFormatOptions = {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: hasDecimals ? 2 : 0,
            maximumFractionDigits: hasDecimals ? 2 : 0,
          };

          const parts = new Intl.NumberFormat("en-US", options).formatToParts(
            entry.amount
          );
          const currencySymbol =
            isFirstDebit || isFirstCredit
              ? parts.find((p) => p.type === "currency")?.value
              : "";
          const numberValue = parts
            .filter((p) => p.type !== "currency")
            .map((p) => p.value)
            .join("");

          const accountCellClasses = clsx(styles.accountCell, {
            [styles.isCreditRow]: entry.isCreditRow,
            [styles.isDebitRow]: entry.isDebitRow,
          });

          const amountCellClasses = clsx(styles.amountCell, {
            [styles.isCreditRow]: entry.isCreditRow,
            [styles.isDebitRow]: entry.isDebitRow,
          });

          const typeId = `${baseId}-type-${index}`;

          return (
            <React.Fragment key={index}>
              <div className={accountCellClasses} style={{ gridRow: rowIndex }}>
                {entry.accountTypes ? (
                  <span
                    className={styles.account}
                    tabIndex={0}
                    aria-describedby={typeId}
                    data-index={index}
                    data-open={tappedIndex === index || undefined}
                    data-dismissed={dismissedIndex === index || undefined}
                    onPointerDown={(event) => {
                      pointerType.current = event.pointerType;
                    }}
                    onClick={() => {
                      if (pointerType.current === "mouse") return;
                      setDismissedIndex(null);
                      setTappedIndex(tappedIndex === index ? null : index);
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Escape") setDismissedIndex(index);
                    }}
                    onBlur={() => setDismissedIndex(null)}
                    onPointerLeave={() => setDismissedIndex(null)}
                  >
                    {entry.account}
                    <span
                      id={typeId}
                      role="tooltip"
                      className={clsx(
                        styles.accountType,
                        entry.accountTypes.length > 1 && styles.accountTypeList
                      )}
                      data-pagefind-ignore
                    >
                      {entry.accountTypes.map(({ account, label }) =>
                        account ? (
                          // One row per named account. The hidden
                          // punctuation keeps screen readers from running
                          // the rows together.
                          <React.Fragment key={account}>
                            <span className={styles.accountTypeName}>
                              {account}
                              <span className={styles.visuallyHidden}>: </span>
                            </span>
                            <span>
                              {label}
                              <span className={styles.visuallyHidden}>. </span>
                            </span>
                          </React.Fragment>
                        ) : (
                          label
                        )
                      )}
                    </span>
                  </span>
                ) : (
                  entry.account
                )}
              </div>
              <div
                className={clsx([amountCellClasses, styles.debit])}
                style={{ gridRow: rowIndex }}
              >
                {!entry.isCreditRow && (
                  <>
                    <span className={styles.currencySymbol}>
                      {currencySymbol}
                    </span>
                    <span>{numberValue}</span>
                  </>
                )}
              </div>
              <div
                className={clsx([amountCellClasses, styles.credit])}
                style={{ gridRow: rowIndex }}
              >
                {entry.isCreditRow && (
                  <>
                    <span className={styles.currencySymbol}>
                      {currencySymbol}
                    </span>
                    <span>{numberValue}</span>
                  </>
                )}
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
