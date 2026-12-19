import {
  HISTORY,
  type HistoryEntry,
  type HistoryKind,
  type HistoryList,
  type HistoryRecordRequest,
  type HistorySettingsRequest,
} from "../src/components/Dashboard/protocol";
import { currentUser } from "./auth";
import { loadPage, pageAtPath } from "./context";
import type { Env } from "./env";
import { apiError, fromOwnSite, json, readJson } from "./http";

// A signed-in reader's reading history: the chapters and practice sets they
// opened, newest first, for the history page (/account/history).
//
//   POST   /api/history           record a page (src/clientModules/history.ts)
//   GET    /api/history           list entries, newest first
//   DELETE /api/history?id=<id>   remove one entry; with no id, all of them
//   POST   /api/history/settings  pause or resume recording
//
// The browser sends only the page's path. The Worker looks it up in the
// build's paths.json and reads the chapter's title, exam section, and part
// from the build (plugins/ask-ai-context.ts), so only real book pages are
// kept, under the book's own titles. Nothing is recorded while an admin
// browses as the reader (impersonation) or while the reader has paused it.
//
// The table keeps HISTORY.retentionDays of history and a reader's newest
// HISTORY.maxEntries entries. Each write trims the reader's own entries to
// both limits and deletes a batch of anyone's expired entries, so the table
// stays trimmed without a scheduled job; reads skip anything past the
// retention window that is still waiting to go.

const DAY = 24 * 60 * 60 * 1000;
const PATH_MAX = 300;
/** Expired entries deleted per write, across all readers. */
const SWEEP = 200;

function retentionCutoff(now: number): number {
  return now - HISTORY.retentionDays * DAY;
}

function normalizePath(path: string): string {
  let normalized = path.split(/[?#]/)[0];
  try {
    normalized = decodeURI(normalized);
  } catch {
    // Keep the path as sent.
  }
  return normalized.length > 1 ? normalized.replace(/\/+$/, "") : normalized;
}

export async function handleHistory(
  request: Request,
  env: Env,
  pathname: string,
): Promise<Response> {
  const { method } = request;
  if (method !== "GET" && !fromOwnSite(request, env)) {
    return apiError(403, "origin", "Only the book's own pages can change history.");
  }
  const user = await currentUser(request, env);
  if (!user) return apiError(401, "signin", "Sign in to keep a reading history.");

  if (pathname === "/api/history/settings" && method === "POST") {
    if (user.impersonatedBy) return impersonating();
    const body = await readJson<HistorySettingsRequest>(request);
    if (!body || typeof body.paused !== "boolean") {
      return apiError(400, "invalid", "The setting is not valid.");
    }
    await env.DB.prepare(
      `insert into "reading_history_setting" ("user_id", "paused", "updated_at")
       values (?1, ?2, ?3)
       on conflict ("user_id") do update set "paused" = ?2, "updated_at" = ?3`,
    )
      .bind(user.id, body.paused ? 1 : 0, Date.now())
      .run();
    return json({ paused: body.paused });
  }
  if (pathname !== "/api/history") return apiError(404, "not-found", "Not found.");

  if (method === "POST") return record(request, env, user.id, user.impersonatedBy);
  if (method === "GET") return list(request, env, user.id);
  if (method === "DELETE") {
    if (user.impersonatedBy) return impersonating();
    return remove(request, env, user.id);
  }
  return apiError(404, "not-found", "Not found.");
}

function impersonating(): Response {
  return apiError(403, "invalid", "Stop impersonating to change this reader's history.");
}

async function record(
  request: Request,
  env: Env,
  userId: string,
  impersonatedBy: string | null,
): Promise<Response> {
  const body = await readJson<HistoryRecordRequest>(request);
  if (!body || typeof body.path !== "string" || !body.path.startsWith("/")) {
    return apiError(400, "invalid", "The page is not valid.");
  }
  // An admin's browsing as a reader stays out of the reader's history.
  if (impersonatedBy) return new Response(null, { status: 204 });

  const path = normalizePath(body.path.slice(0, PATH_MAX));
  const uid = await pageAtPath(env, path);
  const page = uid ? await loadPage(env, uid) : null;
  // Not a chapter or a practice set: nothing to keep.
  if (!uid || !page) return new Response(null, { status: 204 });

  const kind: HistoryKind = path.startsWith("/practice/") ? "practice" : "chapter";
  const now = Date.now();
  const mergeAfter = now - HISTORY.mergeMinutes * 60 * 1000;
  const cutoff = retentionCutoff(now);
  const notPaused = `not exists (select 1 from "reading_history_setting"
    where "user_id" = ?1 and "paused" = 1)`;
  const newest = `(select "id" from "reading_history" where "user_id" = ?1
    order by "viewed_at" desc, "id" desc limit 1)`;

  await env.DB.batch([
    // The same page again soon after: move the newest entry's time.
    env.DB.prepare(
      `update "reading_history" set "viewed_at" = ?3
       where "id" = ${newest} and "path" = ?2 and "viewed_at" > ?4 and ${notPaused}`,
    ).bind(userId, path, now, mergeAfter),
    // Otherwise a new entry. (After the update above, a merged entry's time
    // is now, so this adds nothing.)
    env.DB.prepare(
      `insert into "reading_history"
         ("user_id", "path", "page_uid", "kind", "exam", "part", "title", "viewed_at")
       select ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8
       where ${notPaused} and not exists (
         select 1 from "reading_history"
         where "id" = ${newest} and "path" = ?2 and "viewed_at" > ?9)`,
    ).bind(userId, path, uid, kind, page.exam ? page.exam.toLowerCase() : null, page.part, page.title, now, mergeAfter),
    // Keep the reader's history inside both limits.
    env.DB.prepare(
      `delete from "reading_history" where "user_id" = ?1 and "viewed_at" < ?2`,
    ).bind(userId, cutoff),
    env.DB.prepare(
      `delete from "reading_history" where "id" in (
         select "id" from "reading_history" where "user_id" = ?1
         order by "viewed_at" desc, "id" desc limit -1 offset ?2)`,
    ).bind(userId, HISTORY.maxEntries),
    // And a batch of anyone's expired entries.
    env.DB.prepare(
      `delete from "reading_history" where "id" in (
         select "id" from "reading_history" where "viewed_at" < ?1 limit ?2)`,
    ).bind(cutoff, SWEEP),
  ]);
  return new Response(null, { status: 204 });
}

type Row = {
  id: number;
  path: string;
  page_uid: string;
  kind: HistoryKind;
  exam: string | null;
  part: string | null;
  title: string;
  viewed_at: number;
};

async function list(request: Request, env: Env, userId: string): Promise<Response> {
  const params = new URL(request.url).searchParams;
  const offset = Math.max(0, Number.parseInt(params.get("offset") ?? "0", 10) || 0);
  const kind = params.get("kind");
  const kindFilter = kind === "chapter" || kind === "practice" ? kind : null;
  const cutoff = retentionCutoff(Date.now());
  const where = `"user_id" = ?1 and "viewed_at" >= ?2 and (?3 is null or "kind" = ?3)`;

  const [rows, count, setting] = await env.DB.batch([
    env.DB.prepare(
      `select "id", "path", "page_uid", "kind", "exam", "part", "title", "viewed_at"
       from "reading_history" where ${where}
       order by "viewed_at" desc, "id" desc limit ?4 offset ?5`,
    ).bind(userId, cutoff, kindFilter, HISTORY.pageSize, offset),
    env.DB.prepare(
      `select count(*) as "total" from "reading_history" where ${where}`,
    ).bind(userId, cutoff, kindFilter),
    env.DB.prepare(
      `select "paused" from "reading_history_setting" where "user_id" = ?1`,
    ).bind(userId),
  ]);

  const entries: HistoryEntry[] = (rows.results as Row[]).map((row) => ({
    id: row.id,
    path: row.path,
    uid: row.page_uid,
    kind: row.kind,
    exam: row.exam,
    part: row.part,
    title: row.title,
    viewedAt: row.viewed_at,
  }));
  const total = (count.results[0] as { total: number } | undefined)?.total ?? 0;
  const paused = (setting.results[0] as { paused: number } | undefined)?.paused === 1;
  const body: HistoryList = { entries, total, paused };
  return json(body);
}

async function remove(request: Request, env: Env, userId: string): Promise<Response> {
  const id = new URL(request.url).searchParams.get("id");
  if (id === null) {
    await env.DB.prepare(`delete from "reading_history" where "user_id" = ?1`)
      .bind(userId)
      .run();
    return json({ removed: "all" });
  }
  const entryId = Number.parseInt(id, 10);
  if (!Number.isSafeInteger(entryId)) {
    return apiError(400, "invalid", "The entry is not valid.");
  }
  await env.DB.prepare(
    `delete from "reading_history" where "id" = ?1 and "user_id" = ?2`,
  )
    .bind(entryId, userId)
    .run();
  return json({ removed: entryId });
}

/** How many entries a reader has, and whether recording is paused. */
export async function historySummary(
  env: Env,
  userId: string,
): Promise<{ entries: number; paused: boolean }> {
  const [count, setting] = await env.DB.batch([
    env.DB.prepare(
      `select count(*) as "total" from "reading_history"
       where "user_id" = ?1 and "viewed_at" >= ?2`,
    ).bind(userId, retentionCutoff(Date.now())),
    env.DB.prepare(
      `select "paused" from "reading_history_setting" where "user_id" = ?1`,
    ).bind(userId),
  ]);
  return {
    entries: (count.results[0] as { total: number } | undefined)?.total ?? 0,
    paused: (setting.results[0] as { paused: number } | undefined)?.paused === 1,
  };
}
