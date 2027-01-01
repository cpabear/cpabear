import React, { useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { styles } from "./shared";
import { Bone, rowsOf, TabBones } from "./Skeletons";

/** "Dec 24", for a UTC date such as 2026-12-24. */
export const formatDay = (day: string): string =>
  new Date(`${day}T00:00:00Z`).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });

/** A round number at or a little over the largest count, for the top of the
 *  axis: 4, 5, 8, 10, 20, 40, 50, ... */
function niceMax(max: number): number {
  if (max <= 4) return 4;
  const unit = 10 ** Math.floor(Math.log10(max));
  return [1, 2, 4, 5, 8, 10].map((n) => n * unit).find((n) => n >= max)!;
}

export type DayBar = {
  /** A UTC date, such as 2026-12-24. */
  day: string;
  count: number;
  /** The count in words, such as "12 questions". */
  label: string;
  /** What else to say about the day, such as "9 suggested, 3 custom". */
  note?: string;
  /** The day's row of the table, after its date. */
  cells: number[];
};

/**
 * A count for each day, as bars, oldest first. Pointing at a day, or moving to
 * it with the arrow keys, shows its numbers over the chart, and the same
 * numbers are in a table under it.
 */
export default function DayBars({
  title,
  tabs,
  days,
  most,
  columns,
}: {
  title: string;
  /** What to count, when there is a choice. */
  tabs: ReactNode;
  days: DayBar[];
  /** The largest count that the scale has to hold, when it is not one of
   *  `days`. */
  most?: number;
  /** The table's columns, after the day. */
  columns: string[];
}): React.JSX.Element {
  const [picked, setPicked] = useState<number | null>(null);
  const top = niceMax(most ?? Math.max(...days.map((day) => day.count)));
  const at = picked === null ? null : Math.min(picked, days.length - 1);
  const day = at === null ? null : days[at];

  const point = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const share = (event.clientX - box.left) / box.width;
    setPicked(Math.max(0, Math.min(days.length - 1, Math.floor(share * days.length))));
  };
  const move = (event: KeyboardEvent) => {
    const last = days.length - 1;
    const from = at ?? last;
    const next = {
      ArrowLeft: Math.max(0, from - 1),
      ArrowRight: Math.min(last, from + 1),
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setPicked(next);
  };

  return (
    <figure className={styles.chart}>
      <figcaption className={styles.sectionTitle}>{title}</figcaption>
      {tabs}
      <div className={styles.chartFrame}>
        <span className={styles.chartTop}>{top.toLocaleString()}</span>
        <div
          className={styles.chartBars}
          role="slider"
          tabIndex={0}
          aria-label={title}
          aria-valuemin={0}
          aria-valuemax={days.length - 1}
          aria-valuenow={at ?? days.length - 1}
          aria-valuetext={
            day
              ? `${formatDay(day.day)}: ${[day.label, day.note].filter(Boolean).join(", ")}`
              : undefined
          }
          onPointerMove={point}
          onPointerDown={point}
          onPointerLeave={() => setPicked(null)}
          onFocus={() => setPicked((before) => before ?? days.length - 1)}
          onBlur={() => setPicked(null)}
          onKeyDown={move}
        >
          {days.map((each, i) => (
            <span key={each.day} className={styles.chartDay} data-on={i === at ? "" : undefined}>
              <span
                className={styles.chartBar}
                style={{ height: `${(each.count / top) * 100}%` }}
                data-none={each.count === 0 ? "" : undefined}
              />
            </span>
          ))}
          {day ? (
            <span
              className={styles.chartTip}
              style={{
                left: `clamp(6rem, ${((at! + 0.5) / days.length) * 100}%, calc(100% - 6rem))`,
              }}
              aria-hidden
            >
              <strong>{day.label}</strong>
              <span>
                {formatDay(day.day)}
                {day.note ? `: ${day.note}` : null}
              </span>
            </span>
          ) : null}
        </div>
        <span className={styles.chartEnds}>
          <span>{formatDay(days[0].day)}</span>
          <span>{formatDay(days.at(-1)!.day)}</span>
        </span>
      </div>
      <details className={styles.chartTable}>
        <summary>Show as a table</summary>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Day</th>
                {columns.map((label) => (
                  <th key={label} scope="col" className={styles.alignRight}>
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...days].reverse().map((row) => (
                <tr key={row.day}>
                  <td>{formatDay(row.day)}</td>
                  {row.cells.map((count, i) => (
                    <td key={i} className={styles.alignRight}>
                      {count.toLocaleString()}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}

/** The chart while its numbers load: its frame, with gray bars. */
export function ChartBones({
  title,
  tabs,
}: {
  title: string;
  /** The widths of its tabs. */
  tabs: string[];
}): React.JSX.Element {
  return (
    <div className={styles.chart}>
      <div className={styles.sectionTitle}>{title}</div>
      <TabBones widths={tabs} />
      <div className={styles.chartFrame}>
        <span className={styles.chartTop}>
          <Bone width="1.5rem" />
        </span>
        <div className={styles.chartBars}>
          {rowsOf(30).map((i) => (
            <span key={i} className={styles.chartDay}>
              <span
                className={styles.chartBar}
                style={{ height: `${25 + ((i * 37) % 50)}%`, background: "var(--dash-bone)" }}
              />
            </span>
          ))}
        </div>
        <span className={styles.chartEnds}>
          <Bone width="3.5rem" />
          <Bone width="3.5rem" />
        </span>
      </div>
      <div className={styles.chartTable}>
        <Bone width="6.5rem" />
      </div>
    </div>
  );
}
