import React, { useCallback, useEffect, useState } from "react";
import clsx from "clsx";
import { Check, Copy, FlaskConical, RefreshCw, Trash2 } from "lucide-react";
import { auth, request } from "./api";
import { Status, useUserActions, Who } from "./adminActions";
import Shell, { useDashboard } from "./Shell";
import {
  DASHBOARD_API,
  TEST_EMAIL_DOMAIN,
  type AdminUser,
  type AdminUserList,
} from "@cpabear/core/account/protocol";
import {
  ConfirmDialog,
  formatDate,
  Message,
  plural,
  Spinner,
  styles,
  timeAgo,
} from "./shared";
import { Bone, rowsOf, Skeleton, vary, WhoBones } from "./Skeletons";

// /admin/test-users: make accounts for trying the book as a reader would,
// after Dataslope's test users page. Each lives on the reserved domain
// cpabear.test, which can never receive mail, so it is created with its
// email already verified, through better-auth's admin create-user route.
// Sign in as one with its email and password where password sign-in is on,
// or impersonate it from here or the Users page. The list below shows the
// test accounts that exist, to impersonate or remove.

const MAX_AT_ONCE = 10;

type Created = { name: string; email: string; password: string };

export default function TestUsersPage(): React.JSX.Element {
  return (
    <Shell
      page="test-users"
      title="Test users"
      lead={
        <>
          Make accounts to try the book as a reader would. Each uses an address at{" "}
          <span className={styles.mono}>{TEST_EMAIL_DOMAIN}</span>, a domain reserved for
          testing that can never receive mail, so its email starts out verified.
        </>
      }
      description="Make test accounts for trying the book as a reader."
      wide
      skeleton={
        <>
          <Skeleton>
            <div className={styles.section}>
              <div className={styles.sectionHead}>
                <h2 className={styles.sectionTitle}>Make test users</h2>
              </div>
              <p className={styles.sectionLead}>
                {["14rem", "15rem", "13rem"].map((width) => (
                  <React.Fragment key={width}>
                    <Bone width={width} />{" "}
                  </React.Fragment>
                ))}
              </p>
              <div className={clsx(styles.form, styles.spaced)}>
                {["How many", "Email", "Password"].map((label, i) => (
                  <span key={label} className={clsx(styles.field, i > 0 && styles.fieldGrow)}>
                    <span className={styles.label}>{label}</span>
                    <Bone width={i > 0 ? "100%" : "5rem"} height="2.125rem" />
                  </span>
                ))}
              </div>
            </div>
          </Skeleton>
          <div className={styles.section}>
            <div className={styles.sectionHead}>
              <h2 className={styles.sectionTitle}>Test users</h2>
              <Bone width="2rem" height="2rem" />
            </div>
            <TestUserBones />
          </div>
        </>
      }
    >
      <TestUsers />
    </Shell>
  );
}

function TestUserBones(): React.JSX.Element {
  return (
    <Skeleton label="Loading the test users">
      <div className={styles.list}>
        {rowsOf(4).map((row) => (
          <div key={row} className={styles.item}>
            <div className={styles.itemText}>
              <WhoBones row={row} />
              <span className={clsx(styles.itemMeta, styles.whoMeta)}>
                <Bone width={vary(row, "16rem", "14rem")} />
              </span>
            </div>
            <span className={styles.itemActions}>
              <Bone width="5.5rem" />
              <Bone width="2.5rem" />
              <Bone width="4rem" />
            </span>
          </div>
        ))}
      </div>
    </Skeleton>
  );
}

/** A short random tag for names and emails: lowercase letters and digits. */
function randomTag(length: number): string {
  const alphabet = "abcdefghjkmnpqrstuvwxyz23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(length));
  return Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
}

function randomPassword(): string {
  return `${randomTag(4)}-${randomTag(4)}-${randomTag(4)}`;
}

function TestUsers(): React.JSX.Element {
  const { account } = useDashboard();
  const [count, setCount] = useState(1);
  const [prefix, setPrefix] = useState("");
  const [password, setPassword] = useState("");
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);
  const [created, setCreated] = useState<Created[]>([]);
  const [copied, setCopied] = useState(false);

  const [users, setUsers] = useState<AdminUser[] | null>(null);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [listError, setListError] = useState<string | null>(null);
  const [removeAll, setRemoveAll] = useState(false);
  const [removing, setRemoving] = useState<{ done: number; of: number } | null>(null);

  // The password is random, so make it in the browser after the page loads,
  // not during the build.
  useEffect(() => setPassword(randomPassword()), []);

  const load = useCallback(async () => {
    setLoading(true);
    setListError(null);
    const params = new URLSearchParams({ filter: "test", page: "0" });
    const result = await request<AdminUserList>(`${DASHBOARD_API.adminUsers}?${params}`);
    if (result.ok) {
      setUsers(result.data.users);
      setTotal(result.data.total);
    } else setListError(result.message);
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const { actions, dialogs, error: actionError } = useUserActions({
    selfId: account.user.id,
    onChange: (change) => {
      if ("removed" in change) {
        setUsers((prev) => prev?.filter((u) => u.id !== change.removed) ?? prev);
        setTotal((t) => Math.max(0, t - 1));
        return;
      }
      setUsers((prev) => prev?.map((u) => (u.id === change.id ? change : u)) ?? prev);
    },
  });

  const slug = prefix.trim().toLowerCase();
  const prefixValid = slug === "" || /^[a-z0-9][a-z0-9._-]{0,39}$/.test(slug);
  const passwordValid = password.length >= 8 && password.length <= 128;

  const create = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!prefixValid || !passwordValid) return;
    setCreating(true);
    setCreateError(null);
    setCopied(false);
    const made: Created[] = [];
    const how = Math.min(MAX_AT_ONCE, Math.max(1, count));
    for (let i = 0; i < how; i++) {
      const tag = randomTag(6);
      const local = how === 1 && slug ? slug : slug ? `${slug}-${tag}` : `reader-${tag}`;
      const email = `${local}@${TEST_EMAIL_DOMAIN}`;
      const name = `Test User ${how === 1 && slug ? slug : tag}`;
      const result = await auth("/admin/create-user", {
        email,
        password,
        name,
        data: { emailVerified: true },
      });
      if (!result.ok) {
        setCreateError(
          made.length > 0
            ? `Made ${plural(made.length, "account")}, then stopped: ${result.message}`
            : result.message,
        );
        break;
      }
      made.push({ name, email, password });
    }
    setCreated(made);
    setCreating(false);
    if (made.length > 0) {
      setPrefix("");
      setPassword(randomPassword());
      void load();
    }
  };

  const credentials = created
    .map((c) => `${c.email}  ${c.password}`)
    .join("\n");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(credentials);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const removable = (users ?? []).filter((u) => u.id !== account.user.id);

  const removeEveryTestUser = async () => {
    const list = removable;
    setRemoving({ done: 0, of: list.length });
    let failed: string | null = null;
    for (const [i, user] of list.entries()) {
      const result = await auth("/admin/remove-user", { userId: user.id });
      if (!result.ok) {
        failed = result.message;
        break;
      }
      setRemoving({ done: i + 1, of: list.length });
    }
    setRemoving(null);
    setRemoveAll(false);
    if (failed) setListError(failed);
    void load();
  };

  return (
    <>
      <section className={styles.section} aria-labelledby="create-test-users">
        <div className={styles.sectionHead}>
          <h2 id="create-test-users" className={styles.sectionTitle}>
            Make test users
          </h2>
        </div>
        {account.password ? (
          <p className={styles.sectionLead}>
            Sign in as one in another browser or a private window with its email and password,
            or impersonate it from the list below.
          </p>
        ) : (
          <Message kind="info">
            Email and password sign-in is off on this site, so test users cannot sign in
            themselves. Impersonate them from the list below instead.
          </Message>
        )}

        <form className={clsx(styles.form, styles.spaced)} onSubmit={create}>
          <label className={styles.field}>
            <span className={styles.label}>How many</span>
            <input
              className={clsx(styles.input, styles.inputNumber)}
              type="number"
              min={1}
              max={MAX_AT_ONCE}
              value={count}
              onChange={(event) => setCount(Number(event.target.value) || 1)}
            />
          </label>
          <label className={clsx(styles.field, styles.fieldGrow)}>
            <span className={styles.label}>
              Email <span className={styles.labelNote}>(optional)</span>
            </span>
            <span className={styles.inputAffix}>
              <input
                className={styles.input}
                value={prefix}
                placeholder={count > 1 ? "reader (each gets a random ending)" : "reader-abc123"}
                maxLength={40}
                spellCheck={false}
                autoCapitalize="off"
                aria-invalid={!prefixValid || undefined}
                onChange={(event) => setPrefix(event.target.value)}
              />
              <span>@{TEST_EMAIL_DOMAIN}</span>
            </span>
          </label>
          <label className={clsx(styles.field, styles.fieldGrow)}>
            <span className={styles.label}>
              Password <span className={styles.labelNote}>(the same for each)</span>
            </span>
            <input
              className={clsx(styles.input, styles.mono)}
              value={password}
              minLength={8}
              maxLength={128}
              spellCheck={false}
              autoCapitalize="off"
              autoComplete="off"
              aria-invalid={!passwordValid || undefined}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>
          <button
            type="submit"
            className={styles.buttonPrimary}
            disabled={creating || !prefixValid || !passwordValid}
          >
            {creating ? <Spinner /> : <FlaskConical size={15} aria-hidden />}
            {count > 1 ? `Make ${count} users` : "Make user"}
          </button>
        </form>
        {!prefixValid ? (
          <Message kind="error">
            Start the email with a letter or digit, and use only letters, digits, periods,
            hyphens, and underscores.
          </Message>
        ) : null}
        {!passwordValid && password ? (
          <Message kind="error">Use a password of 8 to 128 characters.</Message>
        ) : null}
        {createError ? <Message kind="error">{createError}</Message> : null}

        {created.length > 0 ? (
          <div className={styles.credentials}>
            <div className={styles.credentialsHead}>
              <span>
                Made {plural(created.length, "test user")}. Copy the password now: this page
                does not show it again.
              </span>
              <button type="button" className={styles.textButton} onClick={() => void copy()}>
                {copied ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <pre>{credentials}</pre>
          </div>
        ) : null}
      </section>

      <section className={styles.section} aria-labelledby="existing-test-users">
        <div className={styles.sectionHead}>
          <h2 id="existing-test-users" className={styles.sectionTitle}>
            Test users
          </h2>
          <span className={clsx(styles.toolbarEnd, styles.actions)}>
            <button
              type="button"
              className={styles.iconButton}
              aria-label="Refresh"
              title="Refresh"
              disabled={loading}
              onClick={() => void load()}
            >
              <RefreshCw size={16} className={loading ? styles.spin : undefined} aria-hidden />
            </button>
            {removable.length > 0 ? (
              <button
                type="button"
                className={clsx(styles.textButton, styles.textButtonDanger)}
                onClick={() => setRemoveAll(true)}
                disabled={removing !== null}
              >
                <Trash2 size={14} aria-hidden />
                Remove all
              </button>
            ) : null}
          </span>
        </div>

        {listError ? <Message kind="error">{listError}</Message> : null}
        {actionError ? <Message kind="error">{actionError}</Message> : null}

        {users === null ? (
          loading ? (
            <TestUserBones />
          ) : null
        ) : users.length === 0 ? (
          <p className={styles.empty}>No test users yet.</p>
        ) : (
          <>
            <ul className={styles.list}>
              {users.map((user) => (
                <li key={user.id} className={styles.item}>
                  <div className={styles.itemText}>
                    <Who user={user} self={user.id === account.user.id} />
                    <span className={clsx(styles.itemMeta, styles.whoMeta)}>
                      {user.banned ? (
                        <>
                          <Status user={user} />
                          {" "}
                        </>
                      ) : null}
                      Made {formatDate(user.createdAt)},{" "}
                      {user.lastActiveAt
                        ? `active ${timeAgo(user.lastActiveAt).toLowerCase()}`
                        : "not active yet"}
                      , {plural(user.history, "page")} in history
                    </span>
                  </div>
                  <span className={styles.itemActions}>{actions(user)}</span>
                </li>
              ))}
            </ul>
            {total > users.length ? (
              <p className={styles.footnote}>
                Showing the newest {users.length} of {total}. Remove all removes these, then
                shows the next.
              </p>
            ) : null}
          </>
        )}
      </section>

      <ConfirmDialog
        open={removeAll}
        onOpenChange={(open) => {
          if (!removing) setRemoveAll(open);
        }}
        title={`Remove ${plural(removable.length, "test user")}?`}
        confirmLabel={removing ? `Removing ${removing.done} of ${removing.of}` : "Remove all"}
        danger
        busy={removing !== null}
        onConfirm={() => void removeEveryTestUser()}
      >
        <p>
          This deletes every test account listed here, with its sessions, Ask AI chats, and
          reading history. Readers' own accounts are not touched.
        </p>
      </ConfirmDialog>

      {dialogs}
    </>
  );
}
