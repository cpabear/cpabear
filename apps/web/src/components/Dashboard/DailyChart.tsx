import React, { useState, type KeyboardEvent, type PointerEvent } from "react";
import { type AdminUsage } from "@cpabear/core/account/protocol";
import { plural, styles } from "./shared";
import { Bone, rowsOf } from "./Skeletons";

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

/**
 * The questions asked each day, as bars. Pointing at a day, or moving to it
 * with the arrow keys, shows its numbers over the chart, and the same numbers
 * are in a table under it.
 */
export default function DailyChart({ daily }: { daily: AdminUsage["daily"] }): React.JSX.Element {
  const [picked, setPicked] = useState<number | null>(null);
  const top = niceMax(Math.max(...daily.map((day) => day.questions)));
  const at = picked === null ? null : Math.min(picked, daily.length - 1);
  const day = at === null ? null : daily[at];

  const point = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const share = (event.clientX - box.left) / box.width;
    setPicked(Math.max(0, Math.min(daily.length - 1, Math.floor(share * daily.length))));
  };
  const move = (event: KeyboardEvent) => {
    const last = daily.length - 1;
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
      <figcaption className={styles.sectionTitle}>Questions each day</figcaption>
      <div className={styles.chartFrame}>
        <span className={styles.chartTop}>{top.toLocaleString()}</span>
        <div
          className={styles.chartBars}
          role="slider"
          tabIndex={0}
          aria-label="Questions each day"
          aria-valuemin={0}
          aria-valuemax={daily.length - 1}
          aria-valuenow={at ?? daily.length - 1}
          aria-valuetext={
            day
              ? `${formatDay(day.day)}: ${plural(day.questions, "question")} from ${plural(day.readers, "reader")}`
              : undefined
          }
          onPointerMove={point}
          onPointerDown={point}
          onPointerLeave={() => setPicked(null)}
          onFocus={() => setPicked((before) => before ?? daily.length - 1)}
          onBlur={() => setPicked(null)}
          onKeyDown={move}
        >
          {daily.map(({ day: key, questions }, i) => (
            <span key={key} className={styles.chartDay} data-on={i === at ? "" : undefined}>
              <span
                className={styles.chartBar}
                style={{ height: `${(questions / top) * 100}%` }}
                data-none={questions === 0 ? "" : undefined}
              />
            </span>
          ))}
          {day ? (
            <span
              className={styles.chartTip}
              style={{
                left: `clamp(4.5rem, ${((at! + 0.5) / daily.length) * 100}%, calc(100% - 4.5rem))`,
              }}
              aria-hidden
            >
              <strong>{plural(day.questions, "question")}</strong>
              <span>
                {formatDay(day.day)}, {plural(day.readers, "reader")}
              </span>
            </span>
          ) : null}
        </div>
        <span className={styles.chartEnds}>
          <span>{formatDay(daily[0].day)}</span>
          <span>{formatDay(daily.at(-1)!.day)}</span>
        </span>
      </div>
      <details className={styles.chartTable}>
        <summary>Show as a table</summary>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Day</th>
                <th scope="col" className={styles.alignRight}>
                  Questions
                </th>
                <th scope="col" className={styles.alignRight}>
                  Readers
                </th>
              </tr>
            </thead>
            <tbody>
              {[...daily].reverse().map((row) => (
                <tr key={row.day}>
                  <td>{formatDay(row.day)}</td>
                  <td className={styles.alignRight}>{row.questions.toLocaleString()}</td>
                  <td className={styles.alignRight}>{row.readers.toLocaleString()}</td>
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
export function ChartBones(): React.JSX.Element {
  return (
    <div className={styles.chart}>
      <div className={styles.sectionTitle}>Questions each day</div>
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
