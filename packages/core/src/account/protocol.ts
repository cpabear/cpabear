// What the account and admin pages (apps/web/src/components/Dashboard) and the
// Worker (apps/web/worker/account.ts, apps/web/worker/history.ts, apps/web/worker/admin.ts) send each
// other. Both sides import this file, so keep it free of browser and Worker
// APIs.

import { PROVIDERS, type Provider } from "../ask-ai/protocol";

export const DASHBOARD_API = {
  account: "/api/account",
  history: "/api/history",
  historySettings: "/api/history/settings",
  adminUsers: "/api/admin/users",
  adminHistory: "/api/admin/history",
  adminUsage: "/api/admin/usage",
  adminTraffic: "/api/admin/traffic",
} as const;

/** How much history the book keeps for each reader. */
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

/** The ways to sign in: the providers, and an email and password. */
export const SIGN_IN_METHODS = [...PROVIDERS, "credential"] as const;
export type SignInMethod = (typeof SIGN_IN_METHODS)[number];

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
  /** The providers this site offers for sign-in. */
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
  /** The page's path, such as /textbooks/far/assets/inventory. A practice session's
   *  has its query. */
  path: string;
  /** The chapter's uid; a practice set takes its chapter's, and a session
   *  from several chapters is "practice-session". */
  uid: string;
  kind: HistoryKind;
  /** The exam section's code in lowercase, such as "far". */
  exam: string | null;
  /** The part of the book, such as "Assets". */
  part: string | null;
  title: string;
  /** When the reader opened it, or last answered a question in it, in
   *  milliseconds since the epoch. */
  viewedAt: number;
  /** For practice, how it went. */
  results: PracticeResults | null;
};

export type HistoryList = {
  entries: HistoryEntry[];
  /** Entries matching the request, across all pages. */
  total: number;
  paused: boolean;
};

/** What a reader did in one run of a practice set or session. */
export type PracticeResults = {
  mcq: { total: number; answered: number; correct: number };
  /** `answered` counts simulations; the rest, their responses. */
  tbs: { total: number; answered: number; responses: number; correct: number };
  /** In a session, the ID of the question the reader was last on. */
  at?: string;
};

/** A page opened, or a run of practice, whose entry each request updates. */
export type HistoryRecordRequest = { path: string; run?: string; results?: PracticeResults };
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

/** Whose entry it is, on the admin pages. */
export type AdminReader = Pick<AdminUser, "id" | "name" | "email" | "image">;

export type AdminHistoryList = {
  entries: (HistoryEntry & { user: AdminReader })[];
  /** Entries matching the request, across all pages. */
  total: number;
  /** The one reader the request asked for, if any. */
  user: (AdminReader & { paused: boolean }) | null;
};

/** The periods the Ask AI usage page covers, in days, today included. */
export const USAGE_DAYS = [7, 30, 90] as const;
export type UsageDays = (typeof USAGE_DAYS)[number];

/** Questions to Ask AI, by how they were asked (AskWay in
 *  site-data/protocol.ts). */
export type AskedCounts = {
  /** All of them. */
  questions: number;
  /** In the reader's own words. */
  typed: number;
  /** Suggested questions, which the model answered, or a saved answer did. Saved
   *  answers cost nothing, and are counted only for readers who allow data
   *  about how they use the site, with or without an account. */
  suggested: number;
  saved: number;
  /** Picked from the follow-up questions offered under an answer. */
  followups: number;
};

export type UsageCounts = AskedCounts & {
  /** Tokens sent to the model, cached or not, and the cached ones alone. */
  inputTokens: number;
  cachedTokens: number;
  outputTokens: number;
  /** Ratings given, of live and saved answers. */
  up: number;
  down: number;
};

export type AdminUsage = {
  days: UsageDays;
  /** `guests` is the questions of readers without an account. */
  totals: UsageCounts & { readers: number; guests: number };
  /** Every day of the period (UTC), oldest first. */
  daily: (AskedCounts & { day: string; readers: number })[];
  /** Each suggested question, the most asked first. */
  presets: {
    id: string;
    label: string;
    suggested: number;
    saved: number;
    up: number;
    down: number;
  }[];
  /** Readers who asked or rated something, the most questions first. */
  users: (AdminReader & UsageCounts & { lastDay: string | null })[];
  /** How many readers there are, across all pages. */
  total: number;
  page: number;
  pageSize: number;
};
