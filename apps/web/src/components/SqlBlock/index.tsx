import { useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import useBaseUrl from "@docusaurus/useBaseUrl";
import clsx from "clsx";
import { Copy, CornerDownLeft, Database as DatabaseIcon, List, LoaderCircle, Play, RotateCcw, Table2, WandSparkles, X } from "lucide-react";

import InfoTip from "@site/src/components/InfoTip";

import { isStarted, runSql } from "./client";
import { columnNames, databaseOf, seedOf, type Value } from "./databases";
import type { default as EditorType, EditorHandle } from "./Editor";
import type { Grid, NamedGrid, Outcome } from "./engine";
import styles from "./styles.module.css";

type Props = {
  /** The name of its database (databases.ts). */
  db: string;
  code: string;
  /** The code's lines, colored, as plugins/remark-sql.ts wrote them. */
  html: string;
};

/** How long the first run shows that SQLite is starting, at the least, so that
 *  the picture does not flash by; and how long a later one may take before it
 *  shows too. Both in milliseconds. */
const FIRST_WAIT = 600;
const LATER_WAIT = 200;

/** How many of a result's rows come in one after another. The rest follow
 *  together, so that a long result does not keep the reader waiting. */
const ROWS_IN_TURN = 5;

const RESULT = "";

const pause = (ms: number): Promise<void> => new Promise((resolve) => window.setTimeout(resolve, ms));
const rows = (count: number): string => `${count.toLocaleString("en-US")} ${count === 1 ? "row" : "rows"}`;
const listed = (names: string[]): string =>
  names.length < 3 ? names.join(" and ") : `${names.slice(0, -1).join(", ")}, and ${names.at(-1)}`;
const timeOf = (ms: number): string => (ms < 1 ? "under 1 ms" : ms < 1000 ? `${Math.round(ms)} ms` : `${(ms / 1000).toFixed(1)} s`);

/** What a run did, when it gave back no rows. */
function didOf({ changed }: Outcome, made: string[], gone: string[]): string {
  const did = [
    made.length ? `Made ${listed(made)}.` : "",
    gone.length ? `Removed ${listed(gone)}.` : "",
    changed.length ? `Rows changed: ${changed.join(", then ")}.` : "",
  ].filter(Boolean);
  return did.length ? did.join(" ") : "It ran, and has no rows to show.";
}

/** Where there is a mouse and a keyboard, the key that runs the code with Enter. */
function useCommandKey(): string {
  const [key, setKey] = useState("Ctrl");
  useEffect(() => {
    if (/mac|iphone|ipad|ipod/i.test(navigator.platform)) setKey("\u2318");
  }, []);
  return key;
}

/**
 * A query, or any other SQL, that the reader can change and run, from a fence
 * with a database's name (plugins/remark-sql.ts), after Dataslope's SQL block.
 * The tables that it reads are over the code. SQLite runs it, in the reader's
 * own browser, and every run starts from those tables.
 */
export default function SqlBlock({ db, code, html }: Props): ReactNode {
  const database = databaseOf(db)!;
  const logo = useBaseUrl("/img/sql/panda.webp");
  const darkLogo = useBaseUrl("/img/sql/panda-dark.webp");
  const command = useCommandKey();
  const card = useRef<HTMLDivElement>(null);
  const pane = useRef<HTMLDivElement>(null);
  const editor = useRef<EditorHandle>(null);
  const turn = useRef(0);

  /** The tables as they start, with those that the code names first. */
  const before = useMemo<NamedGrid[]>(() => {
    const at = (name: string): number => {
      const found = code.search(new RegExp(`\\b${name}\\b`));
      return found < 0 ? Infinity : found;
    };
    return database.tables
      .map((table) => ({
        name: table.name,
        columns: columnNames(table),
        rows: table.rows,
        total: table.rows.length,
      }))
      .sort((a, b) => (at(a.name) === at(b.name) ? 0 : at(a.name) - at(b.name)));
  }, [database, code]);
  const schema = useMemo(() => Object.fromEntries(before.map(({ name, columns }) => [name, columns])), [before]);

  /** The editor, once the reader is near. Until then, and with no connection to
   *  load it, the code is there to read and to run. */
  const [Editor, setEditor] = useState<typeof EditorType>();
  const [tab, setTab] = useState(before[0]?.name ?? RESULT);
  const [outcome, setOutcome] = useState<Outcome>();
  /** Whether the run has just finished, until the reader picks a tab, so that
   *  its rows come in once and not again each time they go back to them. */
  const [arriving, setArriving] = useState(false);
  const [busy, setBusy] = useState<"starting" | "running">();
  /** The height that the pane keeps, in em, so that nothing under it moves up
   *  when a run brings fewer rows. */
  const [floor, setFloor] = useState(0);
  const [toast, setToast] = useState("");

  const loadEditor = async (): Promise<void> => {
    try {
      const { default: loaded } = await import("./Editor");
      setEditor(() => loaded);
    } catch {
      // The next run tries again.
    }
  };

  useEffect(() => {
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        void loadEditor();
        watcher.disconnect();
      },
      { rootMargin: "600px" },
    );
    watcher.observe(card.current!);
    return () => {
      turn.current += 1; // a run that is still going has nowhere to go
      watcher.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const names = new Set(before.map(({ name }) => name));
  const tables = outcome
    ? [
        ...before.flatMap(({ name }) => outcome.tables.filter((table) => table.name === name)),
        ...outcome.tables.filter(({ name }) => !names.has(name)),
      ]
    : before;
  const rowsBefore = useMemo(
    () => new Map(before.map(({ name, rows }) => [name, new Set(rows.map((row) => JSON.stringify(row)))])),
    [before],
  );
  /** The rows of a table that the run added or changed. */
  const freshIn = ({ name, rows }: NamedGrid): boolean[] =>
    rows.map((row) => Boolean(rowsBefore.get(name) && !rowsBefore.get(name)!.has(JSON.stringify(row))));
  const markOf = (table: NamedGrid): string =>
    !outcome
      ? ""
      : !names.has(table.name)
        ? "new"
        : table.total !== rowsBefore.get(table.name)!.size || freshIn(table).includes(true)
          ? "changed"
          : "";
  const made = tables.filter(({ name }) => !names.has(name)).map(({ name }) => name);
  const gone = outcome ? [...names].filter((name) => !tables.some((table) => table.name === name)) : [];
  // What a run made or changed shows in its own table. Without any of that,
  // there is a tab for the result, the error, or a word on how it went.
  const touched = tables.filter((table) => markOf(table));
  const hasResult = Boolean(outcome && (outcome.result || outcome.error || !touched.length));
  const shown = tables.find(({ name }) => name === tab);

  const keepHeight = (): void => {
    const box = pane.current;
    if (!box) return;
    const now = box.offsetHeight / parseFloat(getComputedStyle(box).fontSize);
    setFloor((height) => Math.max(height, now));
  };

  const run = async (): Promise<void> => {
    if (busy) return;
    const mine = ++turn.current;
    const first = !isStarted();
    if (!Editor) void loadEditor();
    keepHeight();
    if (first) setBusy("starting");
    const slow = first ? undefined : window.setTimeout(() => setBusy("running"), LATER_WAIT);
    let next: Outcome;
    try {
      [next] = await Promise.all([
        runSql(seedOf(database), editor.current?.text() ?? code),
        first ? pause(FIRST_WAIT) : undefined,
      ]);
    } catch (error) {
      next = { statements: 0, changed: [], tables: before, ms: 0, error: (error as Error).message };
    }
    window.clearTimeout(slow);
    if (mine !== turn.current) return;
    setBusy(undefined);
    setOutcome(next);
    setArriving(true);
    const touchedFirst = next.tables.find(
      ({ name, rows: now, total }) =>
        !names.has(name) ||
        total !== rowsBefore.get(name)!.size ||
        now.some((row) => !rowsBefore.get(name)!.has(JSON.stringify(row))),
    );
    setTab(next.result || next.error || !touchedFirst ? RESULT : touchedFirst.name);
  };

  const reset = (): void => {
    turn.current += 1;
    editor.current?.replace(code);
    setBusy(undefined);
    setOutcome(undefined);
    setTab(before[0]?.name ?? RESULT);
    setToast("The code and the tables are as they were.");
  };

  const format = async (): Promise<void> => {
    const text = editor.current?.text() ?? "";
    if (!text.trim()) return;
    try {
      const { format: formatSql } = await import("sql-formatter");
      const neat = formatSql(text, { language: "sqlite", keywordCase: "upper" });
      if (neat === text) setToast("It is already formatted.");
      else {
        editor.current?.replace(neat);
        setToast("The code is formatted.");
      }
    } catch {
      setToast("It cannot be formatted. Look for a typo.");
    }
  };

  const copy = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(editor.current?.text() ?? code);
      setToast("The code is copied.");
    } catch {
      setToast("The browser did not allow the copy.");
    }
  };

  const choose = (name: string): void => {
    keepHeight();
    setArriving(false);
    setTab(name);
  };
  const tabs = [...(hasResult ? [RESULT] : []), ...tables.map(({ name }) => name)];
  const onKey = (event: KeyboardEvent<HTMLDivElement>): void => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const to = (tabs.indexOf(tab) + step + tabs.length) % tabs.length;
    choose(tabs[to]);
    event.currentTarget.querySelectorAll<HTMLElement>("[role=tab]")[to]?.focus();
  };

  const status = busy ? "busy" : outcome?.error ? "error" : outcome ? "ready" : "idle";
  const foot = (grid: Grid, did = ""): string =>
    [
      grid.rows.length < grid.total ? `The first ${rows(grid.rows.length)} of ${grid.total.toLocaleString("en-US")}` : rows(grid.total),
      ...(did ? [] : outcome && grid === outcome.result ? [timeOf(outcome.ms)] : []),
    ].join(", ") + (did ? `. ${did}` : "");

  return (
    <div className={styles.shell} data-sql-block>
      <div ref={card} className={styles.card} role="group" aria-label="SQL to run">
        <div className={styles.header} data-pagefind-ignore="all">
          <span className={styles.badge}>
            <DatabaseIcon aria-hidden /> SQL
          </span>
          <span className={styles.engine}>
            SQLite
            <InfoTip label="About this SQL block" className={styles.info}>
              Change the code and run it as often as you like. It runs in your browser, with SQLite. Every run starts
              from the same tables, so you cannot break anything.
            </InfoTip>
            <span className={styles.dot} data-status={status} aria-hidden />
          </span>
        </div>

        {tabs.length > 0 && (
          <div className={styles.tabs} role="tablist" aria-label="Tables" onKeyDown={onKey} data-pagefind-ignore="all">
            {tabs.map((name) => {
              const table = tables.find((one) => one.name === name);
              const mark = table ? markOf(table) : outcome?.result ? rows(outcome.result.total) : "";
              return (
                <button
                  key={name}
                  type="button"
                  role="tab"
                  aria-selected={name === tab}
                  tabIndex={name === tab ? 0 : -1}
                  className={clsx(styles.tab, !table && styles.resultTab)}
                  onClick={() => choose(name)}
                >
                  {table ? <Table2 aria-hidden /> : outcome?.error ? <X aria-hidden /> : <List aria-hidden />}
                  {table ? name : outcome?.error ? "Error" : "Result"}
                  {mark && <span className={styles.mark}>{mark}</span>}
                </button>
              );
            })}
          </div>
        )}

        <div
          ref={pane}
          className={styles.pane}
          style={floor ? { minHeight: `${floor}em` } : undefined}
          role={tabs.length ? "tabpanel" : undefined}
          aria-live="polite"
          aria-busy={Boolean(busy)}
          data-pagefind-ignore="all"
        >
          {busy ? (
            <div className={styles.boot}>
              <span className={styles.panda}>
                <img src={logo} alt="" width={160} height={152} className={styles.light} />
                <img src={darkLogo} alt="" width={160} height={152} className={styles.dark} />
              </span>
              <div>
                <p className={styles.bootTitle}>{busy === "starting" ? "Starting SQLite" : "Running"}</p>
                <p className={styles.bootNote}>
                  {busy === "starting" ? "This happens once. Later runs are much faster." : "This one takes a little longer."}
                </p>
              </div>
            </div>
          ) : shown ? (
            <ResultGrid
              key={`${turn.current} ${shown.name}`}
              grid={shown}
              label={shown.name}
              fresh={outcome && names.has(shown.name) ? freshIn(shown) : undefined}
              foot={foot(shown, outcome && !outcome.error && markOf(shown) ? didOf(outcome, made, gone) : "")}
            />
          ) : outcome?.error ? (
            <div className={styles.error}>
              <p>{outcome.error}</p>
              {outcome.statements > 0 && (
                <p>
                  {outcome.statements === 1 ? "The statement before it ran." : `The ${outcome.statements} statements before it ran.`}
                </p>
              )}
            </div>
          ) : outcome?.result ? (
            <ResultGrid
              key={turn.current}
              grid={outcome.result}
              label="Result"
              foot={foot(outcome.result)}
              arriving={arriving}
            />
          ) : outcome ? (
            <p className={styles.note}>{didOf(outcome, made, gone)}</p>
          ) : (
            <p className={styles.note}>There are no tables yet. Run the code to make them.</p>
          )}
        </div>

        <div className={styles.editor}>
          {Editor ? (
            <Editor code={code} schema={schema} label="SQL code" handle={editor} onRun={() => void run()} />
          ) : (
            <Code html={html} />
          )}
        </div>

        <div className={styles.bar} data-pagefind-ignore="all">
          <button type="button" className={clsx(styles.run, "cpab-tap")} onClick={() => void run()} disabled={Boolean(busy)}>
            {busy ? <LoaderCircle className={styles.spin} aria-hidden /> : <Play className={styles.play} aria-hidden />}
            {busy ? "Running" : "Run"}
            {!busy && (
              <span className={styles.keys} aria-hidden>
                <kbd>{command}</kbd>
                <kbd>
                  <CornerDownLeft />
                </kbd>
              </span>
            )}
          </button>
          <span className={styles.tools}>
            <button type="button" className="cpab-tap" onClick={reset} aria-label="Reset">
              <RotateCcw aria-hidden /> <span>Reset</span>
            </button>
            <button type="button" className="cpab-tap" onClick={() => void format()} aria-label="Format">
              <WandSparkles aria-hidden /> <span>Format</span>
            </button>
            <button type="button" className="cpab-tap" onClick={() => void copy()} aria-label="Copy the code" title="Copy">
              <Copy aria-hidden />
            </button>
          </span>
          <span className={styles.toast} role="status" data-shown={toast ? "" : undefined}>
            {toast}
          </span>
        </div>
      </div>
    </div>
  );
}

/** The code until the editor is there, at the same size and in the same
 *  colors. It is also what search reads. */
function Code({ html }: { html: string }): ReactNode {
  const lines = html.split("\n");
  return (
    <div className={styles.code}>
      <div className={styles.gutter} aria-hidden data-pagefind-ignore="all">
        {lines.map((_, i) => (
          <div key={i}>{i + 1}</div>
        ))}
      </div>
      <pre>
        <code dangerouslySetInnerHTML={{ __html: html }} />
      </pre>
    </div>
  );
}

const isNumber = (value: Value): boolean => typeof value === "number";

function ResultGrid({
  grid,
  label,
  foot,
  fresh,
  arriving = false,
}: {
  grid: Grid;
  label: string;
  foot: string;
  /** Which rows the run added or changed. */
  fresh?: boolean[];
  /** Whether it came in just now, and shows it by its rows coming in from the
   *  top down. */
  arriving?: boolean;
}): ReactNode {
  const amounts = grid.columns.map((_, i) => {
    const values = grid.rows.map((row) => row[i]).filter((value) => value !== null);
    return values.length > 0 && values.every(isNumber);
  });
  return (
    <div>
      <div className={styles.scroll} tabIndex={0} role="region" aria-label={label}>
        <table className={styles.grid}>
          <thead>
            <tr>
              {grid.columns.map((name, i) => (
                <th key={i} data-amount={amounts[i] || undefined}>
                  {name}
                </th>
              ))}
              <th aria-hidden />
            </tr>
          </thead>
          <tbody className={clsx(arriving && styles.arriving)}>
            {grid.rows.map((row, n) => (
              <tr
                key={n}
                data-fresh={fresh?.[n] || undefined}
                style={arriving ? ({ "--turn": Math.min(n, ROWS_IN_TURN) } as CSSProperties) : undefined}
              >
                {row.map((value, i) => (
                  <td key={i} data-amount={amounts[i] || undefined}>
                    {value === null ? <i>NULL</i> : value}
                  </td>
                ))}
                <td aria-hidden />
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={styles.foot}>{foot}</p>
    </div>
  );
}
