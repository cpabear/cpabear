import {
  HISTORY,
  type HistoryEntry,
  type HistoryKind,
  type HistoryList,
  type HistoryRecordRequest,
  type HistorySettingsRequest,
  type PracticeResults,
} from "@cpabear/core/account/protocol";
import {
  questionSession,
  readPlace,
  readQuestion,
  readSession,
  SESSION_PATH,
  type Session,
} from "@cpabear/core/practice/session";
import { currentUser } from "./auth";
import { loadPage, loadPracticeCatalog, loadQuestion, pageAtPath } from "./context";
import type { Env } from "./env";
import { apiError, fromOwnSite, json, readJson } from "./http";

// A signed-in reader's history: the chapters they opened and the practice they
// did, newest first, for the history page (/account/history).
//
//   POST   /api/history           record a chapter (src/clientModules/history.ts)
//                                 or a run of practice
//                                 (src/components/Practice/record.ts)
//   GET    /api/history           list entries, newest first
//   DELETE /api/history?id=<id>   remove one entry; with no id, all of them
//   POST   /api/history/settings  pause or resume recording
//
// The browser sends only the page's path. The Worker looks it up in the
// build's paths.json and reads the chapter's title, exam section, and part
// from the build (plugins/ask-ai-context.ts), so only real book pages are
// kept, under the book's own titles. A practice session is named from the
// chapters in its address, checked against the build's catalog
// (plugins/practice-pages.ts). Nothing is recorded while an admin browses as
// the reader (impersonation) or while the reader has paused it.
//
// Practice comes with an ID for its run and the results so far. Each request
// for a run updates its one entry, so an entry's time is when the reader last
// answered, or left a session. A session's address holds the seed of its order
// and which questions it was drawn from (packages/core/src/practice/session.ts), and its results the
// question the reader was on, so an entry opens the same questions, there.
//
// The table keeps HISTORY.retentionDays of history and a reader's newest
// HISTORY.maxEntries entries. Each write trims the reader's own entries to
// both limits and deletes a batch of anyone's expired entries, so the table
// stays trimmed without a scheduled job; reads skip anything past the
// retention window that is still waiting to go.

const DAY = 24 * 60 * 60 * 1000;
const PATH_MAX = 300;
/** A practice session's address can name most of the book's chapters. */
const SESSION_MAX = 16_000;
const RUN = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/;
/** More questions than the book has. */
const COUNT_MAX = 100_000;
/** Expired entries deleted per write, across all readers. */
const SWEEP = 200;

export function retentionCutoff(now: number): number {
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
  if (!user) return apiError(401, "signin", "Sign in to keep a history.");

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

/** What an entry says about the page it is for. */
type Subject = {
  path: string;
  uid: string;
  kind: HistoryKind;
  exam: string | null;
  part: string | null;
  title: string;
};

/** The practice session a query asks for. One of a single question is named
 *  from the chapter that the build has it in. */
async function sessionAt(env: Env, query: string): Promise<Session | null> {
  const catalog = await loadPracticeCatalog(env);
  const id = readQuestion(query);
  if (!id) return readSession(catalog, query);
  const question = await loadQuestion(env, id);
  return question && questionSession(catalog, id, question.page);
}

/** The chapter, practice set, or practice session at a path, or null when it
 *  is none of them. */
async function subjectAt(env: Env, sent: string): Promise<Subject | null> {
  if (sent.startsWith(`${SESSION_PATH}?`)) {
    const query = sent.slice(SESSION_PATH.length, SESSION_MAX);
    const session = await sessionAt(env, query);
    if (!session) return null;
    const { picks } = session;
    const chapters = picks.flatMap((pick) => pick.chapters);
    return {
      path: session.url,
      uid: chapters.length === 1 ? chapters[0].uid : "practice-session",
      kind: "practice",
      exam: picks.length === 1 ? picks[0].exam : null,
      part: null,
      title: session.name,
    };
  }
  const path = normalizePath(sent.slice(0, PATH_MAX));
  const uid = await pageAtPath(env, path);
  const page = uid ? await loadPage(env, uid) : null;
  if (!uid || !page) return null;
  return {
    path,
    uid,
    kind: path.startsWith("/practice/") ? "practice" : "chapter",
    exam: page.exam ? page.exam.toLowerCase() : null,
    part: page.part,
    title: page.title,
  };
}

/** The results a request sent, or null when they do not add up. */
function readResults(value: unknown): PracticeResults | null {
  const { mcq, tbs, at } = (value ?? {}) as Partial<PracticeResults>;
  const place = readPlace(at);
  if (!mcq || !tbs) return null;
  const inOrder = (...counts: number[]) =>
    counts.every(
      (n, i) => Number.isInteger(n) && n >= 0 && n <= (i === 0 ? COUNT_MAX : counts[i - 1]),
    );
  if (!inOrder(mcq.total, mcq.answered, mcq.correct)) return null;
  if (!inOrder(tbs.total, tbs.answered) || !inOrder(tbs.responses, tbs.correct)) return null;
  return {
    mcq: { total: mcq.total, answered: mcq.answered, correct: mcq.correct },
    tbs: {
      total: tbs.total,
      answered: tbs.answered,
      responses: tbs.responses,
      correct: tbs.correct,
    },
    ...(place ? { at: place } : null),
  };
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

  const subject = await subjectAt(env, body.path);
  // Not a chapter or practice: nothing to keep.
  if (!subject) return new Response(null, { status: 204 });
  if (subject.kind === "chapter") {
    await env.DB.batch([...chapterEntry(env, userId, subject), ...trim(env, userId)]);
    return new Response(null, { status: 204 });
  }
  const results = readResults(body.results);
  if (!results || typeof body.run !== "string" || !RUN.test(body.run)) {
    return apiError(400, "invalid", "The results are not valid.");
  }
  await env.DB.batch([
    ...practiceEntry(env, userId, subject, body.run, results),
    ...trim(env, userId),
  ]);
  return new Response(null, { status: 204 });
}

const NOT_PAUSED = `not exists (select 1 from "reading_history_setting"
  where "user_id" = ?1 and "paused" = 1)`;
const NEWEST = `(select "id" from "reading_history" where "user_id" = ?1
  order by "viewed_at" desc, "id" desc limit 1)`;

function chapterEntry(env: Env, userId: string, subject: Subject): D1PreparedStatement[] {
  const { path, uid, kind, exam, part, title } = subject;
  const now = Date.now();
  const mergeAfter = now - HISTORY.mergeMinutes * 60 * 1000;
  return [
    // The same page again soon after: move the newest entry's time.
    env.DB.prepare(
      `update "reading_history" set "viewed_at" = ?3
       where "id" = ${NEWEST} and "path" = ?2 and "viewed_at" > ?4 and ${NOT_PAUSED}`,
    ).bind(userId, path, now, mergeAfter),
    // Otherwise a new entry. (After the update above, a merged entry's time
    // is now, so this adds nothing.)
    env.DB.prepare(
      `insert into "reading_history"
         ("user_id", "path", "page_uid", "kind", "exam", "part", "title", "viewed_at")
       select ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8
       where ${NOT_PAUSED} and not exists (
         select 1 from "reading_history"
         where "id" = ${NEWEST} and "path" = ?2 and "viewed_at" > ?9)`,
    ).bind(userId, path, uid, kind, exam, part, title, now, mergeAfter),
  ];
}

/** Questions answered in a row's results. */
const ANSWERED = `(coalesce(json_extract("results", '$.mcq.answered'), 0)
  + coalesce(json_extract("results", '$.tbs.answered'), 0))`;

function practiceEntry(
  env: Env,
  userId: string,
  subject: Subject,
  run: string,
  results: PracticeResults,
): D1PreparedStatement[] {
  const { path, uid, kind, exam, part, title } = subject;
  const now = Date.now();
  const mergeAfter = now - HISTORY.mergeMinutes * 60 * 1000;
  const written = JSON.stringify(results);
  const newRun = `not exists (select 1 from "reading_history"
    where "user_id" = ?1 and "run" = ?2)`;
  return [
    // The run's own entry, unless a request with more answers got here first.
    env.DB.prepare(
      `update "reading_history" set "viewed_at" = ?4, "results" = ?5
       where "user_id" = ?1 and "run" = ?2 and "path" = ?3
         and ${ANSWERED} <= ?6 and ${NOT_PAUSED}`,
    ).bind(userId, run, path, now, written, results.mcq.answered + results.tbs.answered),
    // A page opened again soon after, with nothing answered the first time,
    // goes on with the entry it has.
    env.DB.prepare(
      `update "reading_history" set "run" = ?2, "viewed_at" = ?4, "results" = ?5
       where "id" = ${NEWEST} and "path" = ?3 and "viewed_at" > ?6
         and ${ANSWERED} = 0 and ${newRun} and ${NOT_PAUSED}`,
    ).bind(userId, run, path, now, written, mergeAfter),
    env.DB.prepare(
      `insert into "reading_history"
         ("user_id", "run", "path", "page_uid", "kind", "exam", "part", "title", "viewed_at", "results")
       select ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10
       where ${newRun} and ${NOT_PAUSED}`,
    ).bind(userId, run, path, uid, kind, exam, part, title, now, written),
  ];
}

/** Keeps the reader's history inside both limits, and deletes a batch of
 *  anyone's expired entries. */
function trim(env: Env, userId: string): D1PreparedStatement[] {
  const cutoff = retentionCutoff(Date.now());
  return [
    env.DB.prepare(
      `delete from "reading_history" where "user_id" = ?1 and "viewed_at" < ?2`,
    ).bind(userId, cutoff),
    env.DB.prepare(
      `delete from "reading_history" where "id" in (
         select "id" from "reading_history" where "user_id" = ?1
         order by "viewed_at" desc, "id" desc limit -1 offset ?2)`,
    ).bind(userId, HISTORY.maxEntries),
    env.DB.prepare(
      `delete from "reading_history" where "id" in (
         select "id" from "reading_history" where "viewed_at" < ?1 limit ?2)`,
    ).bind(cutoff, SWEEP),
  ];
}

/** The columns of an entry, for historyEntry. */
export const ENTRY_COLUMNS = `"h"."id", "h"."path", "h"."page_uid", "h"."kind", "h"."exam",
  "h"."part", "h"."title", "h"."viewed_at", "h"."results"`;

export type EntryRow = {
  id: number;
  path: string;
  page_uid: string;
  kind: HistoryKind;
  exam: string | null;
  part: string | null;
  title: string;
  viewed_at: number;
  results: string | null;
};

export function historyEntry(row: EntryRow): HistoryEntry {
  return {
    id: row.id,
    path: row.path,
    uid: row.page_uid,
    kind: row.kind,
    exam: row.exam,
    part: row.part,
    title: row.title,
    viewedAt: row.viewed_at,
    results: row.results ? (JSON.parse(row.results) as PracticeResults) : null,
  };
}

/** A request's ?kind=, or null for every kind. */
export function kindParam(params: URLSearchParams): HistoryKind | null {
  const kind = params.get("kind");
  return kind === "chapter" || kind === "practice" ? kind : null;
}

async function list(request: Request, env: Env, userId: string): Promise<Response> {
  const params = new URL(request.url).searchParams;
  const offset = Math.max(0, Number.parseInt(params.get("offset") ?? "0", 10) || 0);
  const kindFilter = kindParam(params);
  const cutoff = retentionCutoff(Date.now());
  const where = `"user_id" = ?1 and "viewed_at" >= ?2 and (?3 is null or "kind" = ?3)`;

  const [rows, count, setting] = await env.DB.batch([
    env.DB.prepare(
      `select ${ENTRY_COLUMNS} from "reading_history" "h" where ${where}
       order by "viewed_at" desc, "id" desc limit ?4 offset ?5`,
    ).bind(userId, cutoff, kindFilter, HISTORY.pageSize, offset),
    env.DB.prepare(
      `select count(*) as "total" from "reading_history" where ${where}`,
    ).bind(userId, cutoff, kindFilter),
    env.DB.prepare(
      `select "paused" from "reading_history_setting" where "user_id" = ?1`,
    ).bind(userId),
  ]);

  const entries = (rows.results as EntryRow[]).map(historyEntry);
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
