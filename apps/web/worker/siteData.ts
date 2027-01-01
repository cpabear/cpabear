import { presetById } from "@cpabear/core/ask-ai/presets";
import {
  ASK_WAYS,
  CHOICE_DAYS,
  CHOICE_REVISION,
  isStudyPage,
  KEEP_DAYS,
  PLACES,
  SITE_DATA_API,
  SITE_DATA_LIMITS,
  VIEWS,
  type AnswerEvent,
  type AskEvent,
  type Attempt,
  type CardEvent,
  type ChoiceRequest,
  type PageEvent,
  type Purposes,
  type SettingsEvent,
  type SimulationEvent,
  type SiteDataRequest,
  type SiteDataStatus,
  type SiteEvent,
} from "@cpabear/core/site-data/protocol";
import { markResponses } from "@cpabear/core/simulation/responses";
import { currentUser, signInReady, type SessionUser } from "./auth";
import { loadQuestion, pageAtPath } from "./context";
import type { Env } from "./env";
import { apiError, fromOwnSite, json } from "./http";

// Data about how people use the site, with or without an account: a pilot
// (src/components/SiteData; "Site data" in AGENTS.md).
//
//   GET  /api/site-data         whether the law where the reader is asks for
//                               consent before collecting
//   POST /api/site-data         a batch of data
//   POST /api/site-data/choice  what the reader allowed, kept as proof
//
// Where consent comes first, a batch counts only if the reader chose to allow
// it: the Worker checks that itself, from the country Cloudflare gives the
// request. The country and the address are used for that and for the rate
// limit, and never kept. A page must be in the build, and so must a question or a
// flashcard. The Worker grades the answers itself.
//
// Nothing is kept unless the SITE_DATA variable is on. Only production has it,
// so previews, which share production's database, add nothing to it.

const DAY = 24 * 60 * 60 * 1000;
const UUID = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/;
/** Expired rows deleted per write. */
const SWEEP = 200;

/** Countries where the law asks for consent before the site reads or keeps
 *  anything in the browser that it does not need to: the European Union, with
 *  the places overseas that belong to it, the rest of the European Economic
 *  Area, and the United Kingdom, with Gibraltar and the Crown Dependencies. */
const ASK_FIRST = new Set(
  (
    "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE " +
    "AX GF GP MF MQ RE YT " +
    "IS LI NO " +
    "GB GI GG IM JE"
  ).split(" "),
);

function asksFirst(request: Request, env: Env): boolean {
  const { country, isEUCountry } = (request.cf ?? {}) as {
    country?: string;
    isEUCountry?: string;
  };
  const code = env.SITE_DATA_COUNTRY ?? country;
  // XX is an unknown country, and T1 the Tor network.
  if (!code || code === "XX" || code === "T1") return true;
  return ASK_FIRST.has(code) || (isEUCountry === "1" && !env.SITE_DATA_COUNTRY);
}

/** The reader, if they are signed in. */
async function reader(request: Request, env: Env): Promise<SessionUser | null> {
  return signInReady(request, env) ? currentUser(request, env) : null;
}

const done = () => new Response(null, { status: 204 });

export async function handleSiteData(
  request: Request,
  env: Env,
  pathname: string,
): Promise<Response> {
  const { method } = request;
  if (pathname === SITE_DATA_API.data && method === "GET") {
    const status: SiteDataStatus = { ask: asksFirst(request, env) };
    return json(status);
  }
  if (method !== "POST") return apiError(404, "not-found", "Not found.");
  if (!fromOwnSite(request, env)) {
    return apiError(403, "origin", "Only the book's own pages can send this.");
  }
  const text = await request.text();
  const body = text.length <= SITE_DATA_LIMITS.body ? parse(text) : null;
  if (!body) return apiError(400, "invalid", "The data is not valid.");
  if (env.SITE_DATA !== "on") return done();
  const { success } = (await env.SITE_DATA_LIMIT?.limit({
    key: request.headers.get("cf-connecting-ip") ?? "local",
  })) ?? { success: true };
  // Not worth telling the browser, which would only try again.
  if (!success) return done();
  if (pathname === SITE_DATA_API.data) return keepData(request, env, body);
  if (pathname === SITE_DATA_API.choice) return keepChoice(request, env, body);
  return apiError(404, "not-found", "Not found.");
}

function parse(text: string): Record<string, unknown> | null {
  try {
    const body: unknown = JSON.parse(text);
    return body && typeof body === "object" && !Array.isArray(body)
      ? (body as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

function readPurposes(value: unknown): Purposes | null {
  const { improve, research } = (value ?? {}) as Partial<Purposes>;
  return typeof improve === "boolean" && typeof research === "boolean"
    ? { improve, research }
    : null;
}

/** A whole number within bounds, or null. */
function whole(value: unknown, min: number, max: number): number | null {
  return Number.isInteger(value) && (value as number) >= min && (value as number) <= max
    ? (value as number)
    : null;
}

type Row = { kind: string; subject: string | null; data: object };

async function readPage(env: Env, { subject, data }: PageEvent): Promise<Row | null> {
  const seconds = whole(data?.seconds, 1, SITE_DATA_LIMITS.seconds);
  if (seconds === null || typeof subject !== "string" || subject.length > 300) return null;
  if (!isStudyPage(subject) && !(await pageAtPath(env, subject))) return null;
  return {
    kind: "page",
    subject,
    data: { seconds, ...(data.again === true ? { again: true } : {}) },
  };
}

/** More tries at one question than anyone makes on one visit. */
const TRIES_MAX = 1_000;

/** What an answer comes with, or null when it is not valid. */
function readAttempt(data: Attempt): Attempt | null {
  const attempt = whole(data?.attempt, 1, TRIES_MAX);
  const { place, view } = data ?? {};
  if (attempt === null || !PLACES.includes(place) || !VIEWS.includes(view)) return null;
  const seconds = whole(data.seconds, 0, SITE_DATA_LIMITS.seconds);
  return { attempt, place, view, ...(seconds === null ? {} : { seconds }) };
}

async function readAnswer(env: Env, { subject, data }: AnswerEvent): Promise<Row | null> {
  const attempt = readAttempt(data);
  if (typeof subject !== "string" || !attempt) return null;
  const question = await loadQuestion(env, subject);
  if (question?.kind !== "multiple-choice") return null;
  const choice = whole(data?.choice, 0, question.choices.length - 1);
  if (choice === null) return null;
  const right = Boolean(question.choices[choice].correct);
  return { kind: "answer", subject, data: { choice, right, ...attempt } };
}

/** A response is a number, or which option (simulation/responses.ts). */
const RESPONSE_ID = /^[\w.-]{1,100}$/;
const RESPONSE = new RegExp(`^(?:original|delete|-?[\\d.e+-]{1,${SITE_DATA_LIMITS.response}})$`);

async function readSimulation(
  env: Env,
  { subject, data }: SimulationEvent,
): Promise<Row | null> {
  const attempt = readAttempt(data);
  if (typeof subject !== "string" || !attempt) return null;
  if (!data.responses || typeof data.responses !== "object") return null;
  const question = await loadQuestion(env, subject);
  if (question?.kind !== "simulation") return null;
  const responses = Object.fromEntries(
    Object.entries(data.responses)
      .filter(
        ([id, response]) =>
          RESPONSE_ID.test(id) && typeof response === "string" && RESPONSE.test(response),
      )
      .slice(0, SITE_DATA_LIMITS.responses),
  );
  if (Object.keys(responses).length === 0) return null;
  const marks = markResponses(question.task, responses).flat();
  return {
    kind: "simulation",
    subject,
    data: {
      right: marks.filter(Boolean).length,
      total: marks.length,
      // 1 for each response that is right and 0 for each that is not, in the
      // order of the answer key.
      marks: marks.map(Number).join(""),
      responses,
      ...attempt,
    },
  };
}

async function readCard(env: Env, { subject, data }: CardEvent): Promise<Row | null> {
  const seconds = whole(data?.seconds, 0, SITE_DATA_LIMITS.seconds);
  if (seconds === null || typeof subject !== "string") return null;
  const question = await loadQuestion(env, subject);
  return question?.kind === "flashcard" ? { kind: "card", subject, data: { seconds } } : null;
}

async function readAsk(env: Env, { subject, data }: AskEvent): Promise<Row | null> {
  const how = data?.how;
  if (typeof subject !== "string" || subject.length > 300 || !ASK_WAYS.includes(how)) return null;
  const known =
    isStudyPage(subject) || (await pageAtPath(env, subject)) || (await loadQuestion(env, subject));
  if (!known) return null;
  if (how !== "saved" && how !== "suggested") return { kind: "ask", subject, data: { how } };
  const preset = presetById(data.preset)?.id;
  return preset ? { kind: "ask", subject, data: { how, preset } } : null;
}

function readSettings({ data }: SettingsEvent): Row | null {
  const textSize = whole(data?.textSize, 50, 200);
  const windowWidth = whole(data?.windowWidth, 0, 10_000);
  const askWidth = data?.askWidth === null ? null : whole(data?.askWidth, 100, 4_000);
  if (textSize === null || windowWidth === null) return null;
  if (askWidth === null && data.askWidth !== null) return null;
  return {
    kind: "settings",
    subject: null,
    data: {
      askOpened: data.askOpened === true,
      askSide: data.askSide === "left" ? "left" : "right",
      askWidth,
      textSize,
      colorMode: data.colorMode === "dark" ? "dark" : "light",
      windowWidth,
    },
  };
}

async function readEvent(env: Env, value: unknown): Promise<Row | null> {
  const event = (value ?? {}) as SiteEvent;
  switch (event.kind) {
    case "page":
      return readPage(env, event);
    case "answer":
      return readAnswer(env, event);
    case "simulation":
      return readSimulation(env, event);
    case "card":
      return readCard(env, event);
    case "ask":
      return readAsk(env, event);
    case "settings":
      return readSettings(event);
    default:
      return null;
  }
}

async function keepData(
  request: Request,
  env: Env,
  body: Partial<Record<keyof SiteDataRequest, unknown>>,
): Promise<Response> {
  const { visit, basis, device, events } = body;
  const purposes = readPurposes(body.purposes);
  if (
    typeof visit !== "string" ||
    !UUID.test(visit) ||
    (basis !== "choice" && basis !== "notice") ||
    (device !== "phone" && device !== "tablet" && device !== "desktop") ||
    !purposes ||
    !Array.isArray(events) ||
    events.length > SITE_DATA_LIMITS.events
  ) {
    return apiError(400, "invalid", "The data is not valid.");
  }
  if (!purposes.improve && !purposes.research) return done();
  if (basis === "notice" && asksFirst(request, env)) return done();

  const user = await reader(request, env);
  // An admin's browsing as a reader is not the reader's.
  if (user?.impersonatedBy) return done();

  const rows = (await Promise.all(events.map((event) => readEvent(env, event)))).filter(
    (row) => row !== null,
  );
  if (rows.length === 0) return done();
  const now = Date.now();
  await env.DB.batch([
    ...rows.map((row) =>
      env.DB.prepare(
        `insert into "site_event"
           ("visit", "user_id", "kind", "subject", "data", "device",
            "improve", "research", "basis", "created_at")
         values (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10)`,
      ).bind(
        visit,
        user?.id ?? null,
        row.kind,
        row.subject,
        JSON.stringify(row.data),
        device,
        purposes.improve ? 1 : 0,
        purposes.research ? 1 : 0,
        basis,
        now,
      ),
    ),
    sweep(env, "site_event", now - KEEP_DAYS * DAY),
  ]);
  return done();
}

/** Keeps a reader's choice, and applies it to the data already collected on
 *  this visit and, when they are signed in, under their account: a purpose
 *  they turn off is taken off it, and data left with no purpose is deleted. */
async function keepChoice(
  request: Request,
  env: Env,
  body: Partial<Record<keyof ChoiceRequest, unknown>>,
): Promise<Response> {
  const { visit, id } = body;
  const purposes = readPurposes(body.purposes);
  if (
    typeof visit !== "string" ||
    !UUID.test(visit) ||
    typeof id !== "string" ||
    !UUID.test(id) ||
    body.revision !== CHOICE_REVISION ||
    !purposes
  ) {
    return apiError(400, "invalid", "The choice is not valid.");
  }
  const user = await reader(request, env);
  if (user?.impersonatedBy) return done();
  const now = Date.now();
  const improve = purposes.improve ? 1 : 0;
  const research = purposes.research ? 1 : 0;
  const theirs = `("visit" = ?1 or "user_id" = ?2)`;
  await env.DB.batch([
    env.DB.prepare(
      `insert into "site_choice"
         ("choice_id", "revision", "improve", "research", "asked", "created_at")
       values (?1, ?2, ?3, ?4, ?5, ?6)`,
    ).bind(id, CHOICE_REVISION, improve, research, asksFirst(request, env) ? 1 : 0, now),
    env.DB.prepare(
      `update "site_event" set "improve" = min("improve", ?3), "research" = min("research", ?4)
       where ${theirs}`,
    ).bind(visit, user?.id ?? null, improve, research),
    env.DB.prepare(
      `delete from "site_event" where ${theirs} and "improve" = 0 and "research" = 0`,
    ).bind(visit, user?.id ?? null),
    // The proof outlasts the data collected under it.
    sweep(env, "site_choice", now - (KEEP_DAYS + CHOICE_DAYS) * DAY),
  ]);
  return done();
}

/** Deletes a batch of expired rows, so the tables stay trimmed without a
 *  scheduled job. */
function sweep(env: Env, table: "site_event" | "site_choice", before: number) {
  return env.DB.prepare(
    `delete from "${table}" where "id" in (
       select "id" from "${table}" where "created_at" < ?1 limit ?2)`,
  ).bind(before, SWEEP);
}
