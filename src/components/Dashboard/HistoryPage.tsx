import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { Trash2, X } from "lucide-react";
import { request } from "./api";
import Shell, { PageHeader, useDashboard } from "./Shell";
import {
  DASHBOARD_API,
  HISTORY,
  type HistoryEntry,
  type HistoryKind,
  type HistoryList,
} from "./protocol";
import {
  ConfirmDialog,
  dayLabel,
  formatTime,
  Loading,
  Message,
  plural,
  Spinner,
  styles,
  Switch,
} from "./shared";

// /account/history: the chapters and practice sets the reader opened while
// signed in, newest first and grouped by day, kept for HISTORY.retentionDays
// days and up to HISTORY.maxEntries entries (worker/history.ts records them,
// from src/clientModules/history.ts). The reader can show only chapters or
// only practice sets, remove one entry, clear it all, or pause it.

const FILTERS: { value: HistoryKind | null; label: string }[] = [
  { value: null, label: "All" },
  { value: "chapter", label: "Textbook" },
  { value: "practice", label: "Practice sets" },
];

export default function HistoryPage(): React.JSX.Element {
  return (
    <Shell
      page="history"
      title="History"
      description="The chapters and practice sets you opened on CPA Bear."
    >
      <History />
    </Shell>
  );
}

function History(): React.JSX.Element {
  const { account, reload } = useDashboard();
  const locked = Boolean(account.impersonatedBy);
  const [kind, setKind] = useState<HistoryKind | null>(null);
  const [entries, setEntries] = useState<HistoryEntry[]>([]);
  const [total, setTotal] = useState(0);
  const [paused, setPaused] = useState(account.history.paused);
  const [loading, setLoading] = useState(true);
  const [more, setMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<"pause" | "clear" | null>(null);
  const [clearOpen, setClearOpen] = useState(false);
  const seq = useRef(0);

  const load = useCallback(async (filter: HistoryKind | null, offset: number) => {
    const id = ++seq.current;
    if (offset === 0) setLoading(true);
    else setMore(true);
    setError(null);
    const params = new URLSearchParams({ offset: String(offset) });
    if (filter) params.set("kind", filter);
    const result = await request<HistoryList>(`${DASHBOARD_API.history}?${params}`);
    if (id !== seq.current) return;
    if (result.ok) {
      setEntries((prev) => (offset === 0 ? result.data.entries : [...prev, ...result.data.entries]));
      setTotal(result.data.total);
      setPaused(result.data.paused);
    } else {
      setError(result.message);
    }
    setLoading(false);
    setMore(false);
  }, []);

  useEffect(() => {
    void load(kind, 0);
  }, [kind, load]);

  const days = useMemo(() => {
    const groups: { label: string; entries: HistoryEntry[] }[] = [];
    for (const entry of entries) {
      const label = dayLabel(entry.viewedAt);
      const last = groups.at(-1);
      if (last && last.label === label) last.entries.push(entry);
      else groups.push({ label, entries: [entry] });
    }
    return groups;
  }, [entries]);

  const togglePause = async (next: boolean) => {
    setBusy("pause");
    setError(null);
    const result = await request<{ paused: boolean }>(DASHBOARD_API.historySettings, {
      method: "POST",
      body: { paused: next },
    });
    if (result.ok) {
      setPaused(result.data.paused);
      void reload();
    } else setError(result.message);
    setBusy(null);
  };

  const removeEntry = async (entry: HistoryEntry) => {
    setError(null);
    const result = await request(`${DASHBOARD_API.history}?id=${entry.id}`, { method: "DELETE" });
    if (result.ok) {
      setEntries((prev) => prev.filter((e) => e.id !== entry.id));
      setTotal((t) => Math.max(0, t - 1));
    } else setError(result.message);
  };

  const clearAll = async () => {
    setBusy("clear");
    setError(null);
    const result = await request(DASHBOARD_API.history, { method: "DELETE" });
    if (result.ok) {
      setEntries([]);
      setTotal(0);
      setClearOpen(false);
      void reload();
    } else setError(result.message);
    setBusy(null);
  };

  return (
    <>
      <PageHeader
        title="History"
        lead={`The chapters and practice sets you opened while signed in, newest first. CPA Bear keeps the last ${HISTORY.retentionDays} days, up to ${HISTORY.maxEntries.toLocaleString()} pages, and only you and the book's admins can see it.`}
      />

      <div className={styles.toolbar}>
        <Switch
          checked={!paused}
          onChange={(on) => void togglePause(!on)}
          label="Keep a history"
          disabled={busy !== null || locked}
        />
        <div className={styles.toolbarEnd}>
          <button
            type="button"
            className={clsx(styles.textButton, styles.textButtonDanger)}
            onClick={() => setClearOpen(true)}
            disabled={busy !== null || locked || (total === 0 && kind === null)}
          >
            <Trash2 size={14} aria-hidden />
            Clear history
          </button>
        </div>
      </div>

      {paused ? (
        <Message kind="info">
          Your history is paused. Pages you open are not recorded until you turn it back on.
        </Message>
      ) : null}
      {error ? <Message kind="error">{error}</Message> : null}

      <div className={clsx(styles.tabs, styles.spaced)} role="tablist" aria-label="Show">
        {FILTERS.map((filter) => (
          <button
            key={filter.label}
            type="button"
            role="tab"
            aria-selected={kind === filter.value}
            className={clsx(styles.tab, kind === filter.value && styles.tabCurrent)}
            onClick={() => setKind(filter.value)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {loading ? (
        <Loading />
      ) : entries.length === 0 ? (
        <p className={styles.empty}>
          {kind === null
            ? "Nothing here yet. Chapters and practice sets you open while signed in show up here."
            : kind === "chapter"
              ? "No chapters in your history yet."
              : "No practice sets in your history yet."}
        </p>
      ) : (
        <div className={styles.spaced}>
          {days.map((day) => (
            <section key={day.label} className={styles.day} aria-label={day.label}>
              <h2 className={styles.dayTitle}>{day.label}</h2>
              <ul className={styles.list}>
                {day.entries.map((entry) => (
                  <li key={entry.id} className={styles.entry}>
                    <span className={styles.entryTime}>{formatTime(entry.viewedAt)}</span>
                    <span className={styles.entryText}>
                      <Link to={entry.path} className={styles.entryTitle}>
                        {entry.title}
                      </Link>
                      <span className={styles.entryMeta}>
                        {entry.exam ? (
                          <span className={styles.exam} data-exam={entry.exam}>
                            {entry.exam.toUpperCase()}
                          </span>
                        ) : null}
                        <span>{entry.kind === "practice" ? "Practice set" : (entry.part ?? "Textbook")}</span>
                      </span>
                    </span>
                    {locked ? (
                      <span />
                    ) : (
                      <button
                        type="button"
                        className={styles.iconButton}
                        aria-label={`Remove ${entry.title} from your history`}
                        title="Remove from history"
                        onClick={() => void removeEntry(entry)}
                      >
                        <X size={16} aria-hidden />
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <div className={styles.pager}>
            <span className={styles.count}>
              {entries.length < total
                ? `Showing ${entries.length.toLocaleString()} of ${plural(total, "page")}`
                : plural(total, "page")}
            </span>
            {entries.length < total ? (
              <button
                type="button"
                className={styles.button}
                onClick={() => void load(kind, entries.length)}
                disabled={more}
              >
                {more ? <Spinner /> : null}
                Show more
              </button>
            ) : null}
          </div>
        </div>
      )}

      <ConfirmDialog
        open={clearOpen}
        onOpenChange={setClearOpen}
        title="Clear your reading history?"
        confirmLabel="Clear history"
        onConfirm={() => void clearAll()}
        busy={busy === "clear"}
        danger
      >
        <p>
          This removes every chapter and practice set from your history. It cannot be
          undone. {paused ? "" : "Pages you open from now on are still recorded unless you pause it."}
        </p>
      </ConfirmDialog>
    </>
  );
}
