import {
  ADMIN_FILTERS,
  ADMIN_PAGE_SIZE,
  TEST_EMAIL_DOMAIN,
  HISTORY,
  SIGN_IN_METHODS,
  USAGE_DAYS,
  type AdminFilter,
  type AdminHistoryList,
  type AdminReader,
  type AdminUsage,
  type AdminUser,
  type AdminUserList,
  type SignInMethod,
} from "@cpabear/core/account/protocol";
import { presetById } from "@cpabear/core/ask-ai/presets";
import { parseSavedId } from "@cpabear/core/ask-ai/saved";
import { currentUser, signInReady, type SessionUser } from "./auth";
import type { Env } from "./env";
import { ENTRY_COLUMNS, historyEntry, kindParam, retentionCutoff, type EntryRow } from "./history";
import { apiError, json } from "./http";
import { isAdmin } from "./plans";
import { utcDay } from "./usage";

// What the admin pages read. Only admins may call these, checked against D1
// rather than the session cookie, and not while browsing as a reader.
//
// GET /api/admin/users: the readers' accounts for the admin pages (/admin
// and /admin/test-users), newest first, 25 to a page, with what better-auth's
// own list leaves out: how each signs in, when they were last active, how
// many Ask AI questions they have asked, and how long their reading history
// is. Query: q (part of a name or email), filter (all, admins, banned, or
// test), and page (from 0). The changes themselves (ban, impersonate, remove,
// role, and creating test users) go through better-auth's admin routes under
// /api/auth/admin/, which check the role too.
//
// GET /api/admin/history: every reader's history for /admin/history, newest
// first. Query: user (one reader's ID), q (part of a name or email), kind
// (chapter or practice), and offset.
//
// GET /api/admin/usage: how much readers use Ask AI, for /admin/usage: totals,
// questions by day, each suggested question, and readers by questions asked. It
// counts questions, and worker/adminStudy.ts lists them. Query: days
// (USAGE_DAYS) and page (from 0).

type Row = {
  id: string;
  name: string;
  email: string;
  image: string | null;
  emailVerified: number;
  role: string | null;
  plan: string | null;
  banned: number | null;
  banReason: string | null;
  banExpires: string | null;
  createdAt: string;
  methods: string | null;
  sessionSeen: string | null;
  historySeen: number | null;
  questions: number;
  history: number;
};

function iso(value: string | number | null): string | null {
  if (value === null) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

/** A LIKE pattern for text anywhere in a value, with % and _ taken
 *  literally. */
export function containing(text: string): string {
  return `%${text.toLowerCase().replace(/[\\%_]/g, (c) => `\\${c}`)}%`;
}

/** The admin who sent the request, or the answer to someone who may not use
 *  the admin pages. */
export async function adminOrRefusal(request: Request, env: Env): Promise<SessionUser | Response> {
  if (!signInReady(request, env)) {
    return apiError(503, "unavailable", "Sign-in is not set up yet.");
  }
  const user = await currentUser(request, env, { fresh: true });
  if (!user) return apiError(401, "signin", "Sign in to use the admin pages.");
  if (!isAdmin(user, env) || user.impersonatedBy) {
    return apiError(403, "invalid", "Only admins can use the admin pages.");
  }
  return user;
}

/** A page or an offset in the query: a whole number, from 0. */
export function numberParam(params: URLSearchParams, name: string): number {
  return Math.max(0, Number.parseInt(params.get(name) ?? "0", 10) || 0);
}

export const totalOf = (result: D1Result): number =>
  (result.results[0] as { total: number } | undefined)?.total ?? 0;

export async function handleAdminUsers(request: Request, env: Env): Promise<Response> {
  const admin = await adminOrRefusal(request, env);
  if (admin instanceof Response) return admin;

  const params = new URL(request.url).searchParams;
  const q = (params.get("q") ?? "").trim().slice(0, 200);
  const filterParam = params.get("filter") ?? "all";
  const filter: AdminFilter = (ADMIN_FILTERS as readonly string[]).includes(filterParam)
    ? (filterParam as AdminFilter)
    : "all";
  const page = numberParam(params, "page");

  const where = `(?1 = '' or lower("u"."name") like ?2 escape '\\' or lower("u"."email") like ?2 escape '\\')
    and (?3 <> 'admins' or "u"."role" = 'admin')
    and (?3 <> 'banned' or "u"."banned" = 1)
    and (?3 <> 'test' or lower("u"."email") like ?4)`;
  const bind = [q, containing(q), filter, `%@${TEST_EMAIL_DOMAIN}`] as const;

  const [rows, count] = await env.DB.batch([
    env.DB.prepare(
      `select "u"."id", "u"."name", "u"."email", "u"."image", "u"."emailVerified",
              "u"."role", "u"."plan", "u"."banned", "u"."banReason", "u"."banExpires",
              "u"."createdAt",
              (select group_concat("providerId") from "account" where "userId" = "u"."id") as "methods",
              (select max("updatedAt") from "session"
                where "userId" = "u"."id" and "impersonatedBy" is null) as "sessionSeen",
              (select max("viewed_at") from "reading_history" where "user_id" = "u"."id") as "historySeen",
              (select coalesce(sum("questions"), 0) from "ai_usage" where "user_id" = "u"."id") as "questions",
              (select count(*) from "reading_history" where "user_id" = "u"."id") as "history"
       from "user" "u"
       where ${where}
       order by "u"."createdAt" desc, "u"."id"
       limit ?5 offset ?6`,
    ).bind(...bind, ADMIN_PAGE_SIZE, page * ADMIN_PAGE_SIZE),
    env.DB.prepare(`select count(*) as "total" from "user" "u" where ${where}`).bind(...bind),
  ]);

  const users: AdminUser[] = (rows.results as Row[]).map((row) => {
    const seen = [iso(row.sessionSeen), iso(row.historySeen)]
      .filter((value): value is string => value !== null)
      .sort();
    return {
      id: row.id,
      name: row.name,
      email: row.email,
      image: row.image,
      emailVerified: row.emailVerified === 1,
      role: row.role ?? "user",
      plan: row.plan ?? "free",
      banned: row.banned === 1,
      banReason: row.banReason,
      banExpires: iso(row.banExpires),
      createdAt: iso(row.createdAt) ?? row.createdAt,
      lastActiveAt: seen.at(-1) ?? null,
      methods: (row.methods ?? "")
        .split(",")
        .filter((method): method is SignInMethod =>
          (SIGN_IN_METHODS as readonly string[]).includes(method),
        ),
      questions: row.questions,
      history: row.history,
    };
  });
  const body: AdminUserList = {
    users,
    total: totalOf(count),
    page,
    pageSize: ADMIN_PAGE_SIZE,
  };
  return json(body);
}

export async function handleAdminHistory(request: Request, env: Env): Promise<Response> {
  const admin = await adminOrRefusal(request, env);
  if (admin instanceof Response) return admin;

  const params = new URL(request.url).searchParams;
  const reader = params.get("user");
  const q = (params.get("q") ?? "").trim().slice(0, 200);
  const from = `from "reading_history" "h" join "user" "u" on "u"."id" = "h"."user_id"
    where "h"."viewed_at" >= ?1 and (?2 is null or "h"."user_id" = ?2)
      and (?3 is null or "h"."kind" = ?3)
      and (?4 = '' or lower("u"."name") like ?5 escape '\\' or lower("u"."email") like ?5 escape '\\')`;
  const bind = [retentionCutoff(Date.now()), reader, kindParam(params), q, containing(q)] as const;

  const [rows, count, one] = await env.DB.batch([
    env.DB.prepare(
      `select ${ENTRY_COLUMNS}, "u"."id" as "userId", "u"."name", "u"."email", "u"."image"
       ${from} order by "h"."viewed_at" desc, "h"."id" desc limit ?6 offset ?7`,
    ).bind(...bind, HISTORY.pageSize, numberParam(params, "offset")),
    env.DB.prepare(`select count(*) as "total" ${from}`).bind(...bind),
    env.DB.prepare(
      `select "u"."id", "u"."name", "u"."email", "u"."image",
              coalesce("s"."paused", 0) as "paused"
       from "user" "u" left join "reading_history_setting" "s" on "s"."user_id" = "u"."id"
       where "u"."id" = ?1`,
    ).bind(reader ?? ""),
  ]);

  const found = one.results[0] as (AdminReader & { paused: number }) | undefined;
  const body: AdminHistoryList = {
    entries: (rows.results as (EntryRow & Omit<AdminReader, "id"> & { userId: string })[]).map(
      (row) => ({
        ...historyEntry(row),
        user: { id: row.userId, name: row.name, email: row.email, image: row.image },
      }),
    ),
    total: totalOf(count),
    user: found ? { ...found, paused: found.paused === 1 } : null,
  };
  return json(body);
}

const DAY = 24 * 60 * 60 * 1000;

/** How a question in a chat (a row "q" of ai_message) was asked: AskWay in
 *  packages/core/src/site-data/protocol.ts, but for the saved answers. */
export const ASKED_HOW = `case when "q"."prompt_id" is not null then 'suggested'
  when json_extract("q"."context", '$.followup') then 'followup' else 'typed' end`;

/** Each question "q" in a chat "c", with its answer "a", if it has one. A
 *  question that a saved answer answered is in a chat only when the reader
 *  went on to ask something else, and has "a"."saved_id". */
export const ASKED_FROM = `from "ai_message" "q"
  join "ai_conversation" "c" on "c"."id" = "q"."conversation_id"
  left join "ai_message" "a" on "a"."conversation_id" = "q"."conversation_id"
    and "a"."seq" = "q"."seq" + 1 and "a"."role" = 'assistant'`;

export async function handleAdminUsage(request: Request, env: Env): Promise<Response> {
  const admin = await adminOrRefusal(request, env);
  if (admin instanceof Response) return admin;

  const params = new URL(request.url).searchParams;
  const days = USAGE_DAYS.find((n) => String(n) === params.get("days")) ?? 30;
  const page = numberParam(params, "page");
  // Midnight UTC, `days` days back, today included.
  const since = Date.parse(utcDay()) - (days - 1) * DAY;

  // One row for each question: the ones the model answered, from the chats, and
  // the ones a saved answer did, from the data about how people use the site.
  const asked = `"asked" as (
      select "c"."user_id", "q"."created_at", ${ASKED_HOW} as "how", "q"."prompt_id" as "preset",
             coalesce("a"."input_tokens", 0) + coalesce("a"."cache_read_tokens", 0)
               + coalesce("a"."cache_write_tokens", 0) as "input",
             coalesce("a"."cache_read_tokens", 0) as "cached",
             coalesce("a"."output_tokens", 0) as "output"
      ${ASKED_FROM}
      where "q"."role" = 'user' and "a"."saved_id" is null and "q"."created_at" >= ?1
      union all
      select "user_id", "created_at", 'saved', json_extract("data", '$.preset'), 0, 0, 0
      from "site_event"
      where "kind" = 'ask' and "improve" = 1 and "created_at" >= ?1
        and json_extract("data", '$.how') = 'saved'
    )`;
  const counts = `count(*) as "questions",
    coalesce(sum("how" = 'typed'), 0) as "typed",
    coalesce(sum("how" = 'suggested'), 0) as "suggested",
    coalesce(sum("how" = 'saved'), 0) as "saved",
    coalesce(sum("how" = 'followup'), 0) as "followups"`;
  const tokens = `coalesce(sum("input"), 0) as "inputTokens",
    coalesce(sum("cached"), 0) as "cachedTokens",
    coalesce(sum("output"), 0) as "outputTokens"`;
  const day = `date("created_at" / 1000, 'unixepoch')`;
  const rated = `"rated" as (
      select "user_id", sum("rating" = 1) as "up", sum("rating" = -1) as "down"
      from (select "user_id", "rating" from "ai_feedback" where "created_at" >= ?1
            union all
            select "user_id", "rating" from "ai_saved_feedback" where "created_at" >= ?1)
      group by "user_id"
    )`;
  // Everyone with an account who asked or rated anything in the period.
  const readers = `with ${asked}, ${rated}, "reader" as (
      select "u"."id", "u"."name", "u"."email", "u"."image",
             coalesce("n"."questions", 0) as "questions", coalesce("n"."typed", 0) as "typed",
             coalesce("n"."suggested", 0) as "suggested", coalesce("n"."saved", 0) as "saved",
             coalesce("n"."followups", 0) as "followups",
             coalesce("n"."inputTokens", 0) as "inputTokens",
             coalesce("n"."cachedTokens", 0) as "cachedTokens",
             coalesce("n"."outputTokens", 0) as "outputTokens", "n"."lastDay",
             coalesce("r"."up", 0) as "up", coalesce("r"."down", 0) as "down"
      from "user" "u"
      left join (select "user_id", ${counts}, ${tokens}, max(${day}) as "lastDay"
                 from "asked" where "user_id" is not null group by "user_id") "n"
        on "n"."user_id" = "u"."id"
      left join "rated" "r" on "r"."user_id" = "u"."id"
      where "n"."user_id" is not null or "r"."user_id" is not null
    )`;
  const [rows, all, sums, daily, presets, ratings] = await env.DB.batch([
    env.DB.prepare(
      `${readers} select * from "reader"
       order by "questions" desc, "outputTokens" desc, "id" limit ?2 offset ?3`,
    ).bind(since, ADMIN_PAGE_SIZE, page * ADMIN_PAGE_SIZE),
    env.DB.prepare(
      `${readers} select count(*) as "total", coalesce(sum("questions" > 0), 0) as "readers",
         coalesce(sum("up"), 0) as "up", coalesce(sum("down"), 0) as "down" from "reader"`,
    ).bind(since),
    env.DB.prepare(
      `with ${asked} select ${counts}, ${tokens},
         coalesce(sum("user_id" is null), 0) as "guests" from "asked"`,
    ).bind(since),
    env.DB.prepare(
      `with ${asked} select ${day} as "day", ${counts},
         count(distinct "user_id") as "readers" from "asked" group by 1`,
    ).bind(since),
    env.DB.prepare(
      `with ${asked} select "preset" as "id", coalesce(sum("how" = 'suggested'), 0) as "suggested",
         coalesce(sum("how" = 'saved'), 0) as "saved"
       from "asked" where "preset" is not null group by "preset"`,
    ).bind(since),
    // Ratings of answers to suggested questions. A saved answer's ID names its
    // question (packages/core/src/ask-ai/saved.ts).
    env.DB.prepare(
      `select "q"."prompt_id" as "preset", null as "saved",
              sum("f"."rating" = 1) as "up", sum("f"."rating" = -1) as "down"
       from "ai_feedback" "f" join "ai_message" "a" on "a"."id" = "f"."message_id"
       join "ai_message" "q" on "q"."conversation_id" = "a"."conversation_id"
         and "q"."seq" = "a"."seq" - 1
       where "f"."created_at" >= ?1 and "q"."prompt_id" is not null group by "q"."prompt_id"
       union all
       select null, "saved_id", sum("rating" = 1), sum("rating" = -1)
       from "ai_saved_feedback" where "created_at" >= ?1 group by "saved_id"`,
    ).bind(since),
  ]);

  const { total, ...people } = all.results[0] as Pick<
    AdminUsage["totals"],
    "readers" | "up" | "down"
  > & { total: number };
  const byDay = new Map((daily.results as AdminUsage["daily"]).map((row) => [row.day, row]));
  const none = { questions: 0, typed: 0, suggested: 0, saved: 0, followups: 0 };
  const byPreset = new Map<string, AdminUsage["presets"][number]>();
  const preset = (id: string) => {
    let row = byPreset.get(id);
    if (!row) {
      row = { id, label: presetById(id)?.label ?? id, suggested: 0, saved: 0, up: 0, down: 0 };
      byPreset.set(id, row);
    }
    return row;
  };
  for (const { id, ...row } of presets.results as { id: string; suggested: number; saved: number }[])
    Object.assign(preset(id), row);
  const given = ratings.results as {
    preset: string | null;
    saved: string | null;
    up: number;
    down: number;
  }[];
  for (const row of given) {
    const id = row.preset ?? parseSavedId(row.saved ?? "")?.preset;
    if (!id) continue;
    preset(id).up += row.up;
    preset(id).down += row.down;
  }

  const body: AdminUsage = {
    days,
    totals: { ...(sums.results[0] as Omit<AdminUsage["totals"], keyof typeof people>), ...people },
    daily: Array.from({ length: days }, (_, i) => {
      const date = utcDay(new Date(since + i * DAY));
      return byDay.get(date) ?? { day: date, readers: 0, ...none };
    }),
    presets: [...byPreset.values()].sort(
      (a, b) => b.suggested + b.saved - a.suggested - a.saved || a.label.localeCompare(b.label),
    ),
    users: rows.results as AdminUsage["users"],
    total,
    page,
    pageSize: ADMIN_PAGE_SIZE,
  };
  return json(body);
}
