import { inlineText, type Inline } from "@cpabear/core/rich-text";

// How wide a table's columns are. A browser works this out from the text, but
// native views need to be told, so it is estimated from the number of letters.

/** The room at each side of a cell, in the text's size. */
export const CELL_GAP = 0.6;
/** What a letter takes, in the text's size: about average for both typefaces,
 *  and a little over for figures. */
const LETTER = 0.54;

const lettersOf = (cell: Inline[]): number => [...inlineText(cell)].length;
const longestWord = (cell: Inline[]): number =>
  Math.max(0, ...inlineText(cell).split(/\s+/).map((word) => [...word].length));

/** Each column's width, for a table in this much room with text of this size.
 *  The columns take what their text needs. When that is too wide, the long ones
 *  give way and wrap, but none gets narrower than its longest word, so a table
 *  may end up wider than the room and scroll. */
export function columnWidths(rows: Inline[][][], room: number, size: number): number[] {
  const count = Math.max(...rows.map((row) => row.length));
  const width = (letters: number) => Math.ceil((letters * LETTER + 2 * CELL_GAP) * size);
  const columns = Array.from({ length: count }, (_, i) => {
    const cells = rows.map((row) => row[i] ?? []);
    return {
      least: width(Math.max(...cells.map(longestWord))),
      full: width(Math.max(...cells.map(lettersOf))),
    };
  });
  const sum = (of: "least" | "full") => columns.reduce((total, column) => total + column[of], 0);
  const least = sum("least");
  const full = sum("full");
  if (full <= room) return columns.map((column) => column.full);
  if (least >= room) return columns.map((column) => column.least);
  const share = (room - least) / (full - least);
  return columns.map((column) =>
    Math.floor(column.least + (column.full - column.least) * share),
  );
}
