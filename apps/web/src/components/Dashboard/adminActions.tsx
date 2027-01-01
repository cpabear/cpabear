import React, { useState, type ReactNode } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { Ban, ShieldCheck, Trash2, VenetianMask } from "lucide-react";
import { auth, impersonate } from "./api";
import { isTestEmail, type AdminReader, type AdminUser } from "@cpabear/core/account/protocol";
import {
  Avatar,
  ConfirmDialog,
  formatDate,
  METHOD_NAMES,
  MethodIcon,
  Spinner,
  styles,
  useDialog,
} from "./shared";

// What the admin pages (/admin and /admin/test-users) share: a reader's
// name and email with quiet tags, their sign-in methods as icons, and the
// actions on an account, each through better-auth's admin routes:
// Impersonate (browse the site as them, for an hour or until stopped), Ban
// (signs them out everywhere and blocks sign-in until unbanned), Remove
// (deletes the account and everything tied to it), and Make admin or
// Remove admin. Admins cannot be impersonated, and no admin can ban, remove,
// or demote themselves here.

export function Who({ user, self }: { user: AdminUser; self: boolean }): React.JSX.Element {
  return (
    <Reader user={user}>
      {self ? <span className={styles.tag}>You</span> : null}
      {isTestEmail(user.email) ? <span className={clsx(styles.tag, styles.tagNote)}>Test</span> : null}
      {user.emailVerified ? null : (
        <span className={clsx(styles.tag, styles.tagWarn)}>Unverified</span>
      )}
    </Reader>
  );
}

/** A reader's picture, name, and email, with any tags after the name. */
export function Reader({
  user,
  children,
}: {
  user: AdminReader;
  children?: ReactNode;
}): React.JSX.Element {
  return (
    <div className={styles.who}>
      <Avatar image={user.image} name={user.name || user.email} />
      <div className={styles.whoText}>
        <span className={styles.whoName}>
          <span>{user.name || "No name"}</span>
          {children}
        </span>
        <span className={styles.whoEmail}>{user.email}</span>
      </div>
    </div>
  );
}

/** The admin pages that can show one reader alone, and what each has of theirs. */
const READER_PAGES = {
  history: "History of",
  questions: "Questions to Ask AI from",
  answers: "Practice answers of",
} as const;

/** A link to one reader's page among the admin ones. */
export function ReaderLink({
  user,
  page,
  children,
}: {
  user: AdminReader;
  page: keyof typeof READER_PAGES;
  children: ReactNode;
}): React.JSX.Element {
  return (
    <Link
      to={`/admin/${page}?user=${encodeURIComponent(user.id)}`}
      aria-label={`${READER_PAGES[page]} ${user.name || user.email}`}
    >
      {children}
    </Link>
  );
}

export function Methods({ user }: { user: AdminUser }): React.JSX.Element {
  if (user.methods.length === 0) return <span className={styles.quiet}>None</span>;
  return (
    <span className={styles.methods}>
      {user.methods.map((method) => (
        <span key={method} title={METHOD_NAMES[method]} aria-label={METHOD_NAMES[method]} role="img">
          <MethodIcon method={method} />
        </span>
      ))}
    </span>
  );
}

export function Role({ user }: { user: AdminUser }): React.JSX.Element {
  return user.role === "admin" ? (
    <span className={clsx(styles.role, styles.roleAdmin)}>
      <ShieldCheck size={14} aria-hidden />
      Admin
    </span>
  ) : (
    <span className={styles.role}>User</span>
  );
}

export function Status({ user }: { user: AdminUser }): React.JSX.Element {
  if (!user.banned) return <span className={styles.status}>Active</span>;
  const until = user.banExpires ? ` until ${formatDate(user.banExpires)}` : "";
  return (
    <span
      className={clsx(styles.status, styles.statusBanned)}
      title={user.banReason ? `Reason: ${user.banReason}` : undefined}
    >
      <Ban size={14} aria-hidden />
      Banned{until}
    </span>
  );
}

type Change = { kind: "ban" | "remove" | "role"; user: AdminUser };

/**
 * The actions on a reader's account, and their dialogs. `onChange` gets the
 * reader as they are after a change, or their ID alone once removed.
 */
export function useUserActions({
  selfId,
  onChange,
}: {
  selfId: string;
  onChange: (user: AdminUser | { removed: string }) => void;
}): {
  actions: (user: AdminUser) => React.JSX.Element;
  roleAction: (user: AdminUser) => React.JSX.Element | null;
  dialogs: React.JSX.Element;
  error: string | null;
} {
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [reason, setReason] = useState("");
  const dialog = useDialog<Change>();

  const run = async (user: AdminUser, call: () => Promise<{ ok: boolean; message?: string }>) => {
    setBusyId(user.id);
    setError(null);
    const result = await call();
    setBusyId(null);
    if (!result.ok) setError(result.message ?? "Something went wrong. Try again.");
    return result.ok;
  };

  const doImpersonate = (user: AdminUser) =>
    void run(user, async () => {
      const result = await impersonate(user.id);
      return result.ok ? { ok: true } : { ok: false, message: result.message };
    });

  const unban = (user: AdminUser) =>
    void run(user, () => auth("/admin/unban-user", { userId: user.id })).then((ok) => {
      if (ok) onChange({ ...user, banned: false, banReason: null, banExpires: null });
    });

  const confirm = async () => {
    const change = dialog.item;
    if (!change) return;
    const { user } = change;
    if (change.kind === "ban") {
      const banReason = reason.trim() || undefined;
      const ok = await run(user, () => auth("/admin/ban-user", { userId: user.id, banReason }));
      if (ok) onChange({ ...user, banned: true, banReason: banReason ?? null, banExpires: null });
    } else if (change.kind === "remove") {
      const ok = await run(user, () => auth("/admin/remove-user", { userId: user.id }));
      if (ok) onChange({ removed: user.id });
    } else {
      const role = user.role === "admin" ? "user" : "admin";
      const ok = await run(user, () => auth("/admin/set-role", { userId: user.id, role }));
      if (ok) onChange({ ...user, role });
    }
    dialog.setOpen(false);
  };

  const actions = (user: AdminUser) => {
    const self = user.id === selfId;
    const busy = busyId === user.id;
    if (self) return <span className={clsx(styles.quiet, styles.small)}>Your account</span>;
    return (
      <span className={styles.actions}>
        {busy ? <Spinner /> : null}
        {user.role !== "admin" && !user.banned ? (
          <button
            type="button"
            className={styles.textButton}
            onClick={() => doImpersonate(user)}
            disabled={busyId !== null}
            title="Browse the book as this reader"
          >
            <VenetianMask size={14} aria-hidden />
            Impersonate
          </button>
        ) : null}
        {user.banned ? (
          <button
            type="button"
            className={styles.textButton}
            onClick={() => unban(user)}
            disabled={busyId !== null}
          >
            <ShieldCheck size={14} aria-hidden />
            Unban
          </button>
        ) : (
          <button
            type="button"
            className={styles.textButton}
            onClick={() => {
              setReason("");
              dialog.show({ kind: "ban", user });
            }}
            disabled={busyId !== null}
            title="Sign them out and block sign-in, keeping the account"
          >
            <Ban size={14} aria-hidden />
            Ban
          </button>
        )}
        <button
          type="button"
          className={clsx(styles.textButton, styles.textButtonDanger)}
          onClick={() => dialog.show({ kind: "remove", user })}
          disabled={busyId !== null}
          title="Delete the account"
        >
          <Trash2 size={14} aria-hidden />
          Remove
        </button>
      </span>
    );
  };

  const roleAction = (user: AdminUser) =>
    user.id === selfId ? null : (
      <button
        type="button"
        className={styles.textButton}
        onClick={() => dialog.show({ kind: "role", user })}
        disabled={busyId !== null}
      >
        {user.role === "admin" ? "Remove admin" : "Make admin"}
      </button>
    );

  const change = dialog.item;
  const name = change ? change.user.name || change.user.email : "";
  const copy =
    change?.kind === "ban"
      ? {
          title: `Ban ${name}?`,
          confirm: "Ban",
          danger: true,
          body: (
            <>
              <p>
                They are signed out everywhere and cannot sign in until you unban them. Their
                account and history stay. A session already open may last up to five more
                minutes.
              </p>
              <label className={styles.field}>
                <span className={styles.label}>
                  Reason <span className={styles.labelNote}>(optional, for admins only)</span>
                </span>
                <input
                  className={styles.input}
                  value={reason}
                  maxLength={200}
                  onChange={(event) => setReason(event.target.value)}
                />
              </label>
            </>
          ),
        }
      : change?.kind === "remove"
        ? {
            title: `Remove ${name}?`,
            confirm: "Remove account",
            danger: true,
            body: (
              <p>
                This deletes {change.user.email} and everything tied to it: sign-in methods,
                sessions, Ask AI chats and ratings, question counts, and reading history. It
                cannot be undone, and the email address can sign up again.
              </p>
            ),
          }
        : change?.kind === "role"
          ? change.user.role === "admin"
            ? {
                title: `Remove ${name}'s admin access?`,
                confirm: "Remove admin",
                danger: false,
                body: (
                  <p>
                    They lose the admin pages and Ask AI's unlimited questions. If their
                    email is in the ADMIN_EMAILS secret, they become an admin again the next
                    time they sign in, so take it off that list too.
                  </p>
                ),
              }
            : {
                title: `Make ${name} an admin?`,
                confirm: "Make admin",
                danger: true,
                body: (
                  <p>
                    They can see every reader's account, impersonate, ban, and remove readers,
                    make other admins, and ask Ask AI without a daily limit.
                  </p>
                ),
              }
          : null;

  const dialogs = (
    <ConfirmDialog
      open={dialog.open}
      onOpenChange={dialog.setOpen}
      title={copy?.title ?? ""}
      confirmLabel={copy?.confirm ?? ""}
      danger={copy?.danger}
      busy={change !== null && busyId === change.user.id}
      onConfirm={() => void confirm()}
    >
      {change ? (
        <>
          <Who user={change.user} self={change.user.id === selfId} />
          {copy?.body}
        </>
      ) : null}
    </ConfirmDialog>
  );

  return { actions, roleAction, dialogs, error };
}
