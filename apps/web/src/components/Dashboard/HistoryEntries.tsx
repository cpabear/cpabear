import React, { useMemo, type ReactNode } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { SESSION_PATH } from "@cpabear/core/practice/session";
import type { HistoryEntry, HistoryKind, PracticeResults } from "@cpabear/core/account/protocol";
import { dayLabel, formatTime, plural, styles, Tabs } from "./shared";

// What the reader's history page and the admins' share: the filter, and the
// entries themselves, grouped by day.

const FILTERS: { value: HistoryKind | null; label: string }[] = [
  { value: null, label: "All" },
  { value: "chapter", label: "Textbooks" },
  { value: "practice", label: "Practice" },
];

export function KindTabs({
  kind,
  onChange,
}: {
  kind: HistoryKind | null;
  onChange: (kind: HistoryKind | null) => void;
}): React.JSX.Element {
  return <Tabs label="Show" options={FILTERS} value={kind} onChange={onChange} />;
}

/** How a run of practice went: "10 of 40 questions answered, 7 right". */
function describe({ mcq, tbs }: PracticeResults): string[] {
  if (mcq.answered + tbs.answered === 0) {
    return [`${plural(mcq.total + tbs.total, "question")}, none answered`];
  }
  const parts: string[] = [];
  if (mcq.answered > 0) {
    parts.push(
      `${mcq.answered.toLocaleString()} of ${plural(mcq.total, "question")} answered, ${mcq.correct.toLocaleString()} right`,
    );
  }
  if (tbs.answered > 0) {
    parts.push(
      `${tbs.answered.toLocaleString()} of ${plural(tbs.total, "simulation")} checked, ${tbs.correct.toLocaleString()} of ${plural(tbs.responses, "response")} right`,
    );
  }
  return parts;
}

/** The page, at the question a practice session was left on. */
const addressOf = ({ path, results }: HistoryEntry): string =>
  results?.at ? `${path}#${results.at}` : path;

function kindName({ kind, path, part }: HistoryEntry): string {
  if (kind === "chapter") return part ?? "Textbook";
  return path.startsWith(SESSION_PATH) ? "Practice session" : "Practice set";
}

export default function HistoryEntries<E extends HistoryEntry>({
  entries,
  who,
  action,
}: {
  entries: E[];
  /** Whose entry it is, for a list of several readers'. */
  who?: (entry: E) => ReactNode;
  action?: (entry: E) => ReactNode;
}): React.JSX.Element {
  const days = useMemo(() => {
    const groups: { label: string; entries: E[] }[] = [];
    for (const entry of entries) {
      const label = dayLabel(entry.viewedAt);
      const last = groups.at(-1);
      if (last && last.label === label) last.entries.push(entry);
      else groups.push({ label, entries: [entry] });
    }
    return groups;
  }, [entries]);
  return (
    <>
      {days.map((day) => (
        <section key={day.label} className={styles.day} aria-label={day.label}>
          <h2 className={styles.dayTitle}>{day.label}</h2>
          <ul className={styles.list}>
            {day.entries.map((entry) => (
              <li key={entry.id} className={styles.entry}>
                <span className={styles.entryTime}>{formatTime(entry.viewedAt)}</span>
                <span className={styles.entryText}>
                  <Link to={addressOf(entry)} className={styles.entryTitle}>
                    {entry.title}
                  </Link>
                  <span className={styles.entryMeta}>
                    {who?.(entry)}
                    {entry.exam ? (
                      <span className={clsx("cpab-code", styles.exam)}>
                        {entry.exam.toUpperCase()}
                      </span>
                    ) : null}
                    <span>{kindName(entry)}</span>
                    {entry.results
                      ? describe(entry.results).map((part) => <span key={part}>{part}</span>)
                      : null}
                  </span>
                </span>
                {action ? action(entry) : <span />}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}

/** How many entries show, and the button for the next ones. */
export function MoreEntries({
  shown,
  total,
  busy,
  onMore,
}: {
  shown: number;
  total: number;
  busy: boolean;
  onMore: () => void;
}): React.JSX.Element {
  const all = plural(total, "entry", "entries");
  return (
    <div className={styles.pager}>
      <span className={styles.count}>
        {shown < total ? `Showing ${shown.toLocaleString()} of ${all}` : all}
      </span>
      {shown < total ? (
        <button type="button" className={styles.button} onClick={onMore} disabled={busy}>
          Show more
        </button>
      ) : null}
    </div>
  );
}
