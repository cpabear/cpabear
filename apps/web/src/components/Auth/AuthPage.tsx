import React, { useEffect, useState } from "react";
import Head from "@docusaurus/Head";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { PageMetadata } from "@docusaurus/theme-common";
import LayoutProvider from "@theme/Layout/Provider";
import ThemedImage from "@theme/ThemedImage";
import { ArrowLeft, Eye, EyeOff, KeyRound, LogIn, Mail, UserPlus } from "lucide-react";
import { ASK_AI_NAME } from "@site/src/components/AskAI/store";
import type { Provider, Status } from "@cpabear/core/ask-ai/protocol";
import ThemePill from "@site/src/components/SiteNav/ThemePill";
import Wordmark from "@site/src/components/Wordmark";
import { authPost, fetchStatus, nextPath, withNext } from "./api";
import AuthGlobe from "./AuthGlobe";
import { PROVIDER_NAMES, ProviderLogo } from "./ProviderLogo";
import styles from "./styles.module.css";

// The sign-in pages: /sign-in, /sign-up, /forgot-password, and
// /reset-password (src/pages), laid out after Dataslope's: no navbar or
// footer, the light and dark pill in the top right corner, and one centered
// column with the CPA Bear lockup above a card that holds the form. On
// desktop the card is white on a pale gray page (in dark mode, the page's
// own color), with a globe of 3D bears turning behind it (AuthGlobe.tsx); on
// phones there is no card or globe, and the form sits on the page. Search
// skips them.
//
// A page reached from Ask AI carries `?next=`, the page to return to, which
// the links between these pages pass along.

export type AuthMode = "sign-in" | "sign-up" | "forgot-password" | "reset-password";

const MIN_PASSWORD = 8;

const COPY: Record<AuthMode, { title: string; subtitle: string; heading: string }> = {
  "sign-in": {
    heading: "Sign in",
    title: "Welcome back",
    subtitle: `Sign in to ask ${ASK_AI_NAME} about the book.`,
  },
  "sign-up": {
    heading: "Create your account",
    title: "Create your account",
    subtitle: `An account is free and lets you ask ${ASK_AI_NAME} about the book.`,
  },
  "forgot-password": {
    heading: "Reset your password",
    title: "Reset your password",
    subtitle: "Enter your email, and we will send you a link to set a new password.",
  },
  "reset-password": {
    heading: "Set a new password",
    title: "Set a new password",
    subtitle: `Choose a password of at least ${MIN_PASSWORD} characters.`,
  },
};

/** What the error codes better-auth adds to the URL mean. */
const URL_ERRORS: Record<string, string> = {
  state_mismatch: "That sign-in expired or was already used. Try again.",
  state_not_found: "That sign-in expired or was already used. Try again.",
  please_restart_the_process: "That sign-in expired or was already used. Try again.",
  access_denied: "Sign-in was cancelled. Try again when you are ready.",
  user_cancelled_authorize: "Sign-in was cancelled. Try again when you are ready.",
  email_not_found:
    "That account did not share an email address, and yours needs one. Try another way to sign in.",
  account_not_linked:
    "An account already uses this email, and its address is not verified yet. Sign in with your email and password, or reset your password.",
  INVALID_TOKEN: "This link has expired or was already used. Ask for a new one.",
  invalid_token: "This link has expired or was already used. Ask for a new one.",
  token_expired: "This link has expired. Ask for a new one.",
  banned: "This account has been suspended.",
  BANNED_USER: "This account has been suspended.",
};
const URL_ERROR_FALLBACK = "Something went wrong while signing in. Try again.";

/** Reads `?error=` (and `?token=` on the reset page) once, and takes the
 *  error out of the address bar. */
function useUrlParams(): { error: string | null; token: string | null } {
  const [params, setParams] = useState<{ error: string | null; token: string | null }>({
    error: null,
    token: null,
  });
  useEffect(() => {
    const search = new URLSearchParams(window.location.search);
    const code = search.get("error");
    const token = search.get("token");
    if (code) {
      search.delete("error");
      search.delete("error_description");
      const rest = search.toString();
      window.history.replaceState(
        window.history.state,
        "",
        `${window.location.pathname}${rest ? `?${rest}` : ""}${window.location.hash}`,
      );
    }
    setParams({ error: code ? (URL_ERRORS[code] ?? URL_ERROR_FALLBACK) : null, token });
  }, []);
  return params;
}

export default function AuthPage({ mode }: { mode: AuthMode }): React.JSX.Element {
  const copy = COPY[mode];
  return (
    <LayoutProvider>
      <PageMetadata title={copy.heading} />
      <Head>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <main className={styles.page} data-auth-page="" data-pagefind-ignore="all">
        <div className={styles.themeToggle}>
          <ThemePill />
        </div>
        <AuthGlobe />
        <div className={styles.column}>
          <Link to="/" className={styles.brand} aria-label="CPA Bear home">
            {/* The dark-mode copy gives the hat a light rim. */}
            <ThemedImage
              className={styles.brandLogo}
              sources={{
                light: useBaseUrl("/img/cpabear-logo-3d.webp"),
                dark: useBaseUrl("/img/cpabear-logo-3d-dark.webp"),
              }}
              alt=""
              width={32}
              height={32}
            />
            <Wordmark className={styles.brandName} />
          </Link>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h1 className={styles.title}>{copy.title}</h1>
              <p className={styles.subtitle}>{copy.subtitle}</p>
            </div>
            <div className={styles.cardBody}>
              {mode === "reset-password" ? <ResetPassword /> : <SignInForm mode={mode} />}
            </div>
          </div>
          {mode === "sign-in" || mode === "sign-up" ? (
            <p className={styles.note}>
              By continuing, you agree to the <Link to="/terms">Terms of Service</Link> and
              the <Link to="/privacy">Privacy Policy</Link>. We save your {ASK_AI_NAME} chats
              and your study history to run and improve CPA Bear and for research. You can
              pause or clear your history. Your{" "}
              <button type="button" data-privacy-choices="">privacy choices</button> cover other
              data about how you use the site. The book itself needs no account.
            </p>
          ) : null}
        </div>
      </main>
    </LayoutProvider>
  );
}

/* Sign in, sign up, and forgot password */

function SignInForm({ mode }: { mode: Exclude<AuthMode, "reset-password"> }): React.JSX.Element {
  const urlParams = useUrlParams();
  const [status, setStatus] = useState<Status | null | "loading">("loading");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState<Provider | "email" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [links, setLinks] = useState({ signIn: "/sign-in", signUp: "/sign-up", forgot: "/forgot-password" });

  useEffect(() => {
    setLinks({
      signIn: withNext("/sign-in"),
      signUp: withNext("/sign-up"),
      forgot: withNext("/forgot-password"),
    });
    void fetchStatus().then((result) => {
      // A signed-in reader has nothing to do here, except to ask for the link
      // that sets a password, which their account page sends them for.
      if (result?.user && mode !== "forgot-password") {
        window.location.replace(nextPath());
        return;
      }
      if (result?.user) setEmail(result.user.email);
      setStatus(result);
    });
    // Coming back from a provider restores the page from the back
    // forward cache with its buttons still waiting.
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) setBusy(null);
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  useEffect(() => {
    if (urlParams.error) setError(urlParams.error);
  }, [urlParams.error]);

  if (status === "loading") {
    return (
      <p className={styles.quiet}>
        <Spinner />
        Loading...
      </p>
    );
  }
  if (!status || !status.available || (status.providers.length === 0 && !status.email)) {
    return (
      <div className={styles.stack}>
        <p className={styles.notice}>Sign-in is not available right now. Try again later.</p>
        <p className={styles.switch}>
          <Link to="/" className={styles.link}>
            <ArrowLeft size={14} aria-hidden />
            Back to the book
          </Link>
        </p>
      </div>
    );
  }

  const forgot = mode === "forgot-password";
  const signUp = mode === "sign-up";
  const showProviders = !forgot && status.providers.length > 0;

  const startSocial = async (provider: Provider) => {
    setBusy(provider);
    setError(null);
    const result = await authPost<{ url?: string }>("/sign-in/social", {
      provider,
      callbackURL: nextPath(),
      errorCallbackURL: links.signIn,
    });
    if (result.data?.url) {
      window.location.assign(result.data.url);
      return;
    }
    setError(result.error?.message ?? "Sign-in did not start. Try again.");
    setBusy(null);
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy("email");
    setError(null);
    setNotice(null);
    const next = nextPath();

    if (forgot) {
      const result = await authPost("/request-password-reset", {
        email,
        redirectTo: "/reset-password",
      });
      setBusy(null);
      if (result.error) setError(result.error.message);
      else setNotice("If an account uses that email, a link to reset its password is on its way.");
      return;
    }

    if (signUp) {
      const result = await authPost<{ token?: string | null }>("/sign-up/email", {
        // better-auth needs a name; the part of the email before the @ will do.
        name: email.split("@")[0] || email,
        email,
        password,
        callbackURL: next,
      });
      if (result.error) {
        setBusy(null);
        setError(
          result.error.code === "USER_ALREADY_EXISTS" ||
            result.error.code === "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL"
            ? "An account already uses this email. Sign in instead, the way you signed up, or reset your password."
            : result.error.message,
        );
        return;
      }
      if (result.data.token) {
        window.location.assign(next);
        return;
      }
      // Verification comes first. The same answer covers an email that
      // already has an account, so it does not say one was created.
      setBusy(null);
      setPassword("");
      setSent(true);
      return;
    }

    const result = await authPost("/sign-in/email", {
      email,
      password,
      callbackURL: next,
      rememberMe: true,
    });
    if (result.error) {
      setBusy(null);
      if (result.error.code === "EMAIL_NOT_VERIFIED") {
        setNotice(`Verify your email first. We sent a new link to ${email}.`);
      } else if (result.error.code === "INVALID_EMAIL_OR_PASSWORD") {
        setError("That email and password do not match.");
      } else {
        setError(result.error.message);
      }
      return;
    }
    window.location.assign(next);
  };

  if (sent) {
    return (
      <div className={styles.stack}>
        <p className={styles.notice}>
          We sent a link to <strong>{email}</strong>. Follow it to verify your email, and you
          will come back here signed in. If you already have an account, sign in instead.
        </p>
        <p className={styles.switch}>
          <Link to={links.signIn} className={styles.link}>
            <LogIn size={14} aria-hidden />
            Sign in
          </Link>
        </p>
      </div>
    );
  }

  const verb = signUp ? "Sign up" : "Sign in";
  const SubmitIcon = forgot ? Mail : signUp ? UserPlus : LogIn;

  return (
    <div className={styles.stack}>
      {showProviders ? (
        <div className={styles.providers}>
          {/* The parts have room for a name alone, so the label says the rest.
              While one waits, a spinner takes its logo's place. */}
          {status.providers.map((provider) => {
            const name = PROVIDER_NAMES[provider];
            const action = `${verb} with ${name}`;
            return (
              <button
                key={provider}
                type="button"
                className={styles.provider}
                disabled={busy !== null}
                aria-label={busy === provider ? `Redirecting to ${name}...` : action}
                onClick={() => void startSocial(provider)}
              >
                {busy === provider ? <Spinner /> : <ProviderLogo provider={provider} />}
                <span>{status.providers.length === 1 ? action : name}</span>
              </button>
            );
          })}
        </div>
      ) : null}

      {showProviders && status.email ? (
        <div className={styles.separator} role="separator">
          <span>Or continue with</span>
        </div>
      ) : null}

      {status.email ? (
        <form className={styles.stack} onSubmit={(event) => void submit(event)}>
          <div className={styles.field}>
            <label htmlFor="auth-email" className={styles.label}>
              Email
            </label>
            <input
              id="auth-email"
              className={styles.input}
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              disabled={busy !== null}
            />
          </div>

          {forgot ? null : (
            <div className={styles.field}>
              <div className={styles.labelRow}>
                <label htmlFor="auth-password" className={styles.label}>
                  Password
                </label>
                {signUp ? null : (
                  <Link to={links.forgot} className={styles.link}>
                    <KeyRound size={14} aria-hidden />
                    Forgot your password?
                  </Link>
                )}
              </div>
              <PasswordInput
                id="auth-password"
                value={password}
                onChange={setPassword}
                autoComplete={signUp ? "new-password" : "current-password"}
                disabled={busy !== null}
                describedBy={signUp ? "auth-password-hint" : undefined}
              />
              {signUp ? (
                <p
                  id="auth-password-hint"
                  className={
                    password.length >= MIN_PASSWORD ? `${styles.hint} ${styles.hintOk}` : styles.hint
                  }
                >
                  {password.length >= MIN_PASSWORD
                    ? "Long enough."
                    : `At least ${MIN_PASSWORD} characters.`}
                </p>
              ) : null}
            </div>
          )}

          {error ? (
            <p role="alert" className={styles.error}>
              {error}
            </p>
          ) : null}
          {notice ? (
            <p role="status" className={styles.notice}>
              {notice}
            </p>
          ) : null}

          <button type="submit" className={styles.submit} disabled={busy !== null}>
            {busy === "email" ? <Spinner /> : <SubmitIcon size={14} aria-hidden />}
            {busy === "email"
              ? forgot
                ? "Sending..."
                : signUp
                  ? "Creating account..."
                  : "Signing in..."
              : forgot
                ? "Send reset link"
                : signUp
                  ? "Create account"
                  : "Sign in"}
          </button>
        </form>
      ) : error ? (
        <p role="alert" className={styles.error}>
          {error}
        </p>
      ) : null}

      <p className={styles.switch}>
        {forgot ? (
          <Link to={status.user ? "/account" : links.signIn} className={styles.link}>
            <ArrowLeft size={14} aria-hidden />
            {status.user ? "Back to your account" : "Back to sign in"}
          </Link>
        ) : signUp ? (
          <>
            Already have an account?{" "}
            <Link to={links.signIn} className={styles.link}>
              <LogIn size={14} aria-hidden />
              Sign in
            </Link>
          </>
        ) : (
          <>
            No account yet?{" "}
            <Link to={links.signUp} className={styles.link}>
              <UserPlus size={14} aria-hidden />
              Sign up
            </Link>
          </>
        )}
      </p>
    </div>
  );
}

/* Reset password, from the emailed link */

function ResetPassword(): React.JSX.Element {
  const { error: urlError, token } = useUrlParams();
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (urlError) setError(urlError);
  }, [urlError]);

  if (done) {
    return (
      <div className={styles.stack}>
        <p className={styles.notice}>Your password is reset. Sign in with it now.</p>
        <p className={styles.switch}>
          <Link to="/sign-in" className={styles.link}>
            <LogIn size={14} aria-hidden />
            Sign in
          </Link>
        </p>
      </div>
    );
  }

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!token) {
      setError("This link is missing its code. Ask for a new one.");
      return;
    }
    setBusy(true);
    setError(null);
    const result = await authPost("/reset-password", { newPassword: password, token });
    setBusy(false);
    if (result.error) {
      setError(
        result.error.code === "INVALID_TOKEN"
          ? (URL_ERRORS.INVALID_TOKEN ?? URL_ERROR_FALLBACK)
          : result.error.message,
      );
      return;
    }
    setDone(true);
  };

  return (
    <div className={styles.stack}>
      <form className={styles.stack} onSubmit={(event) => void submit(event)}>
        <div className={styles.field}>
          <label htmlFor="auth-password" className={styles.label}>
            New password
          </label>
          <PasswordInput
            id="auth-password"
            value={password}
            onChange={setPassword}
            autoComplete="new-password"
            disabled={busy}
            describedBy="auth-password-hint"
          />
          <p
            id="auth-password-hint"
            className={
              password.length >= MIN_PASSWORD ? `${styles.hint} ${styles.hintOk}` : styles.hint
            }
          >
            {password.length >= MIN_PASSWORD ? "Long enough." : `At least ${MIN_PASSWORD} characters.`}
          </p>
        </div>
        {error ? (
          <p role="alert" className={styles.error}>
            {error}
          </p>
        ) : null}
        <button type="submit" className={styles.submit} disabled={busy}>
          {busy ? <Spinner /> : <KeyRound size={14} aria-hidden />}
          {busy ? "Setting password..." : "Set password"}
        </button>
      </form>
      <p className={styles.switch}>
        <Link to="/forgot-password" className={styles.link}>
          <Mail size={14} aria-hidden />
          Ask for a new link
        </Link>
      </p>
    </div>
  );
}

/* Pieces */

function PasswordInput({
  id,
  value,
  onChange,
  autoComplete,
  disabled,
  describedBy,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete: string;
  disabled: boolean;
  describedBy?: string;
}): React.JSX.Element {
  const [shown, setShown] = useState(false);
  return (
    <div className={styles.passwordWrap}>
      <input
        id={id}
        className={styles.input}
        type={shown ? "text" : "password"}
        required
        minLength={MIN_PASSWORD}
        maxLength={128}
        autoComplete={autoComplete}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
        aria-describedby={describedBy}
      />
      <button
        type="button"
        className={styles.reveal}
        onClick={() => setShown((current) => !current)}
        aria-label={shown ? "Hide password" : "Show password"}
        aria-pressed={shown}
      >
        {shown ? <EyeOff size={16} aria-hidden /> : <Eye size={16} aria-hidden />}
      </button>
    </div>
  );
}

function Spinner(): React.JSX.Element {
  return <span className={styles.spinner} aria-hidden="true" />;
}
