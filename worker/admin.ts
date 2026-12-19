import {
  ADMIN_FILTERS,
  ADMIN_PAGE_SIZE,
  TEST_EMAIL_DOMAIN,
  type AdminFilter,
  type AdminUser,
  type AdminUserList,
  type SignInMethod,
} from "../src/components/Dashboard/protocol";
import { currentUser, signInReady } from "./auth";
import type { Env } from "./env";
import { apiError, json } from "./http";
import { isAdmin } from "./plans";

// GET /api/admin/users: the readers' accounts for the admin pages (/admin
// and /admin/test-users), newest first, 25 to a page, with what better-auth's
// own list leaves out: how each signs in, when they were last active, how
// many Ask AI questions they have asked, and how long their reading history
// is. Query: q (part of a name or email), filter (all, admins, banned, or
// test), and page (from 0). Only admins may call it, checked against D1
// rather than the session cookie. The changes themselves (ban, impersonate,
// remove, role, and creating test users) go through better-auth's admin
// routes under /api/auth/admin/, which check the role too.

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
function containing(text: string): string {
  return `%${text.toLowerCase().replace(/[\\%_]/g, (c) => `\\${c}`)}%`;
}

export async function handleAdminUsers(request: Request, env: Env): Promise<Response> {
  if (!signInReady(request, env)) {
    return apiError(503, "unavailable", "Sign-in is not set up yet.");
  }
  const user = await currentUser(request, env, { fresh: true });
  if (!user) return apiError(401, "signin", "Sign in to use the admin pages.");
  if (!isAdmin(user, env) || user.impersonatedBy) {
    return apiError(403, "invalid", "Only admins can see the readers' accounts.");
  }

  const params = new URL(request.url).searchParams;
  const q = (params.get("q") ?? "").trim().slice(0, 200);
  const filterParam = params.get("filter") ?? "all";
  const filter: AdminFilter = (ADMIN_FILTERS as readonly string[]).includes(filterParam)
    ? (filterParam as AdminFilter)
    : "all";
  const page = Math.max(0, Number.parseInt(params.get("page") ?? "0", 10) || 0);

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
          ["google", "github", "credential"].includes(method),
        ),
      questions: row.questions,
      history: row.history,
    };
  });
  const body: AdminUserList = {
    users,
    total: (count.results[0] as { total: number } | undefined)?.total ?? 0,
    page,
    pageSize: ADMIN_PAGE_SIZE,
  };
  return json(body);
}
