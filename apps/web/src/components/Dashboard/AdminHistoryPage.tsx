import React, { useCallback, useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { useHistory, useLocation } from "@docusaurus/router";
import { Search } from "lucide-react";
import { Reader, ReaderLink } from "./adminActions";
import { request } from "./api";
import HistoryEntries, { KindTabs, MoreEntries } from "./HistoryEntries";
import Shell from "./Shell";
import {
  DASHBOARD_API,
  HISTORY,
  type AdminHistoryList,
  type HistoryKind,
} from "@cpabear/core/account/protocol";
import { Message, styles } from "./shared";
import { EntryBones, SearchBones, Skeleton, TabBones } from "./Skeletons";

// /admin/history: what every reader has read and practiced, newest first, from
// /api/admin/history (worker/admin.ts). The address names one reader's
// (?user=<id>), which the Users page and each entry's name link to, and the
// search box narrows the list to names and emails. It only shows: removing
// entries and pausing are the reader's own.

const SEARCH_DELAY = 300;

export default function AdminHistoryPage(): React.JSX.Element {
  return (
    <Shell
      page="all-history"
      title="Readers' history"
      lead={`The chapters readers opened while signed in and how their practice went, newest first, for the last ${HISTORY.retentionDays} days. A reader who pauses their history is not recorded.`}
      description="What readers have read and practiced, for the book's admins."
      wide
      skeleton={
        <>
          <Skeleton>
            <SearchBones />
            <TabBones widths={["1.25rem", "4rem", "3.5rem"]} />
          </Skeleton>
          <EntryBones label="Loading readers' history" who />
        </>
      }
    >
      <AllHistory />
    </Shell>
  );
}

function AllHistory(): React.JSX.Element {
  const history = useHistory();
  const reader = new URLSearchParams(useLocation().search).get("user") ?? "";
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<HistoryKind | null>(null);
  const [list, setList] = useState<AdminHistoryList | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const seq = useRef(0);

  const load = useCallback(
    async (offset: number) => {
      const id = ++seq.current;
      setLoading(true);
      setError(null);
      const params = new URLSearchParams({ offset: String(offset) });
      if (reader) params.set("user", reader);
      else if (query.trim()) params.set("q", query.trim());
      if (kind) params.set("kind", kind);
      const result = await request<AdminHistoryList>(`${DASHBOARD_API.adminHistory}?${params}`);
      if (id !== seq.current) return;
      if (result.ok) {
        setList((prev) =>
          offset > 0 && prev
            ? { ...result.data, entries: [...prev.entries, ...result.data.entries] }
            : result.data,
        );
      } else setError(result.message);
      setLoading(false);
    },
    [reader, query, kind],
  );

  useEffect(() => {
    const timer = window.setTimeout(() => void load(0), query ? SEARCH_DELAY : 0);
    return () => window.clearTimeout(timer);
  }, [load]);

  const entries = list?.entries ?? [];
  const one = reader ? list?.user : null;
  return (
    <>
      {reader ? (
        <div className={styles.toolbar}>
          {one ? <Reader user={one} /> : null}
          <button
            type="button"
            className={clsx(styles.textButton, styles.textButtonLink, styles.toolbarEnd)}
            onClick={() => history.push("/admin/history")}
          >
            Show every reader
          </button>
        </div>
      ) : (
        <div className={styles.toolbar}>
          <label className={styles.search}>
            <Search size={15} aria-hidden />
            <input
              className={styles.input}
              type="search"
              placeholder="Search by name or email"
              aria-label="Search readers"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
        </div>
      )}
      <KindTabs kind={kind} onChange={setKind} />

      {error ? <Message kind="error">{error}</Message> : null}
      {one?.paused ? <Message kind="info">This reader has paused their history.</Message> : null}
      {reader && list && !list.user ? (
        <Message kind="info">There is no account with this ID. It may have been deleted.</Message>
      ) : null}

      {loading && entries.length === 0 ? (
        <EntryBones label="Loading readers' history" who={!reader} />
      ) : list === null ? null : entries.length === 0 ? (
        <p className={styles.empty}>
          {query.trim() && !reader ? "No entries match your search." : "No entries here."}
        </p>
      ) : (
        <div className={styles.spaced} aria-busy={loading || undefined}>
          <HistoryEntries
            entries={entries}
            who={
              reader
                ? undefined
                : ({ user }) => (
                    <ReaderLink page="history" user={user}>
                      {user.name || user.email}
                    </ReaderLink>
                  )
            }
          />
          <MoreEntries
            shown={entries.length}
            total={list.total}
            busy={loading}
            onMore={() => void load(entries.length)}
          />
        </div>
      )}
    </>
  );
}
