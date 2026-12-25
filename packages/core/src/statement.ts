/**
 * Reads a financial statement from a ```statement fence (see "Financial
 * Statement Code Blocks" in AGENTS.md). The site sets it the way it is printed
 * with apps/web/src/components/FinancialStatement:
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

export type Rule = "single" | "double" | null;

export type Row =
  | { kind: "title"; text: string }
  | { kind: "space" }
  | { kind: "line"; label: string; level: number; amounts: string[]; rules: Rule[] };

export interface Statement {
  heading: string[];
  columns: string[];
  rows: Row[];
}

const RULE_CELL = /^(-+|=+)?$/;

const ruleOf = (cell: string): Rule =>
  cell.startsWith("=") ? "double" : cell.startsWith("-") ? "single" : null;

const splitCells = (line: string): string[] =>
  line.split("|").map((cell) => cell.trim());

export function parseStatement(code: string): Statement {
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
