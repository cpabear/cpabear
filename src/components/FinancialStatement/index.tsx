import React from "react";
import clsx from "clsx";
import styles from "./styles.module.css";

/**
 * A financial statement set the way it is printed, from a ```statement fence
 * (see "Financial Statement Code Blocks" in AGENTS.md):
 *
 *   Bear Co.                          <- heading lines: company, statement,
 *   Balance Sheets                       date or period, and any unit line
 *   December 31, Year 2 and Year 1
 *
 *   | Year 2 | Year 1                 <- column headings
 *   # Assets                          <- a centered section title
 *   Current assets:                   <- a line with no "|" is a label row
 *     Cash | $636,000 | $380,000      <- two spaces of indent per level
 *     Inventory | 850,000 | 760,000
 *   ---                               <- a single rule under the row above
 *     Total current assets | 2,185,000 | 1,760,000
 *   Total assets | $5,025,000 | $4,298,000
 *   ===                               <- a double rule under the row above
 *
 * A blank line in the body leaves a little space, as between the sections of
 * a printed statement. "---" and "===" rule every amount on the row above;
 * "| --- | |" rules only the columns that have dashes or equals signs. A "$"
 * at the start of an amount hangs at the left of its column, and the closing
 * parenthesis of a negative amount hangs past the digits, so the digits of
 * every amount line up. A malformed line stops the build, so a mistake
 * cannot reach the page.
 */

type Rule = "single" | "double" | null;

type Row =
  | { kind: "title"; text: string }
  | { kind: "space" }
  | { kind: "line"; label: string; level: number; amounts: string[]; rules: Rule[] };

interface Statement {
  heading: string[];
  columns: string[];
  rows: Row[];
}

const RULE_CELL = /^(-+|=+)?$/;

const ruleOf = (cell: string): Rule =>
  cell.startsWith("=") ? "double" : cell.startsWith("-") ? "single" : null;

const splitCells = (line: string): string[] =>
  line.split("|").map((cell) => cell.trim());

function parseStatement(code: string): Statement {
  const lines = code.replace(/\s+$/, "").split("\n");
  const heading: string[] = [];
  let i = 0;

  // Heading lines run up to the column headings, the first line that starts
  // with "|". Blank lines among them are ignored.
  for (; i < lines.length && !lines[i].trim().startsWith("|"); i++) {
    if (lines[i].trim()) heading.push(lines[i].trim());
  }
  if (i === lines.length) {
    throw new Error(
      `A statement needs a line of column headings that starts with "|", such as "| Year 2 | Year 1". Statement: "${heading[0] ?? ""}".`
    );
  }
  const columns = splitCells(lines[i].trim()).slice(1);
  const where = (line: string) => `in statement "${heading.join(", ")}", line "${line.trim()}"`;

  const rows: Row[] = [];
  const lastLine = () => {
    for (let r = rows.length - 1; r >= 0; r--) {
      const row = rows[r];
      if (row.kind === "line") return row;
      if (row.kind === "title") return null;
    }
    return null;
  };

  for (i += 1; i < lines.length; i++) {
    const raw = lines[i];
    const trimmed = raw.trim();

    if (trimmed === "") {
      if (rows.length && rows[rows.length - 1].kind !== "space") rows.push({ kind: "space" });
      continue;
    }

    // A rule line: "---" or "===" alone, or "|" cells of dashes or equals signs
    if (/^(-{3,}|={3,})$/.test(trimmed) || trimmed.startsWith("|")) {
      const previous = lastLine();
      if (!previous) throw new Error(`A rule has no row above it ${where(raw)}.`);
      if (trimmed.startsWith("|")) {
        const cells = splitCells(trimmed).slice(1);
        if (!cells.every((cell) => RULE_CELL.test(cell)) || cells.length > columns.length) {
          throw new Error(
            `A line that starts with "|" after the column headings must be a rule, with "---" or "===" in some columns, ${where(raw)}.`
          );
        }
        cells.forEach((cell, c) => {
          const rule = ruleOf(cell);
          if (rule) previous.rules[c] = rule;
        });
      } else {
        const rule = ruleOf(trimmed);
        previous.amounts.forEach((amount, c) => {
          if (amount) previous.rules[c] = rule;
        });
      }
      continue;
    }

    if (trimmed.startsWith("# ")) {
      rows.push({ kind: "title", text: trimmed.slice(2).trim() });
      continue;
    }

    const indent = raw.length - raw.trimStart().length;
    const [label, ...amounts] = splitCells(trimmed);
    if (amounts.length > columns.length) {
      throw new Error(
        `This line has ${amounts.length} amounts but the statement has ${columns.length} columns ${where(raw)}.`
      );
    }
    while (amounts.length < columns.length) amounts.push("");
    rows.push({
      kind: "line",
      label,
      level: Math.floor(indent / 2),
      amounts,
      rules: amounts.map(() => null),
    });
  }

  return { heading, columns, rows };
}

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

function widestAmount(rows: Row[]): string {
  let widest = "00000";
  let widestCh = 0;
  for (const row of rows) {
    if (row.kind !== "line") continue;
    for (const amount of row.amounts) {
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

  return (
    // A statement with more than three amount columns (changes in equity)
    // is "wide": narrower gaps, and on a phone it scrolls sideways.
    <div className={clsx(styles.statement, columns.length > 3 && styles.wide)}>
      <table
        className={styles.table}
        data-statement=""
        style={{ "--statement-amount-width": widestAmount(rows) } as React.CSSProperties}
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
              <th key={index} scope="col" className={styles.columnHeading}>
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
                  <td key={c} className={styles.amountCell}>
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
