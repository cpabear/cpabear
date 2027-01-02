import { createRemoteJWKSet, jwtVerify } from "jose";
import {
  NOTE_MAX,
  VIDEO_STATUSES,
  VIDEOS_API,
  VIDEOS_AUDIENCE,
  type AdminVideo,
  type AdminVideoList,
  type CopyRequest,
  type NewNoteRequest,
  type NoteDoneRequest,
  type SeriesRequest,
  type SeriesResponse,
  type VideoNote,
  type VideoNoteList,
  type VideoStatusRequest,
} from "@cpabear/core/account/videos";
import { EXAM_SECTIONS, type ExamSectionId } from "@cpabear/core/sections";
import { adminOrRefusal } from "./admin";
import type { Env } from "./env";
import { apiError, fromOwnSite, json, readJson } from "./http";

// The videos' review page (/admin/videos). The videos are in the private
// bucket cpabear-videos, which only this Worker reads, and what admins think
// of them is in D1 (migrations/0005_videos.sql).
//
// For admins:
//   GET    /api/admin/videos                every video with a copy to watch
//   POST   /api/admin/videos/status         mark one
//   GET    /api/admin/videos/notes          ?video=<id>: one video's notes;
//                                           ?section=<id>: the open ones there
//   POST   /api/admin/videos/notes          add one, which also marks the video
//                                           as needing changes
//   PATCH  /api/admin/videos/notes          mark one done, or not done
//   DELETE /api/admin/videos/notes?id=<id>  delete one
//   GET    /api/admin/videos/files/...      a video, or the part of it that the
//                                           player asks for, its captions, or
//                                           its slides
//
// For the workflow that renders them (.github/workflows/video-review.yml and
// videos/tools/review.py):
//   POST /api/videos/series      every video in the series, by its list.json
//   PUT  /api/videos/upload/...  a video, its captions, or its slides
//   POST /api/videos/copies      show them in place of the copy before

/* Who may upload: a workflow run can ask GitHub for a token, good for a few
   minutes, that says which repository and workflow it is. So there is no
   secret to keep in either place. */

const GITHUB = "https://token.actions.githubusercontent.com";
const REPOSITORY_ID = "1074696034"; // cpabear/cpabear, whatever its name
const WORKFLOW = "/.github/workflows/video-review.yml@refs/heads/";
const githubKeys = createRemoteJWKSet(new URL(`${GITHUB}/.well-known/jwks`));

async function fromWorkflow(request: Request): Promise<boolean> {
  const token = /^Bearer (\S+)$/.exec(request.headers.get("authorization") ?? "")?.[1];
  if (!token) return false;
  try {
    const { payload } = await jwtVerify(token, githubKeys, {
      issuer: GITHUB,
      audience: VIDEOS_AUDIENCE,
      algorithms: ["RS256"],
      requiredClaims: ["exp"],
    });
    // The workflow's ref is a branch, which only people who can push to the
    // repository have. A pull request's is refs/pull/...
    return (
      payload.repository_id === REPOSITORY_ID &&
      typeof payload.workflow_ref === "string" &&
      payload.workflow_ref.includes(WORKFLOW)
    );
  } catch (error) {
    console.warn("Videos: refused a token", error instanceof Error ? error.message : error);
    return false;
  }
}

/* Names */

const SECTIONS = new Set<string>(EXAM_SECTIONS.map((s) => s.id));
const ID = /^[a-z]{3}\/[a-z0-9-]{1,120}$/;
const HASH = /^[0-9a-f]{24}$/;
const FILE = /^([a-z]{3}\/[a-z0-9-]{1,120})\/([0-9a-f]{24})\.(mp4|vtt|webp|json)$/;
const TYPES = {
  mp4: "video/mp4",
  vtt: "text/vtt; charset=utf-8",
  // One picture of all its slides, and their times
  webp: "image/webp",
  json: "application/json",
} as const;
/** Cloudflare refuses a larger request before it gets here. A video of 10
 *  minutes is about 20 MB. */
const UPLOAD_MAX = 100_000_000;

const isId = (value: unknown): value is string =>
  typeof value === "string" && ID.test(value) && SECTIONS.has(value.slice(0, 3));
const isHash = (value: unknown): value is string => typeof value === "string" && HASH.test(value);

/** The file a path names, or null. */
function fileAt(pathname: string, base: string): { key: string; type: string } | null {
  const key = pathname.slice(base.length);
  const match = FILE.exec(key);
  return match && isId(match[1]) ? { key, type: TYPES[match[3] as keyof typeof TYPES] } : null;
}

const notFound = () => apiError(404, "not-found", "Not found.");
const invalid = (message = "That request could not be read.") => apiError(400, "invalid", message);

export async function handleVideos(request: Request, env: Env, pathname: string): Promise<Response> {
  const bucket = env.VIDEOS;
  if (!bucket) return apiError(503, "unavailable", "The videos are not set up here.");
  const { method } = request;

  if (pathname.startsWith("/api/videos/")) {
    if (!(await fromWorkflow(request))) {
      return apiError(401, "signin", "Only the workflow that renders the videos can do this.");
    }
    if (pathname === VIDEOS_API.series && method === "POST") return await setSeries(request, env, bucket);
    if (pathname === VIDEOS_API.copies && method === "POST") return await showCopy(request, env, bucket);
    if (pathname.startsWith(VIDEOS_API.upload) && method === "PUT") {
      return await upload(request, bucket, pathname);
    }
    return notFound();
  }

  const admin = await adminOrRefusal(request, env);
  if (admin instanceof Response) return admin;
  if (method !== "GET" && !fromOwnSite(request, env)) return invalid();

  if (pathname === VIDEOS_API.list && method === "GET") return await list(env);
  if (pathname === VIDEOS_API.status && method === "POST") return await mark(request, env, admin.id);
  if (pathname === VIDEOS_API.notes) {
    if (method === "GET") return await notes(request, env);
    if (method === "POST") return await addNote(request, env, admin.id);
    if (method === "PATCH") return await setDone(request, env);
    if (method === "DELETE") return await deleteNote(request, env);
  }
  if (pathname.startsWith(VIDEOS_API.files) && method === "GET") {
    return await play(request, bucket, pathname);
  }
  return notFound();
}

/* Uploading */

async function setSeries(request: Request, env: Env, bucket: R2Bucket): Promise<Response> {
  const videos = (await readJson<SeriesRequest>(request))?.videos;
  const ok =
    Array.isArray(videos) &&
    videos.length > 0 &&
    videos.every(
      (v) =>
        isId(v?.id) &&
        v.section === v.id.slice(0, 3) &&
        [v.number, v.title, v.chapter, v.page].every((t) => typeof t === "string" && t.length < 300),
    );
  if (!ok) return invalid();
  // One statement for the whole list, since D1 counts each. A video that has
  // left the series loses its place and keeps its row.
  const [, , rows] = await env.DB.batch([
    env.DB.prepare(`update "video" set "position" = null`),
    env.DB.prepare(
      `insert into "video" ("id", "section", "number", "title", "chapter", "page", "position")
       select "value" ->> 'id', "value" ->> 'section', "value" ->> 'number', "value" ->> 'title',
              "value" ->> 'chapter', "value" ->> 'page', "key"
       from json_each(?1) where true
       on conflict ("id") do update set
         "number" = excluded."number", "title" = excluded."title", "chapter" = excluded."chapter",
         "page" = excluded."page", "position" = excluded."position"`,
    ).bind(JSON.stringify(videos)),
    env.DB.prepare(
      `select "id", "copy", "content" from "video" where "position" is not null and "copy" is not null`,
    ),
  ]);
  const files = await everyFile(bucket);
  const body: SeriesResponse = { copies: {} };
  for (const { id, copy, content } of rows.results as { id: string; copy: string; content: string }[]) {
    const slides = files.has(`${id}/${copy}.webp`) && files.has(`${id}/${copy}.json`);
    body.copies[id] = { copy, content, slides };
  }
  return json(body);
}

/** The name of every file in the bucket. It gives a thousand at a time. */
async function everyFile(bucket: R2Bucket): Promise<Set<string>> {
  const keys = new Set<string>();
  let cursor: string | undefined;
  do {
    const page = await bucket.list({ cursor });
    for (const { key } of page.objects) keys.add(key);
    cursor = page.truncated ? page.cursor : undefined;
  } while (cursor);
  return keys;
}

async function upload(request: Request, bucket: R2Bucket, pathname: string): Promise<Response> {
  const file = fileAt(pathname, VIDEOS_API.upload);
  if (!file) return notFound();
  const size = Number(request.headers.get("content-length"));
  if (!request.body || !(size > 0 && size <= UPLOAD_MAX)) return invalid();
  await bucket.put(file.key, request.body, { httpMetadata: { contentType: file.type } });
  return json({ size });
}

async function showCopy(request: Request, env: Env, bucket: R2Bucket): Promise<Response> {
  const body = await readJson<CopyRequest>(request);
  if (!body || !isId(body.id) || !isHash(body.copy) || !isHash(body.content) || !(body.seconds > 0)) {
    return invalid();
  }
  const { id, copy, content, seconds } = body;
  const keep = Object.keys(TYPES).map((ending) => `${id}/${copy}.${ending}`);
  const there = await Promise.all(keep.map((key) => bucket.head(key)));
  if (there.includes(null)) {
    return apiError(409, "invalid", "Upload the video, its captions, and its slides first.");
  }
  const { meta } = await env.DB.prepare(
    `update "video" set "copy" = ?2, "content" = ?3, "seconds" = ?4, "copied_at" = ?5,
       "status" = iif("content" = ?3, "status", 'review'),
       "status_at" = iif("content" = ?3, "status_at", null),
       "status_by" = iif("content" = ?3, "status_by", null)
     where "id" = ?1`,
  )
    .bind(id, copy, content, seconds, Date.now())
    .run();
  if (meta.changes === 0) return notFound();
  const { objects } = await bucket.list({ prefix: `${id}/` });
  const old = objects.map((o) => o.key).filter((key) => !keep.includes(key));
  if (old.length > 0) await bucket.delete(old);
  return json({ removed: old.length });
}

/* Watching */

/** The part of a file that a Range header asks for, given its size; null for
 *  a header that names more than one part, which gets the whole file; or
 *  "none" for a part it does not have. */
export function partOf(
  header: string | null,
  size: number,
): { offset: number; length: number } | "none" | null {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header ?? "");
  if (!match || (!match[1] && !match[2])) return null;
  const [first, last] = [match[1], match[2]].map((n) => (n ? Number(n) : null));
  const offset = first ?? Math.max(0, size - (last ?? 0));
  const end = first === null ? size - 1 : Math.min(last ?? size - 1, size - 1);
  return offset <= end ? { offset, length: end - offset + 1 } : "none";
}

async function play(request: Request, bucket: R2Bucket, pathname: string): Promise<Response> {
  const file = fileAt(pathname, VIDEOS_API.files);
  if (!file) return notFound();
  const headers = new Headers({
    "accept-ranges": "bytes",
    // A copy's address has its hash, so what is there never changes, but its
    // slides may be made again. Only the admin's own browser may keep it.
    "cache-control": /^(video|text)/.test(file.type)
      ? "private, max-age=604800, immutable"
      : "private, max-age=600",
    "content-type": file.type,
    "x-content-type-options": "nosniff",
  });
  if (
    new URL(request.url).searchParams.get("download") === "1" &&
    (file.key.endsWith(".mp4") || file.key.endsWith(".vtt"))
  ) {
    const [section, folder] = file.key.split("/");
    const ext = file.key.endsWith(".vtt") ? "vtt" : "mp4";
    headers.set("content-disposition", `attachment; filename="${section}-${folder}.${ext}"`);
  }
  const range = request.headers.get("range");
  // A player that starts at the beginning, as most do, needs one read of the
  // bucket. For any other part, the size has to be known first.
  const about = range && range !== "bytes=0-" ? await bucket.head(file.key) : null;
  const part = about ? partOf(range, about.size) : null;
  if (part === "none") {
    headers.set("content-range", `bytes */${about?.size}`);
    return new Response(null, { status: 416, headers });
  }
  const object = await bucket.get(file.key, part ? { range: part } : undefined);
  if (!object) return notFound();
  headers.set("etag", object.httpEtag);
  const { offset, length } = part ?? { offset: 0, length: object.size };
  headers.set("content-length", String(length));
  if (!part && range !== "bytes=0-") return new Response(object.body, { headers });
  headers.set("content-range", `bytes ${offset}-${offset + length - 1}/${object.size}`);
  return new Response(object.body, { status: 206, headers });
}

async function list(env: Env): Promise<Response> {
  const [videos, waiting] = await env.DB.batch([
    env.DB.prepare(
      `select "id", "section", "number", "title", "chapter", "page", "copy", "seconds",
              "copied_at" as "copiedAt", "status", "status_at" as "statusAt",
              (select count(*) from "video_note" "n"
                where "n"."video_id" = "video"."id" and "n"."done_at" is null) as "openNotes"
       from "video" where "position" is not null and "copy" is not null order by "position"`,
    ),
    env.DB.prepare(
      `select "section", count(*) as "count" from "video"
       where "position" is not null and "copy" is null group by "section"`,
    ),
  ]);
  const body: AdminVideoList = {
    videos: videos.results as AdminVideo[],
    waiting: Object.fromEntries(
      (waiting.results as { section: ExamSectionId; count: number }[]).map((r) => [r.section, r.count]),
    ),
  };
  return json(body);
}

/* Marking a video, and the notes on it */

async function mark(request: Request, env: Env, admin: string): Promise<Response> {
  const body = await readJson<VideoStatusRequest>(request);
  if (!body || !isId(body.id) || !isHash(body.copy) || !VIDEO_STATUSES.includes(body.status)) {
    return invalid();
  }
  const now = Date.now();
  const { id, copy, status } = body;
  // Only the copy the admin watched: a newer one may have arrived since.
  const current = `(select "copy" from "video" where "id" = ?1) = ?2`;
  const [marked] = await env.DB.batch([
    env.DB.prepare(
      `update "video" set "status" = ?3, "status_at" = ?4, "status_by" = ?5 where "id" = ?1 and "copy" = ?2`,
    ).bind(id, copy, status, status === "review" ? null : now, status === "review" ? null : admin),
    // Nothing is left to change in an approved video, so its notes are done.
    env.DB.prepare(
      `update "video_note" set "done_at" = ?3
       where "video_id" = ?1 and "done_at" is null and ?4 = 'approved' and ${current}`,
    ).bind(id, copy, now, status),
  ]);
  return marked.meta.changes > 0
    ? json({ ok: true })
    : apiError(409, "invalid", "A newer copy of this video has arrived. Reload the page to watch it.");
}

const NOTE_COLUMNS = `"n"."id", "n"."video_id" as "videoId", "n"."copy", "n"."at", "n"."body",
  "n"."created_at" as "createdAt", "n"."done_at" as "doneAt"`;

async function notes(request: Request, env: Env): Promise<Response> {
  const params = new URL(request.url).searchParams;
  const video = params.get("video");
  const section = params.get("section");
  const query = video
    ? env.DB.prepare(
        `select ${NOTE_COLUMNS} from "video_note" "n" where "n"."video_id" = ?1 order by "n"."at", "n"."id"`,
      ).bind(video)
    : env.DB.prepare(
        `select ${NOTE_COLUMNS} from "video_note" "n" join "video" "v" on "v"."id" = "n"."video_id"
         where "v"."section" = ?1 and "v"."position" is not null and "n"."done_at" is null
         order by "v"."position", "n"."at", "n"."id"`,
      ).bind(section ?? "");
  const body: VideoNoteList = { notes: (await query.all<VideoNote>()).results };
  return json(body);
}

async function addNote(request: Request, env: Env, admin: string): Promise<Response> {
  const body = await readJson<NewNoteRequest>(request);
  const text = typeof body?.body === "string" ? body.body.trim() : "";
  if (!body || !isId(body.videoId) || !isHash(body.copy) || !(body.at >= 0 && body.at < 36_000)) {
    return invalid();
  }
  if (!text || text.length > NOTE_MAX) {
    return invalid(`Write a note of up to ${NOTE_MAX.toLocaleString("en-US")} characters.`);
  }
  const now = Date.now();
  const [added] = await env.DB.batch([
    env.DB.prepare(
      `insert into "video_note" as "n" ("video_id", "copy", "at", "body", "user_id", "created_at")
       select "id", ?2, ?3, ?4, ?5, ?6 from "video" where "id" = ?1
       returning ${NOTE_COLUMNS.replaceAll('"n".', "")}`,
    ).bind(body.videoId, body.copy, body.at, text, admin, now),
    env.DB.prepare(
      `update "video" set "status" = 'changes', "status_at" = ?2, "status_by" = ?3
       where "id" = ?1 and "status" <> 'changes'`,
    ).bind(body.videoId, now, admin),
  ]);
  const note = added.results[0] as VideoNote | undefined;
  return note ? json(note, 201) : notFound();
}

async function setDone(request: Request, env: Env): Promise<Response> {
  const body = await readJson<NoteDoneRequest>(request);
  if (!body || !Number.isSafeInteger(body.id)) return invalid();
  const { meta } = await env.DB.prepare(`update "video_note" set "done_at" = ?2 where "id" = ?1`)
    .bind(body.id, body.done ? Date.now() : null)
    .run();
  return meta.changes > 0 ? json({ ok: true }) : notFound();
}

async function deleteNote(request: Request, env: Env): Promise<Response> {
  const id = Number(new URL(request.url).searchParams.get("id"));
  if (!Number.isSafeInteger(id)) return invalid();
  await env.DB.prepare(`delete from "video_note" where "id" = ?1`).bind(id).run();
  return json({ ok: true });
}
