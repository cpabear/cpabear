import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import clsx from "clsx";
import Head from "@docusaurus/Head";
import Link from "@docusaurus/Link";
import Layout from "@theme/Layout";
import {
  ChartColumn,
  ChevronLeft,
  Clapperboard,
  FlaskConical,
  History,
  ListChecks,
  LogIn,
  MessagesSquare,
  PawPrint,
  Shapes,
  TrendingUp,
  UserRound,
  Users,
  VenetianMask,
} from "lucide-react";
import { request, stopImpersonating } from "./api";
import { DASHBOARD_API, type AccountInfo } from "@cpabear/core/account/protocol";
import { Message, Spinner, styles } from "./shared";

// The frame around the account and admin pages, after Dataslope's dashboard
// shell: the book's navbar and footer, and a list of the pages on the left
// (a row of tabs on phones). It loads the reader's account once
// (/api/account) and hands it to the page, or says why it cannot: not
// signed in, sign-in not set up, or, on an admin page, not an admin. While it
// loads, the page's heading shows over the page's own skeleton. The pages are
// personal, so search engines and the book's search skip them.

export type DashboardPage =
  | "account"
  | "history"
  | "users"
  | "all-history"
  | "traffic"
  | "usage"
  | "questions"
  | "answers"
  | "figures"
  | "bears"
  | "videos"
  | "test-users";

const PAGES: { key: DashboardPage; label: string; to: string; icon: typeof UserRound; admin?: true }[] = [
  { key: "account", label: "Account", to: "/account", icon: UserRound },
  { key: "history", label: "History", to: "/account/history", icon: History },
  { key: "users", label: "Users", to: "/admin", icon: Users, admin: true },
  { key: "all-history", label: "Readers' history", to: "/admin/history", icon: History, admin: true },
  { key: "traffic", label: "Site traffic", to: "/admin/traffic", icon: TrendingUp, admin: true },
  { key: "usage", label: "Ask AI usage", to: "/admin/usage", icon: ChartColumn, admin: true },
  {
    key: "questions",
    label: "Ask AI questions",
    to: "/admin/questions",
    icon: MessagesSquare,
    admin: true,
  },
  {
    key: "answers",
    label: "Practice answers",
    to: "/admin/answers",
    icon: ListChecks,
    admin: true,
  },
  { key: "figures", label: "Figures", to: "/admin/figures", icon: Shapes, admin: true },
  { key: "bears", label: "Bears", to: "/admin/bears", icon: PawPrint, admin: true },
  { key: "videos", label: "Videos", to: "/admin/videos", icon: Clapperboard, admin: true },
  { key: "test-users", label: "Test users", to: "/admin/test-users", icon: FlaskConical, admin: true },
];

type AccountState =
  | { state: "loading" }
  | { state: "ready"; account: AccountInfo }
  | { state: "signed-out" }
  | { state: "unavailable" }
  | { state: "error"; message: string };

type DashboardContext = { account: AccountInfo; reload: () => Promise<void> };

const Context = createContext<DashboardContext | null>(null);

export function useDashboard(): DashboardContext {
  const value = useContext(Context);
  if (!value) throw new Error("useDashboard is used outside the dashboard shell.");
  return value;
}

export default function Shell({
  page,
  title,
  lead,
  description,
  wide = false,
  ownHeading = false,
  back,
  skeleton,
  children,
}: {
  page: DashboardPage;
  title: string;
  /** The line under the title. */
  lead: ReactNode;
  description: string;
  /** Admin pages take the whole column, for their tables. */
  wide?: boolean;
  /** The page has a heading of its own once the account has loaded. */
  ownHeading?: boolean;
  /** For a page as wide as the window: the page it belongs to, whose link
   *  stands over it in place of the list of pages. */
  back?: { to: string; label: string };
  /** What shows under the heading until the account has loaded. */
  skeleton: ReactNode;
  children: ReactNode;
}): React.JSX.Element {
  const [loaded, setLoaded] = useState<AccountState>({ state: "loading" });

  const reload = useCallback(async () => {
    const result = await request<AccountInfo>(DASHBOARD_API.account);
    if (result.ok) setLoaded({ state: "ready", account: result.data });
    else if (result.status === 401) setLoaded({ state: "signed-out" });
    else if (result.status === 503 || result.status === 404) {
      setLoaded({ state: "unavailable" });
    } else setLoaded({ state: "error", message: result.message });
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  const account = loaded.state === "ready" ? loaded.account : null;
  const isAdminPage = PAGES.find((p) => p.key === page)?.admin === true;
  // On an admin page the admin links are there from the start, so the list does
  // not grow once the account has loaded.
  const showAdmin = account ? account.user.admin : isAdminPage && loaded.state === "loading";
  const header = <PageHeader title={title} lead={lead} />;

  let body: ReactNode;
  if (loaded.state === "loading") {
    body = (
      <>
        {header}
        {skeleton}
      </>
    );
  } else if (loaded.state === "signed-out") {
    body = <SignedOut />;
  } else if (loaded.state === "unavailable") {
    body = (
      <Message kind="info">
        Accounts are not available right now. The book itself needs no account. Try again
        later.
      </Message>
    );
  } else if (loaded.state === "error") {
    body = (
      <>
        <Message kind="error">{loaded.message}</Message>
        <p>
          <button type="button" className={styles.button} onClick={() => void reload()}>
            Try again
          </button>
        </p>
      </>
    );
  } else if (isAdminPage && !loaded.account.user.admin) {
    body = <NotAdmin account={loaded.account} />;
  } else {
    body = (
      <Context.Provider value={{ account: loaded.account, reload }}>
        {ownHeading ? null : header}
        {children}
      </Context.Provider>
    );
  }

  // On phones the pages are one row that scrolls sideways: bring the current
  // one into it, once the admin pages show.
  const navRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const row = navRef.current;
    const current = row?.querySelector<HTMLElement>("[aria-current]");
    if (!row || !current || row.scrollWidth <= row.clientWidth) return;
    row.scrollLeft = current.offsetLeft + current.offsetWidth / 2 - row.clientWidth / 2;
  }, [page, showAdmin]);

  const nav = (list: typeof PAGES, className?: string) => (
    <ul className={clsx(styles.navList, className)}>
      {list.map(({ key, label, to, icon: Icon }) => (
        <li key={key}>
          <Link
            to={to}
            className={clsx(styles.navLink, key === page && styles.navCurrent)}
            aria-current={key === page ? "page" : undefined}
          >
            <Icon size={16} aria-hidden />
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <Layout title={title} description={description}>
      <Head>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <div className={clsx(styles.shell, back && styles.shellFull)} data-pagefind-ignore="all">
        {back ? (
          <Link to={back.to} className={clsx(styles.textButton, styles.back)}>
            <ChevronLeft size={15} aria-hidden />
            {back.label}
          </Link>
        ) : (
          <nav ref={navRef} className={styles.nav} aria-label="Account pages">
            {nav(PAGES.filter((p) => !p.admin))}
            {showAdmin ? (
              <>
                <p className={styles.navGroup}>Admin</p>
                {nav(
                  PAGES.filter((p) => p.admin),
                  styles.navAdmin,
                )}
              </>
            ) : null}
          </nav>
        )}
        <main className={clsx(styles.main, (wide || back) && styles.mainWide)}>
          {account?.impersonatedBy ? <Impersonating account={account} /> : null}
          {body}
        </main>
      </div>
    </Layout>
  );
}

function PageHeader({ title, lead }: { title: string; lead: ReactNode }): React.JSX.Element {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.lead}>{lead}</p>
    </header>
  );
}

function SignedOut(): React.JSX.Element {
  const [href, setHref] = useState("/sign-in");
  useEffect(() => {
    const here = `${window.location.pathname}${window.location.search}`;
    setHref(`/sign-in?next=${encodeURIComponent(here)}`);
  }, []);
  return (
    <>
      <PageHeader
        title="Sign in to see your account"
        lead="Your account holds your plan, the ways you sign in, and your history. The book itself needs no account."
      />
      <a href={href} className={styles.buttonPrimary}>
        <LogIn size={15} aria-hidden />
        Sign in
      </a>
    </>
  );
}

function NotAdmin({ account }: { account: AccountInfo }): React.JSX.Element {
  return (
    <PageHeader
      title="Admins only"
      lead={
        account.impersonatedBy
          ? "You are browsing as another reader. Stop impersonating to use the admin pages."
          : `You are signed in as ${account.user.email}, which is not an admin account.`
      }
    />
  );
}

function Impersonating({ account }: { account: AccountInfo }): React.JSX.Element {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const admin = account.impersonatedBy;
  return (
    <>
      <div className={styles.impersonating} role="status">
        <VenetianMask size={16} aria-hidden />
        <span>
          You are browsing as <strong>{account.user.name || account.user.email}</strong>
          {admin ? ` (signed in as ${admin.name || admin.email})` : null}. Their account
          cannot be changed while you do.
        </span>
        <button
          type="button"
          className={clsx(styles.textButton, styles.textButtonLink)}
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            setError(null);
            const result = await stopImpersonating();
            if (!result.ok) {
              setError(result.message);
              setBusy(false);
            }
          }}
        >
          {busy ? <Spinner /> : null}
          Stop impersonating
        </button>
      </div>
      {error ? <Message kind="error">{error}</Message> : null}
    </>
  );
}
