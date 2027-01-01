import React, { useEffect, useId, useRef, useState } from "react";
import styles from "./styles.module.css";
import clsx from "clsx";
import { parseJournalEntry } from "@cpabear/core/journal";

interface JournalEntryProps {
  code: string;
}

/** The longest date, in characters, that has a column of its own. A longer one
 *  says what the entry is for, such as "Dec 31, Year 2 (1. Reclassify excess
 *  on treasury stock reissuance)", and beside the accounts it would leave them
 *  no room, so it goes over them, in the empty corner of the header. */
const LONGEST_DATE = 24;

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

  const note = date && date.length > LONGEST_DATE ? date : null;
  const hasDate = Boolean(date) && !note;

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
        <div className={styles.headerAccount}>
          {note && <div className={styles.note}>{note}</div>}
        </div>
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
