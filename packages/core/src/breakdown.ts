// Reads a `breakdown` fence, a line of code taken apart: a part on each line,
// the code first and then what it is, which the site draws with a brace under
// each part that has a name (apps/web/src/components/SyntaxBreakdown), and the
// app in rows.
//
//   SELECT
//   Amount | the column to show
//   FROM
//   Invoices | the table to read
//
// A part with nothing to say has no name. An empty line starts a new row.

export type BreakdownPart = { code: string; name?: string };

const BETWEEN = " | ";

/** The rows of a fence's text. It throws on one that says nothing, which fails
 *  the build. */
export function readBreakdown(text: string): BreakdownPart[][] {
  const half = (line: string) => new Error(`A syntax breakdown has half a line: "${line}"`);
  const rows = text
    .trim()
    .split(/\n\s*\n/)
    .map((row) =>
      row.split("\n").map((line): BreakdownPart => {
        // The last one, since SQL may have a line of its own in it.
        const at = line.lastIndexOf(BETWEEN);
        if (at < 0) {
          if (/^\s*\||\|\s*$/.test(line)) throw half(line);
          return { code: line.trim() };
        }
        const part = { code: line.slice(0, at).trim(), name: line.slice(at + BETWEEN.length).trim() };
        if (!part.code || !part.name) throw half(line);
        return part;
      }),
    );
  if (!rows.some((row) => row.some(({ name }) => name))) {
    throw new Error(`A syntax breakdown names no part of its code: "${text.trim()}"`);
  }
  return rows;
}

/** A breakdown in a sentence, for a screen reader, and for Ask AI. */
export function breakdownText(rows: BreakdownPart[][]): string {
  const parts = rows.flat();
  return `The parts of ${parts.map(({ code }) => code).join(" ")}: ${parts
    .filter(({ name }) => name)
    .map(({ code, name }) => `${code} is ${name}`)
    .join("; ")}.`;
}
