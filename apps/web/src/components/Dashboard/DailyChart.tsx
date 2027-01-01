import React, { useState, type KeyboardEvent, type PointerEvent } from "react";
import type { AdminUsage, AskedCounts } from "@cpabear/core/account/protocol";
import { plural, styles, Tabs } from "./shared";
import { Bone, rowsOf, TabBones } from "./Skeletons";

/** "Dec 24", for a UTC date such as 2026-12-24. */
export const formatDay = (day: string): string =>
  new Date(`${day}T00:00:00Z`).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });

const split = (day: AskedCounts): string =>
  `${pickedOf(day).toLocaleString()} suggested, ${day.typed.toLocaleString()} custom`;

/** A round number at or a little over the largest count, for the top of the
 *  axis: 4, 5, 8, 10, 20, 40, 50, ... */
function niceMax(max: number): number {
  if (max <= 4) return 4;
  const unit = 10 ** Math.floor(Math.log10(max));
  return [1, 2, 4, 5, 8, 10].map((n) => n * unit).find((n) => n >= max)!;
}

/** The questions a reader picked rather than typed: the suggested ones, and the
 *  follow-ups offered under an answer. */
export const pickedOf = ({ suggested, saved, followups }: AskedCounts): number =>
  suggested + saved + followups;

const SHOWN = [
  { value: "all", label: "All" },
  { value: "picked", label: "Suggested" },
  { value: "typed", label: "Custom" },
] as const;
type Shown = (typeof SHOWN)[number]["value"];

/**
 * The questions asked each day, as bars: all of them, or only the suggested
 * ones or the readers' own. Pointing at a day, or moving to it with the arrow
 * keys, shows its numbers over the chart, and the same numbers are in a table
 * under it.
 */
export default function DailyChart({ daily }: { daily: AdminUsage["daily"] }): React.JSX.Element {
  const [picked, setPicked] = useState<number | null>(null);
  const [shown, setShown] = useState<Shown>("all");
  const countOf = (day: AskedCounts): number =>
    shown === "all" ? day.questions : shown === "typed" ? day.typed : pickedOf(day);
  // One scale for all three, so that they can be compared.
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
      <Tabs label="Which questions" options={SHOWN} value={shown} onChange={setShown} />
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
              ? `${formatDay(day.day)}: ${plural(countOf(day), "question")}, ${split(day)}`
              : undefined
          }
          onPointerMove={point}
          onPointerDown={point}
          onPointerLeave={() => setPicked(null)}
          onFocus={() => setPicked((before) => before ?? daily.length - 1)}
          onBlur={() => setPicked(null)}
          onKeyDown={move}
        >
          {daily.map((each, i) => (
            <span key={each.day} className={styles.chartDay} data-on={i === at ? "" : undefined}>
              <span
                className={styles.chartBar}
                style={{ height: `${(countOf(each) / top) * 100}%` }}
                data-none={countOf(each) === 0 ? "" : undefined}
              />
            </span>
          ))}
          {day ? (
            <span
              className={styles.chartTip}
              style={{
                left: `clamp(6rem, ${((at! + 0.5) / daily.length) * 100}%, calc(100% - 6rem))`,
              }}
              aria-hidden
            >
              <strong>{plural(countOf(day), "question")}</strong>
              <span>
                {formatDay(day.day)}
                {shown === "all" && day.questions > 0 ? `: ${split(day)}` : null}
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
                {["Suggested", "Custom", "All", "Readers"].map((label) => (
                  <th key={label} scope="col" className={styles.alignRight}>
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...daily].reverse().map((row) => (
                <tr key={row.day}>
                  <td>{formatDay(row.day)}</td>
                  {[pickedOf(row), row.typed, row.questions, row.readers].map((count, i) => (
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
export function ChartBones(): React.JSX.Element {
  return (
    <div className={styles.chart}>
      <div className={styles.sectionTitle}>Questions each day</div>
      <TabBones widths={["1.25rem", "4rem", "3.25rem"]} />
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
