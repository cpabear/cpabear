import React, { useCallback, useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { Trash2, X } from "lucide-react";
import { request } from "./api";
import HistoryEntries, { KindTabs, MoreEntries } from "./HistoryEntries";
import Shell, { useDashboard } from "./Shell";
import {
  DASHBOARD_API,
  HISTORY,
  type HistoryEntry,
  type HistoryKind,
  type HistoryList,
} from "@cpabear/core/account/protocol";
import {
  ConfirmDialog,
  Message,
  styles,
  Switch,
} from "./shared";
import { Bone, EntryBones, Skeleton, TabBones } from "./Skeletons";

// /account/history: the chapters the reader opened while signed in and the
// practice they did, newest first and grouped by day, kept for
// HISTORY.retentionDays days and up to HISTORY.maxEntries entries
// (worker/history.ts records them, from src/clientModules/history.ts and
// src/components/Practice/record.ts). The reader can show only one kind,
// remove an entry, clear it all, or pause it.

export default function HistoryPage(): React.JSX.Element {
  return (
    <Shell
      page="history"
      title="History"
      lead={`The chapters you opened while signed in and how your practice went, newest first. CPA Bear keeps the last ${HISTORY.retentionDays} days, up to ${HISTORY.maxEntries.toLocaleString()} entries, and only you and the book's admins can see it.`}
      description="The chapters you read and the questions you practiced on CPA Bear."
      skeleton={
        <>
          <Skeleton>
            <div className={styles.toolbar}>
              <Bone width="9.5rem" height="1.5rem" />
            </div>
            <div className={styles.spaced}>
              <TabBones widths={["1.25rem", "4rem", "3.5rem"]} />
            </div>
          </Skeleton>
          <EntryBones label="Loading your history" />
        </>
      }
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
          Your history is paused. Chapters and practice are not recorded until you turn it back on.
        </Message>
      ) : null}
      {error ? <Message kind="error">{error}</Message> : null}

      <div className={styles.spaced}>
        <KindTabs kind={kind} onChange={setKind} />
      </div>

      {loading ? (
        <EntryBones label="Loading your history" />
      ) : entries.length === 0 ? (
        <p className={styles.empty}>
          {kind === null
            ? "Nothing here yet. Chapters you open and questions you practice while signed in show up here."
            : kind === "chapter"
              ? "No chapters in your history yet."
              : "No practice in your history yet."}
        </p>
      ) : (
        <div className={styles.spaced}>
          <HistoryEntries
            entries={entries}
            action={
              locked
                ? undefined
                : (entry) => (
                    <button
                      type="button"
                      className={styles.iconButton}
                      aria-label={`Remove ${entry.title} from your history`}
                      title="Remove from history"
                      onClick={() => void removeEntry(entry)}
                    >
                      <X size={16} aria-hidden />
                    </button>
                  )
            }
          />
          <MoreEntries
            shown={entries.length}
            total={total}
            busy={more}
            onMore={() => void load(kind, entries.length)}
          />
        </div>
      )}

      <ConfirmDialog
        open={clearOpen}
        onOpenChange={setClearOpen}
        title="Clear your history?"
        confirmLabel="Clear history"
        onConfirm={() => void clearAll()}
        busy={busy === "clear"}
        danger
      >
        <p>
          This removes every chapter and all of your practice from your history. It cannot be
          undone. {paused ? "" : "What you do from now on is still recorded unless you pause it."}
        </p>
      </ConfirmDialog>
    </>
  );
}
