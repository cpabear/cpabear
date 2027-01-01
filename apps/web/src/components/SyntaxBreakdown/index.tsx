import React from "react";
import { breakdownText, readBreakdown, type BreakdownPart } from "@cpabear/core/breakdown";
import styles from "./styles.module.css";

// A line of code taken apart: a brace under each part that is worth naming,
// and a few words that say what the part does. It is Dataslope's
// <SyntaxBreakdown> (github.com/dataslope/dataslope, whose author also writes
// this book), written in a chapter or in a question's explanation as a fence
// with a part on each line, the code first and then what it is
// (packages/core/src/breakdown.ts reads it):
//
//   ```breakdown
//   SELECT
//   Amount | the column to show
//   FROM
//   Invoices | the table to read
//   ```
//
// A part with nothing to say has no brace. An empty line starts a new row. In a
// simulation's explanation it is a block of its own (simulations/README.md).
//
// The code is in spans, since every place that shows an explanation has a look
// of its own for <code>, with a fill.

/** The parts that stay on one line: an opening parenthesis goes with what is
 *  after it, and closing punctuation with what is before. */
function together(row: BreakdownPart[]): BreakdownPart[][] {
  const groups: BreakdownPart[][] = [];
  row.forEach((part, i) => {
    const before = row[i - 1];
    if (before && (/^[),;]+$/.test(part.code) || (!before.name && before.code.endsWith("(")))) {
      groups.at(-1)!.push(part);
    } else {
      groups.push([part]);
    }
  });
  return groups;
}

export default function SyntaxBreakdown({ code }: { code: string }): React.JSX.Element {
  const rows = readBreakdown(code);
  // Read out as the code and then its parts, rather than in pieces.
  return (
    <figure className={styles.breakdown} role="img" aria-label={breakdownText(rows)}>
      {rows.map((row, i) => (
        <div key={i} className={styles.row}>
          {together(row).map((group, j) => (
            <span key={j} className={styles.group}>
              {group.map(({ code: text, name }, k) =>
                name ? (
                  <span key={k} className={styles.named}>
                    <span className={styles.code}>{text}</span>
                    <span className={styles.name}>{name}</span>
                  </span>
                ) : (
                  <span key={k} className={styles.code}>
                    {text}
                  </span>
                ),
              )}
            </span>
          ))}
        </div>
      ))}
    </figure>
  );
}
