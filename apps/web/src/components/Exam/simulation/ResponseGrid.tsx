import { useNarrowTask } from "../screen";
import { Rich } from "./RichText";
import { NumberCell, OptionCell } from "./ResponseCells";
import { cellAddress, columnLetter, gridResponseId } from "@cpabear/core/simulation/responses";
import type { GridBlock } from "@cpabear/core/simulation/types";

/**
 * A response table, lettered across and numbered down like a spreadsheet so
 * that the task can refer to "column B" and the answer key to "B2".
 */
export function ResponseGrid({ grid, label }: { grid: GridBlock; label: string }) {
  const total = grid.widths.reduce((sum, w) => sum + w, 0);
  // On a screen narrower than the task the columns share it in the same
  // proportions. A wide table keeps enough room to read, more of it for larger
  // text, and scrolls.
  const narrow = useNarrowTask();
  const columnWidth = (w: number) => (narrow ? `${(w / total) * 100}%` : w);
  const table = (
    <table
      className="exam-grid"
      style={
        narrow
          ? {
              minWidth:
                grid.widths.length > 2
                  ? `calc(${150 * grid.widths.length}px * max(1, var(--cpab-text-scale)))`
                  : undefined,
            }
          : { width: 30 + total }
      }
    >
      <caption className="exam-sr-only">{label}</caption>
      <colgroup>
        <col style={{ width: narrow ? 22 : 30 }} />
        {grid.widths.map((w, i) => (
          <col key={i} style={{ width: columnWidth(w) }} />
        ))}
      </colgroup>
      <tbody>
        <tr className="exam-grid__letters">
          <td />
          {grid.widths.map((_, column) => (
            <th key={column} scope="col">
              {columnLetter(column)}
            </th>
          ))}
        </tr>
        {grid.rows.map((cells, row) => (
          <tr
            key={row}
            className={cells.some((c) => c.kind === "number") ? "exam-grid__row--tall" : undefined}
          >
            <th scope="row" className="exam-grid__number">
              {row + 1}
            </th>
            {cells.map((cell, column) => {
              const key = cellAddress(row, column);
              switch (cell.kind) {
                case "head":
                  return (
                    <th key={key} className="exam-grid__head">
                      <Rich text={cell.text} />
                    </th>
                  );
                case "text":
                  return (
                    <td key={key} className={`exam-grid__text exam-doc--${cell.align ?? "left"}`}>
                      <Rich text={cell.text} />
                    </td>
                  );
                case "options":
                  return (
                    <OptionCell
                      key={key}
                      id={gridResponseId(grid, row, column)}
                      label={key}
                      options={cell.options}
                    />
                  );
                case "number":
                  return (
                    <NumberCell
                      key={key}
                      id={gridResponseId(grid, row, column)}
                      label={key}
                      format={cell.format ?? { style: "number" }}
                    />
                  );
              }
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
  return narrow ? <div className="exam-grid__scroll">{table}</div> : table;
}
