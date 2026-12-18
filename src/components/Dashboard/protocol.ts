// What the account and admin pages (src/components/Dashboard) and the
// Worker (worker/account.ts, worker/history.ts, worker/admin.ts) send each
// other. Both sides import this file, so keep it free of browser and Worker
// APIs.

import type { Provider } from "../AskAI/protocol";

export const DASHBOARD_API = {
  account: "/api/account",
  history: "/api/history",
  historySettings: "/api/history/settings",
  adminUsers: "/api/admin/users",
} as const;

/** How much reading history the book keeps for each reader. */
export const HISTORY = {
  /** Entries older than this are deleted. */
  retentionDays: 60,
  /** A reader's newest entries kept; older ones are deleted. */
  maxEntries: 1000,
  /** Opening the page that is already a reader's newest entry within this
   *  many minutes updates that entry instead of adding one, so reloading a
   *  chapter or coming back to it from a link does not fill the list. */
  mergeMinutes: 30,
  /** Entries per request. */
  pageSize: 100,
} as const;

/** Test accounts live on this reserved domain (RFC 6761), which can never
 *  receive mail; the admin pages tell them apart by it alone. */
export const TEST_EMAIL_DOMAIN = "cpabear.test";

export function isTestEmail(email: string): boolean {
  return email.toLowerCase().endsWith(`@${TEST_EMAIL_DOMAIN}`);
}

/** A way to sign in: Google, GitHub, or an email and password. */
export type SignInMethod = Provider | "credential";

export type AccountInfo = {
  user: {
    id: string;
    name: string;
    email: string;
    emailVerified: boolean;
    image: string | null;
    /** The plan's ID, such as "free", and its name, such as "Free". */
    plan: string;
    planName: string;
    role: string;
    admin: boolean;
    createdAt: string;
  };
  /** The sign-in methods linked to the account, oldest first. */
  methods: { method: SignInMethod; connectedAt: string }[];
  /** The Google and GitHub sign-ins this site offers. */
  providers: Provider[];
  /** Whether readers can sign in with an email and password here. */
  password: boolean;
  /** Whether the session is recent enough to delete the account without
   *  signing in again (or entering the password). */
  freshSession: boolean;
  /** The admin browsing as this reader, while an admin impersonates them. */
  impersonatedBy: { name: string; email: string } | null;
  askAi: {
    /** Questions asked today (UTC) and the daily limit, or null for none. */
    today: number;
    limit: number | null;
    total: number;
  };
  history: { entries: number; paused: boolean };
};

export type HistoryKind = "chapter" | "practice";

export type HistoryEntry = {
  id: number;
  /** The page's path, such as /far/assets/inventory. */
  path: string;
  /** The chapter's uid; a practice set takes its chapter's. */
  uid: string;
  kind: HistoryKind;
  /** The exam section's code in lowercase, such as "far". */
  exam: string | null;
  /** The part of the book, such as "Assets". */
  part: string | null;
  title: string;
  /** When the reader opened it, in milliseconds since the epoch. */
  viewedAt: number;
};

export type HistoryList = {
  entries: HistoryEntry[];
  /** Entries matching the request, across all pages. */
  total: number;
  paused: boolean;
};

export type HistoryRecordRequest = { path: string };
export type HistorySettingsRequest = { paused: boolean };

export const ADMIN_FILTERS = ["all", "admins", "banned", "test"] as const;
export type AdminFilter = (typeof ADMIN_FILTERS)[number];

export const ADMIN_PAGE_SIZE = 25;

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  image: string | null;
  emailVerified: boolean;
  role: string;
  plan: string;
  banned: boolean;
  banReason: string | null;
  banExpires: string | null;
  createdAt: string;
  /** The latest sign-in, session refresh, or page in their history. */
  lastActiveAt: string | null;
  methods: SignInMethod[];
  /** Ask AI questions asked, all time. */
  questions: number;
  /** Entries in their reading history. */
  history: number;
};

export type AdminUserList = {
  users: AdminUser[];
  total: number;
  page: number;
  pageSize: number;
};
