import React, { useEffect, useState } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { ArrowRight, LogOut, Mail, Trash2 } from "lucide-react";
import { forgetChats, signOut } from "@site/src/components/AskAI/store";
import type { Provider } from "@cpabear/core/ask-ai/protocol";
import { auth } from "./api";
import Shell, { useDashboard } from "./Shell";
import { HISTORY, type AccountInfo, type SignInMethod } from "@cpabear/core/account/protocol";
import {
  Avatar,
  formatDate,
  Message,
  METHOD_NAMES,
  MethodIcon,
  plural,
  Spinner,
  styles,
} from "./shared";
import { Bone, rowsOf, Skeleton, vary } from "./Skeletons";

// /account: the signed-in reader's account, after Dataslope's account page.
// Who they are, their plan, whether their email is verified, their Ask AI
// questions and reading history, the ways they sign in (Google, GitHub, and
// an email and password), with Connect and Disconnect, and Delete account.

/** What better-auth's error codes on the address (after connecting Google
 *  or GitHub) mean. */
const LINK_ERRORS: Record<string, string> = {
  email_does_not_match:
    "That account uses a different email address. Connect one with the same email as this account.",
  account_already_linked_to_different_user:
    "That account is already connected to another CPA Bear account.",
  unable_to_link_account: "That account could not be connected. Try again.",
  access_denied: "Connecting was cancelled.",
};

const METHODS_LEAD =
  "Connect Google or GitHub to sign in with one click. Each must use the same email as this account. Disconnecting one does not delete your account.";

export default function AccountPage(): React.JSX.Element {
  return (
    <Shell
      page="account"
      title="Account"
      lead="Your sign-in details, membership, and history."
      description="Your CPA Bear account: plan, sign-in methods, and history."
      skeleton={<AccountBones />}
    >
      <Account />
    </Shell>
  );
}

function AccountBones(): React.JSX.Element {
  return (
    <Skeleton label="Loading your account">
      <div className={styles.profile}>
        <Bone width="3.5rem" height="3.5rem" round />
        <div className={styles.profileText}>
          <span className={styles.profileName}>
            <Bone width="9rem" />
          </span>
          <span className={styles.profileEmail}>
            <Bone width="13rem" />
          </span>
        </div>
        <Bone width="6.25rem" height="2.25rem" />
      </div>
      <dl className={styles.rows}>
        {["Plan", "Email", "Ask AI today", "History", "Member since"].map((label, row) => (
          <div key={label} className={styles.row}>
            <dt className={styles.rowLabel}>{label}</dt>
            <dd className={styles.rowValue}>
              <Bone width={vary(row, "3rem", "4.5rem", "11rem", "13rem", "6rem")} />
            </dd>
          </div>
        ))}
      </dl>
      <div className={styles.section}>
        <div className={styles.sectionHead}>
          <div>
            <h2 className={styles.sectionTitle}>Sign-in methods</h2>
            <p className={styles.sectionLead}>{METHODS_LEAD}</p>
          </div>
        </div>
        <div className={styles.list}>
          {rowsOf(3).map((row) => (
            <div key={row} className={styles.item}>
              <span className={styles.itemIcon}>
                <Bone width="1.125rem" height="1.125rem" round />
              </span>
              <span className={styles.itemText}>
                <span className={styles.itemTitle}>
                  <Bone width={vary(row, "4rem", "4.5rem", "9rem")} />
                </span>
                <span className={styles.itemMeta}>
                  <Bone width="9rem" />
                </span>
              </span>
              <Bone width="6rem" height="2.25rem" />
            </div>
          ))}
        </div>
      </div>
    </Skeleton>
  );
}

function Account(): React.JSX.Element {
  const { account } = useDashboard();
  const { user } = account;
  const [notice, setNotice] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [signingOut, setSigningOut] = useState(false);

  // Coming back from Google or GitHub: ?connected=<provider> or ?error=.
  useEffect(() => {
    const url = new URL(window.location.href);
    const connected = url.searchParams.get("connected");
    const error = url.searchParams.get("error");
    if (connected === "google" || connected === "github") {
      setNotice({ kind: "ok", text: `${METHOD_NAMES[connected]} is connected.` });
    } else if (error) {
      setNotice({
        kind: "error",
        text: LINK_ERRORS[error] ?? "Something went wrong. Try again.",
      });
    }
    if (connected || error) {
      url.searchParams.delete("connected");
      url.searchParams.delete("error");
      url.searchParams.delete("error_description");
      window.history.replaceState(window.history.state, "", `${url.pathname}${url.search}${url.hash}`);
    }
  }, []);

  return (
    <>
      <div className={styles.profile}>
        <Avatar image={user.image} name={user.name || user.email} large />
        <div className={styles.profileText}>
          <span className={styles.profileName}>{user.name || user.email}</span>
          <span className={styles.profileEmail}>{user.email}</span>
        </div>
        {account.impersonatedBy ? null : (
          <button
            type="button"
            className={styles.button}
            disabled={signingOut}
            onClick={async () => {
              setSigningOut(true);
              await signOut();
              window.location.assign("/");
            }}
          >
            {signingOut ? <Spinner /> : <LogOut size={15} aria-hidden />}
            Sign out
          </button>
        )}
      </div>

      {notice ? <Message kind={notice.kind}>{notice.text}</Message> : null}

      <Details account={account} />
      <SignInMethods account={account} />
      <DeleteAccount account={account} />
    </>
  );
}

function Details({ account }: { account: AccountInfo }): React.JSX.Element {
  const { user, askAi, history } = account;
  const [sending, setSending] = useState<"idle" | "busy" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  const sendVerification = async () => {
    setSending("busy");
    setError(null);
    const result = await auth("/send-verification-email", {
      email: user.email,
      callbackURL: "/account",
    });
    if (result.ok) setSending("sent");
    else {
      setError(result.message);
      setSending("idle");
    }
  };

  return (
    <>
      <dl className={styles.rows}>
        <div className={styles.row}>
          <dt className={styles.rowLabel}>Plan</dt>
          <dd className={styles.rowValue}>{user.planName}</dd>
        </div>
        {user.admin ? (
          <div className={styles.row}>
            <dt className={styles.rowLabel}>Role</dt>
            <dd className={styles.rowValue}>Admin</dd>
          </div>
        ) : null}
        <div className={styles.row}>
          <dt className={styles.rowLabel}>Email</dt>
          <dd className={styles.rowValue}>
            {user.emailVerified ? (
              <span className={styles.yes}>Verified</span>
            ) : (
              <>
                <span className={styles.no}>Not verified</span>
                {account.password && !account.impersonatedBy ? (
                  sending === "sent" ? (
                    <span className={clsx(styles.quiet, styles.small)}>
                      Check your email for the link.
                    </span>
                  ) : (
                    <button
                      type="button"
                      className={clsx(styles.textButton, styles.textButtonLink)}
                      onClick={() => void sendVerification()}
                      disabled={sending === "busy"}
                    >
                      {sending === "busy" ? <Spinner /> : <Mail size={14} aria-hidden />}
                      Send a verification link
                    </button>
                  )
                ) : null}
              </>
            )}
          </dd>
        </div>
        <div className={styles.row}>
          <dt className={styles.rowLabel}>Ask AI today</dt>
          <dd className={styles.rowValue}>
            {askAi.limit === null
              ? `${plural(askAi.today, "question")}, no daily limit`
              : `${askAi.today} of ${plural(askAi.limit, "question")}`}
            <span className={clsx(styles.quiet, styles.small)}>
              {askAi.total.toLocaleString()} in all
            </span>
          </dd>
        </div>
        <div className={styles.row}>
          <dt className={styles.rowLabel}>History</dt>
          <dd className={styles.rowValue}>
            {history.paused
              ? "Paused"
              : `${plural(history.entries, "entry", "entries")} in the last ${HISTORY.retentionDays} days`}
            <Link to="/account/history" className={clsx(styles.textButton, styles.textButtonLink)}>
              View
              <ArrowRight size={14} aria-hidden />
            </Link>
          </dd>
        </div>
        <div className={styles.row}>
          <dt className={styles.rowLabel}>Member since</dt>
          <dd className={styles.rowValue}>{formatDate(user.createdAt)}</dd>
        </div>
      </dl>
      {error ? <Message kind="error">{error}</Message> : null}
    </>
  );
}

function SignInMethods({ account }: { account: AccountInfo }): React.JSX.Element {
  const { reload } = useDashboard();
  const [busy, setBusy] = useState<SignInMethod | null>(null);
  const [error, setError] = useState<string | null>(null);

  const linked = new Map(account.methods.map((m) => [m.method, m.connectedAt]));
  // Ways the reader can actually sign in on this site, which Disconnect
  // must never take to zero.
  const usable = account.methods.filter((m) =>
    m.method === "credential" ? account.password : account.providers.includes(m.method),
  ).length;
  const socials: Provider[] = (["google", "github"] as const).filter(
    (provider) => account.providers.includes(provider) || linked.has(provider),
  );
  const showPassword = account.password || linked.has("credential");
  const locked = Boolean(account.impersonatedBy);

  const connect = async (provider: Provider) => {
    setBusy(provider);
    setError(null);
    const result = await auth<{ url?: string }>("/link-social", {
      provider,
      callbackURL: `/account?connected=${provider}`,
      errorCallbackURL: "/account",
    });
    if (result.ok && result.data.url) {
      window.location.assign(result.data.url);
      return;
    }
    setError(result.ok ? "Could not start connecting. Try again." : result.message);
    setBusy(null);
  };

  const disconnect = async (provider: Provider) => {
    setBusy(provider);
    setError(null);
    const result = await auth("/unlink-account", { providerId: provider });
    if (result.ok) await reload();
    else setError(result.message);
    setBusy(null);
  };

  return (
    <section className={styles.section} aria-labelledby="sign-in-methods">
      <div className={styles.sectionHead}>
        <div>
          <h2 id="sign-in-methods" className={styles.sectionTitle}>
            Sign-in methods
          </h2>
          <p className={styles.sectionLead}>
            {METHODS_LEAD}
          </p>
        </div>
      </div>
      <ul className={styles.list}>
        {socials.map((provider) => {
          const connectedAt = linked.get(provider);
          const offered = account.providers.includes(provider);
          const onlyWay = connectedAt !== undefined && offered && usable <= 1;
          return (
            <li key={provider} className={styles.item}>
              <span className={styles.itemIcon}>
                <MethodIcon method={provider} />
              </span>
              <span className={styles.itemText}>
                <span className={styles.itemTitle}>{METHOD_NAMES[provider]}</span>
                <span className={styles.itemMeta}>
                  {connectedAt
                    ? `Connected ${formatDate(connectedAt)}${onlyWay ? ". Your only way to sign in" : ""}`
                    : "Not connected"}
                </span>
              </span>
              <span className={styles.itemActions}>
                {connectedAt ? (
                  <button
                    type="button"
                    className={styles.button}
                    disabled={busy !== null || onlyWay || locked}
                    title={onlyWay ? "Connect another way to sign in first." : undefined}
                    onClick={() => void disconnect(provider)}
                  >
                    {busy === provider ? <Spinner /> : null}
                    Disconnect
                  </button>
                ) : offered ? (
                  <button
                    type="button"
                    className={styles.button}
                    disabled={busy !== null || locked}
                    onClick={() => void connect(provider)}
                  >
                    {busy === provider ? <Spinner /> : null}
                    Connect
                  </button>
                ) : null}
              </span>
            </li>
          );
        })}
        {showPassword ? (
          <li className={styles.item}>
            <span className={styles.itemIcon}>
              <MethodIcon method="credential" />
            </span>
            <span className={styles.itemText}>
              <span className={styles.itemTitle}>{METHOD_NAMES.credential}</span>
              <span className={styles.itemMeta}>
                {linked.has("credential")
                  ? account.password
                    ? `Password set ${formatDate(linked.get("credential") ?? "")}`
                    : "Password set, but email sign-in is off on this site for now"
                  : "No password. Add one to sign in with your email address."}
              </span>
            </span>
            {account.password && !locked ? (
              <span className={styles.itemActions}>
                <Link to="/forgot-password" className={styles.button}>
                  {linked.has("credential") ? "Reset password" : "Add a password"}
                </Link>
              </span>
            ) : null}
          </li>
        ) : null}
      </ul>
      {account.password && !locked ? (
        <p className={styles.footnote}>
          Both send a link to {account.user.email}. Setting a password signs you out on
          every device.
        </p>
      ) : null}
      {error ? <Message kind="error">{error}</Message> : null}
    </section>
  );
}

function DeleteAccount({ account }: { account: AccountInfo }): React.JSX.Element {
  const [open, setOpen] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [needsSignIn, setNeedsSignIn] = useState(!account.freshSession);

  const { email } = account.user;
  const hasPassword = account.methods.some((m) => m.method === "credential");
  // A recent sign-in is enough; otherwise the password, or signing in again.
  const askPassword = needsSignIn && hasPassword;
  const blocked = needsSignIn && !hasPassword;
  const confirmed = confirmText.trim().toLowerCase() === email.toLowerCase();

  const signInAgain = async () => {
    setBusy(true);
    await signOut();
    window.location.assign(`/sign-in?next=${encodeURIComponent("/account#delete-account")}`);
  };

  const remove = async () => {
    if (!confirmed) return;
    setBusy(true);
    setError(null);
    const result = await auth<{ success?: boolean }>("/delete-user", {
      callbackURL: "/",
      ...(askPassword ? { password } : {}),
    });
    if (result.ok) {
      forgetChats();
      window.location.assign("/");
      return;
    }
    const code = result.ok ? null : result.code;
    if (code === "SESSION_EXPIRED") {
      setNeedsSignIn(true);
      setError(
        hasPassword
          ? "For your security, enter your password to delete your account."
          : "For your security, sign in again to delete your account.",
      );
    } else if (code === "INVALID_PASSWORD") {
      setError("That password is not right.");
    } else {
      setError(result.message);
    }
    setBusy(false);
  };

  return (
    <section className={styles.section} id="delete-account" aria-labelledby="delete-account-title">
      <h2 id="delete-account-title" className={clsx(styles.sectionTitle, styles.danger)}>
        Delete account
      </h2>
      <p className={styles.sectionLead}>
        Permanently delete your account and everything tied to it: your sign-in methods,
        your Ask AI chats and ratings, your question counts, and your reading and practice history. This
        cannot be undone. You can still read the book without an account.
      </p>

      {account.impersonatedBy ? (
        <Message kind="info">An admin browsing as this reader cannot delete the account.</Message>
      ) : !open ? (
        <p className={styles.buttonRow}>
          <button
            type="button"
            className={styles.buttonDanger}
            onClick={() => {
              setOpen(true);
              setError(null);
            }}
          >
            <Trash2 size={15} aria-hidden />
            Delete account
          </button>
        </p>
      ) : blocked ? (
        <>
          <Message kind="info">
            For your security, sign in again before deleting your account. Your last sign-in
            was more than a day ago.
          </Message>
          <p className={styles.buttonRow}>
            <button type="button" className={styles.button} onClick={() => void signInAgain()} disabled={busy}>
              {busy ? <Spinner /> : null}
              Sign in again
            </button>
            <button type="button" className={styles.button} onClick={() => setOpen(false)} disabled={busy}>
              Cancel
            </button>
          </p>
        </>
      ) : (
        <form
          className={styles.stackForm}
          onSubmit={(event) => {
            event.preventDefault();
            void remove();
          }}
        >
          {askPassword ? (
            <label className={styles.field}>
              <span className={styles.label}>Password</span>
              <input
                className={styles.input}
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                disabled={busy}
                required
              />
            </label>
          ) : null}
          <label className={styles.field}>
            <span className={styles.label}>
              Type <strong>{email}</strong> to confirm
            </span>
            <input
              className={styles.input}
              type="email"
              autoComplete="off"
              value={confirmText}
              onChange={(event) => setConfirmText(event.target.value)}
              disabled={busy}
            />
          </label>
          {error ? <Message kind="error">{error}</Message> : null}
          <span className={styles.buttonRow}>
            <button
              type="submit"
              className={styles.buttonDangerSolid}
              disabled={!confirmed || busy || (askPassword && !password)}
            >
              {busy ? <Spinner /> : null}
              Permanently delete
            </button>
            <button
              type="button"
              className={styles.button}
              onClick={() => {
                setOpen(false);
                setConfirmText("");
                setPassword("");
                setError(null);
              }}
              disabled={busy}
            >
              Cancel
            </button>
          </span>
        </form>
      )}
    </section>
  );
}
