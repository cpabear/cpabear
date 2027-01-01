import React from "react";
import clsx from "clsx";
import { parseStatement, type Row, type Rule } from "@cpabear/core/statement";
import styles from "./styles.module.css";

// A financial statement set the way it is printed, from a ```statement fence
// (packages/core/src/statement.ts reads it, and describes its lines).

// Every amount column takes the width of the widest amount, so the columns
// line up as they do on a printed statement. The width is estimated from the
// characters: a digit is one "ch" (digits are equal width), punctuation about
// half of one, and "$" a digit plus its gap. Each amount also keeps room for a
// closing parenthesis, real or hidden.
const charWidth = (char: string): number =>
  /[0-9$]/.test(char) ? 1 : /[,.()\-]/.test(char) ? 0.55 : 1;

function amountWidth(value: string): string {
  const text = value.replace(/\)$/, "");
  const ch = [...text].reduce((sum, char) => sum + charWidth(char), 0.55);
  return value.startsWith("$") ? `calc(${ch.toFixed(2)}ch + 0.25em)` : `${ch.toFixed(2)}ch`;
}

/** The width of the widest amount, in the whole statement or in one column. */
function widestAmount(rows: Row[], column?: number): string {
  let widest = "00000";
  let widestCh = 0;
  for (const row of rows) {
    if (row.kind !== "line") continue;
    for (const amount of column === undefined ? row.amounts : [row.amounts[column] ?? ""]) {
      const ch = [...amount].reduce((sum, char) => sum + charWidth(char), 0);
      if (ch > widestCh) {
        widest = amount;
        widestCh = ch;
      }
    }
  }
  return amountWidth(widest);
}

function Amount({ value, rule }: { value: string; rule: Rule }): React.JSX.Element {
  const hasCurrency = value.startsWith("$");
  const text = hasCurrency ? value.slice(1).trim() : value;
  const negative = text.endsWith(")");
  return (
    <span
      className={clsx(styles.amount, rule && styles[rule])}
      data-negative={negative || undefined}
    >
      {hasCurrency ? <span className={styles.currency}>$</span> : null}
      <span className={styles.number}>{text}</span>
    </span>
  );
}

export default function FinancialStatement({ code }: { code: string }): React.JSX.Element {
  const { heading, columns, rows } = parseStatement(code);
  const [company, title, ...rest] = heading;
  const width = (size: string) => ({ "--statement-amount-width": size }) as React.CSSProperties;
  // A statement with more than three amount columns (changes in equity) is
  // "wide": narrower gaps, each column only as wide as its own amounts need,
  // and on a phone it scrolls sideways. One with more than five is smaller too.
  const own = columns.length > 3 ? columns.map((_, c) => width(widestAmount(rows, c))) : [];

  return (
    <div
      className={clsx(
        styles.statement,
        columns.length > 3 && styles.wide,
        columns.length > 5 && styles.widest,
      )}
    >
      <table
        className={styles.table}
        data-statement=""
        style={width(widestAmount(rows))}
      >
        <caption className={styles.caption}>
          {company ? <span className={styles.company}>{company}</span> : null}
          {title ? <span className={styles.title}>{title}</span> : null}
          {rest.map((line, index) => (
            <span key={index} className={index === 0 ? styles.period : styles.note}>
              {line}
            </span>
          ))}
        </caption>
        <thead>
          <tr>
            <td className={styles.corner} />
            {columns.map((column, index) => (
              <th key={index} scope="col" className={styles.columnHeading} style={own[index]}>
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => {
            if (row.kind === "space") {
              return (
                <tr key={index} className={styles.space} aria-hidden="true">
                  <td colSpan={columns.length + 1} />
                </tr>
              );
            }
            if (row.kind === "title") {
              return (
                <tr key={index}>
                  <th colSpan={columns.length + 1} scope="colgroup" className={styles.sectionTitle}>
                    {row.text}
                  </th>
                </tr>
              );
            }
            const labelOnly = row.amounts.every((amount) => !amount);
            return (
              <tr key={index} className={clsx(labelOnly && styles.labelRow)}>
                <th
                  scope="row"
                  className={styles.label}
                  style={{ "--statement-level": row.level } as React.CSSProperties}
                >
                  <span className={styles.labelText}>{row.label}</span>
                </th>
                {row.amounts.map((amount, c) => (
                  <td key={c} className={styles.amountCell} style={own[c]}>
                    {amount || row.rules[c] ? <Amount value={amount} rule={row.rules[c]} /> : null}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
