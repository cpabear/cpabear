import React from "react";
import styles from "./styles.module.css";

// A line of code taken apart: a brace under each part that is worth naming,
// and a few words that say what the part does. It is Dataslope's
// <SyntaxBreakdown> (github.com/dataslope/dataslope, whose author also writes
// this book), written in a chapter as a fence with a part on each line, the
// code first and then what it is:
//
//   ```breakdown
//   SELECT
//   Amount | the column to show
//   FROM
//   Invoices | the table to read
//   ```
//
// A part with nothing to say has no brace. An empty line starts a new row.

type Part = { code: string; name?: string };

const BETWEEN = " | ";

/** The rows of a fence's text. It fails the build on one that says nothing. */
export function readBreakdown(text: string): Part[][] {
  const rows = text
    .trim()
    .split(/\n\s*\n/)
    .map((row) =>
      row.split("\n").map((line): Part => {
        // The last one, since SQL may have a line of its own in it.
        const at = line.lastIndexOf(BETWEEN);
        if (at < 0) {
          if (/^\s*\||\|\s*$/.test(line)) throw new Error(`A syntax breakdown has half a line: "${line}"`);
          return { code: line.trim() };
        }
        const part = { code: line.slice(0, at).trim(), name: line.slice(at + BETWEEN.length).trim() };
        if (!part.code || !part.name) throw new Error(`A syntax breakdown has half a line: "${line}"`);
        return part;
      }),
    );
  if (!rows.some((row) => row.some(({ name }) => name))) {
    throw new Error(`A syntax breakdown names no part of its code: "${text.trim()}"`);
  }
  return rows;
}

/** The parts that stay on one line: an opening parenthesis goes with what is
 *  after it, and closing punctuation with what is before. */
function together(row: Part[]): Part[][] {
  const groups: Part[][] = [];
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
  const parts = rows.flat();
  // Read out as the code and then its parts, rather than in pieces.
  const label = `The parts of ${parts.map((part) => part.code).join(" ")}: ${parts
    .filter(({ name }) => name)
    .map((part) => `${part.code} is ${part.name}`)
    .join("; ")}.`;
  return (
    <figure className={styles.breakdown} role="img" aria-label={label}>
      {rows.map((row, i) => (
        <div key={i} className={styles.row}>
          {together(row).map((group, j) => (
            <span key={j} className={styles.group}>
              {group.map(({ code: text, name }, k) =>
                name ? (
                  <span key={k} className={styles.named}>
                    <code>{text}</code>
                    <span className={styles.name}>{name}</span>
                  </span>
                ) : (
                  <code key={k}>{text}</code>
                ),
              )}
            </span>
          ))}
        </div>
      ))}
    </figure>
  );
}
