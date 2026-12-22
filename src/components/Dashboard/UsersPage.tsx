import React, { useCallback, useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { RefreshCw, Search } from "lucide-react";
import { request } from "./api";
import { Methods, Role, Status, useUserActions, Who } from "./adminActions";
import Shell, { PageHeader, useDashboard } from "./Shell";
import {
  ADMIN_PAGE_SIZE,
  DASHBOARD_API,
  type AdminFilter,
  type AdminUser,
  type AdminUserList,
} from "./protocol";
import { formatDate, Loading, Message, plural, styles, timeAgo } from "./shared";

// /admin: every reader's account, after Dataslope's admin Users page, but
// on the page itself rather than in a card. Search by name or email, show
// all accounts, admins, banned accounts, or test accounts, and act on one:
// impersonate, ban or unban, remove, or change its role. The list comes
// from /api/admin/users (worker/admin.ts), 25 to a page.

const FILTERS: { value: AdminFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "admins", label: "Admins" },
  { value: "banned", label: "Banned" },
  { value: "test", label: "Test" },
];

const SEARCH_DELAY = 300;

export default function UsersPage(): React.JSX.Element {
  return (
    <Shell page="users" title="Users" description="Readers' accounts, for the book's admins." wide>
      <Users />
    </Shell>
  );
}

function Users(): React.JSX.Element {
  const { account } = useDashboard();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<AdminFilter>("all");
  const [page, setPage] = useState(0);
  const [list, setList] = useState<AdminUserList | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const seq = useRef(0);

  const load = useCallback(async (q: string, f: AdminFilter, p: number) => {
    const id = ++seq.current;
    setLoading(true);
    setError(null);
    const params = new URLSearchParams({ q, filter: f, page: String(p) });
    const result = await request<AdminUserList>(`${DASHBOARD_API.adminUsers}?${params}`);
    if (id !== seq.current) return;
    if (result.ok) {
      const pages = Math.max(1, Math.ceil(result.data.total / ADMIN_PAGE_SIZE));
      // Removing the last row of the last page leaves the page past the end.
      if (p > 0 && p >= pages) {
        setPage(pages - 1);
        return;
      }
      setList(result.data);
    } else setError(result.message);
    setLoading(false);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => void load(query.trim(), filter, page), query ? SEARCH_DELAY : 0);
    return () => window.clearTimeout(timer);
  }, [query, filter, page, load]);

  const { actions, roleAction, dialogs, error: actionError } = useUserActions({
    selfId: account.user.id,
    onChange: (change) => {
      if ("removed" in change) {
        void load(query.trim(), filter, page);
        return;
      }
      setList((prev) =>
        prev ? { ...prev, users: prev.users.map((u) => (u.id === change.id ? change : u)) } : prev,
      );
    },
  });

  const total = list?.total ?? 0;
  const pages = Math.max(1, Math.ceil(total / ADMIN_PAGE_SIZE));
  const users = list?.users ?? [];
  const first = page * ADMIN_PAGE_SIZE + 1;
  const last = page * ADMIN_PAGE_SIZE + users.length;
  const counted =
    query.trim() || filter !== "all" ? plural(total, "match", "matches") : plural(total, "account");
  const countText =
    total > ADMIN_PAGE_SIZE ? `${first.toLocaleString()} to ${last.toLocaleString()} of ${counted}` : counted;

  return (
    <>
      <PageHeader
        title="Users"
        lead="Every reader's account: how they sign in, when they were last here, and how much they use Ask AI. Impersonate a reader to see the book as they do, ban an account to block sign-in while keeping it, or remove it for good."
      />

      <div className={styles.toolbar}>
        <label className={styles.search}>
          <Search size={15} aria-hidden />
          <input
            className={styles.input}
            type="search"
            placeholder="Search by name or email"
            aria-label="Search users"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(0);
            }}
          />
        </label>
        <button
          type="button"
          className={styles.iconButton}
          aria-label="Refresh"
          title="Refresh"
          onClick={() => void load(query.trim(), filter, page)}
          disabled={loading}
        >
          <RefreshCw size={16} className={loading ? styles.spin : undefined} aria-hidden />
        </button>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.tabs} role="tablist" aria-label="Show">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              role="tab"
              aria-selected={filter === f.value}
              className={clsx(styles.tab, filter === f.value && styles.tabCurrent)}
              onClick={() => {
                setFilter(f.value);
                setPage(0);
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
        <span className={clsx(styles.count, styles.toolbarEnd)}>{list ? countText : null}</span>
      </div>

      {error ? <Message kind="error">{error}</Message> : null}
      {actionError ? <Message kind="error">{actionError}</Message> : null}

      {list === null && loading ? (
        <Loading />
      ) : users.length === 0 ? (
        <p className={styles.empty}>
          {query.trim() ? "No accounts match your search." : "No accounts here."}
        </p>
      ) : (
        <div aria-busy={loading || undefined}>
          <div className={clsx(styles.tableWrap, styles.desktopOnly)}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">User</th>
                  <th scope="col">Sign-in</th>
                  <th scope="col">Role</th>
                  <th scope="col">Status</th>
                  <th scope="col">Joined</th>
                  <th scope="col">Last active</th>
                  <th scope="col" className={styles.alignRight}>
                    Ask AI
                  </th>
                  <th scope="col" className={styles.alignRight}>
                    <span className={styles.srOnly}>Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>
                      <Who user={user} self={user.id === account.user.id} />
                    </td>
                    <td>
                      <Methods user={user} />
                    </td>
                    <td>
                      <Role user={user} />
                      <div>{roleAction(user)}</div>
                    </td>
                    <td>
                      <Status user={user} />
                    </td>
                    <td className={clsx(styles.nowrap, styles.quiet)}>{formatDate(user.createdAt)}</td>
                    <td className={clsx(styles.nowrap, styles.quiet)}>{timeAgo(user.lastActiveAt)}</td>
                    <td className={clsx(styles.alignRight, styles.numeric)}>
                      {user.questions.toLocaleString()}
                    </td>
                    <td className={styles.alignRight}>{actions(user)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className={clsx(styles.phoneList, styles.phoneOnly)}>
            {users.map((user) => (
              <li key={user.id} className={styles.phoneRow}>
                <Who user={user} self={user.id === account.user.id} />
                <span className={styles.phoneMeta}>
                  <Methods user={user} />
                  <Role user={user} />
                  <Status user={user} />
                  <span>Joined {formatDate(user.createdAt)}</span>
                  <span>
                    {user.lastActiveAt
                      ? `Active ${timeAgo(user.lastActiveAt).toLowerCase()}`
                      : "Not active yet"}
                  </span>
                  <span>{plural(user.questions, "question")}</span>
                </span>
                <span className={styles.actions}>
                  {actions(user)}
                  {roleAction(user)}
                </span>
              </li>
            ))}
          </ul>

          {pages > 1 ? (
            <nav className={styles.pager} aria-label="Pages of accounts">
              <span className={styles.count}>
                Page {page + 1} of {pages}
              </span>
              <span className={styles.pagerButtons}>
                <button
                  type="button"
                  className={styles.button}
                  disabled={page === 0 || loading}
                  onClick={() => setPage((p) => p - 1)}
                >
                  Previous
                </button>
                <button
                  type="button"
                  className={styles.button}
                  disabled={page >= pages - 1 || loading}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next
                </button>
              </span>
            </nav>
          ) : null}
        </div>
      )}

      <p className={styles.footnote}>
        <strong>Ban</strong> signs the reader out everywhere and blocks sign-in until you
        unban them; the account and its history stay. <strong>Remove</strong> deletes the
        account and everything tied to it, and frees the email address to sign up again.{" "}
        <strong>Impersonate</strong> lets you browse the book as the reader for up to an
        hour, without recording their history or changing their account; stop from the bar
        at the foot of the window. A reader's own pages can take up to five minutes to show a
        change to their role or plan. <strong>Last active</strong> is their latest sign-in,
        session refresh, or page in their history.
      </p>

      {dialogs}
    </>
  );
}
