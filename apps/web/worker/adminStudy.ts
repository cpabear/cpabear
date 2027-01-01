import type { AdminReader } from "@cpabear/core/account/protocol";
import {
  ANSWER_KINDS,
  ANSWER_SORTS,
  ASKED_FILTERS,
  DOWNLOADS,
  STUDY_API,
  STUDY_DAYS,
  STUDY_PAGE_SIZE,
  type AdminAnswers,
  type AdminAnswersTo,
  type AdminAttempt,
  type AdminAttemptList,
  type AdminQuestion,
  type AdminQuestionList,
  type AnswerCounts,
  type AnswerKind,
  type ChapterName,
  type Download,
  type QuestionStats,
} from "@cpabear/core/account/study";
import type { AskAiQuestion } from "@cpabear/core/ask-ai/protocol";
import type { Attempt, Device } from "@cpabear/core/site-data/protocol";
import { answerKey } from "@cpabear/core/simulation/responses";
import { adminOrRefusal, ASKED_FROM, ASKED_HOW, containing, numberParam, totalOf } from "./admin";
import { loadPage, loadPracticeCatalog, loadQuestion } from "./context";
import type { Env } from "./env";
import { apiError, json } from "./http";
import type { TurnContext } from "./turn";

// What readers ask Ask AI and how they answer the practice questions, for the
// admins (packages/core/src/account/study.ts). Only admins may call these.
//
// GET /api/admin/questions: the questions readers asked, newest first, with
// their answers and ratings, for /admin/questions. Query: how (ASKED_FILTERS),
// user (one reader's ID), q (words in the question, or the ID of the practice
// question it was about), offset, and chat (one chat's ID, for the whole of it
// in order, its saved answers included).
//
// GET /api/admin/answers: how each practice question is answered, for
// /admin/answers. Query: kind (ANSWER_KINDS), days (STUDY_DAYS), exam, q (part
// of an ID), sort (ANSWER_SORTS), and page; or question, for one in detail.
//
// GET /api/admin/attempts: each answer, newest first. Query: kind, days, exam,
// question, user, visit, and offset.
//
// GET /api/admin/download: a file of it all, as CSV. Query: what (DOWNLOADS) and
// days.
//
// Answers come from the data about how people use the site (worker/siteData.ts),
// so only from readers who allow it, with or without an account. The pages read
// what may be used to improve the site, and a file for research has only what may
// be used for research.

const DAY = 24 * 60 * 60 * 1000;

export async function handleAdminStudy(
  request: Request,
  env: Env,
  pathname: string,
): Promise<Response> {
  const admin = await adminOrRefusal(request, env);
  if (admin instanceof Response) return admin;
  const params = new URL(request.url).searchParams;
  switch (pathname) {
    case STUDY_API.questions:
      return json(await questionList(env, params));
    case STUDY_API.answers: {
      const id = params.get("question");
      if (!id) return json(await answerStats(env, params));
      const body = await answersTo(env, id, params);
      return body ? json(body) : apiError(404, "not-found", "The book has no question with this ID.");
    }
    case STUDY_API.attempts:
      return json(await attemptList(env, params));
    case STUDY_API.download:
      return download(env, params);
    default:
      return apiError(404, "not-found", "Not found.");
  }
}

/** One of a list of values in the query, or the first of them. */
function oneOf<T extends string>(params: URLSearchParams, name: string, values: readonly T[]): T {
  return values.find((value) => value === params.get(name)) ?? values[0];
}

/** When the period in the query starts. */
function since(params: URLSearchParams): number {
  const days = STUDY_DAYS.find((n) => String(n) === params.get("days")) ?? 30;
  return days === 0 ? 0 : Date.now() - days * DAY;
}

const typed = (params: URLSearchParams): string => (params.get("q") ?? "").trim().slice(0, 200);

/* What the book says */

/** A chapter by its uid. The catalog has every chapter but the sections' opening
 *  pages, in one file. */
async function chapterName(env: Env, uid: string | null | undefined): Promise<ChapterName | null> {
  if (!uid) return null;
  for (const section of await loadPracticeCatalog(env)) {
    for (const part of section.parts) {
      const found = part.chapters.find((chapter) => chapter.uid === uid);
      if (found) return { exam: section.id, title: found.title, url: found.url };
    }
  }
  const page = await loadPage(env, uid);
  return page && { exam: page.exam.toLowerCase(), title: page.title, url: page.url };
}

/** The start of a text, without its tables and code, its Markdown, or the
 *  markup of a simulation. */
function firstWords(text: string): string {
  const plain = text
    .replace(/^ *```[\s\S]*?^ *```/gm, "")
    .replace(/^ *\|.*$/gm, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/(\*\*|__|`)/g, "")
    .replace(/\\(.)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
  if (plain.length <= 160) return plain;
  return `${plain.slice(0, 157).replace(/[\s.,;:]+\S*$/, "")}...`;
}

/** What a question asks, in the book's Markdown. */
function asks(question: AskAiQuestion | null): string {
  if (question?.kind === "multiple-choice") return question.stem;
  if (question?.kind !== "simulation") return "";
  return question.task.body
    .flatMap((block) => (block.kind === "p" ? [block.text] : []))
    .join("\n\n");
}

/* Questions to Ask AI */

type AskedRow = {
  id: string;
  chat: string;
  at: number;
  text: string;
  how: AdminQuestion["how"];
  context: string | null;
  answer: string | null;
  stop_reason: string | null;
  model: string | null;
  latency_ms: number | null;
  rating: 1 | -1 | null;
  reason: string | null;
  comment: string | null;
} & Record<"userId" | "name" | "email", string> & { image: string | null };

const ASKED_COLUMNS = `"q"."id", "q"."conversation_id" as "chat", "q"."created_at" as "at",
  "q"."text", case when "a"."saved_id" is not null then 'saved' else ${ASKED_HOW} end as "how",
  "q"."context", "a"."text" as "answer", "a"."stop_reason", "a"."model", "a"."latency_ms",
  "f"."rating", "f"."reason", "f"."comment",
  "u"."id" as "userId", "u"."name", "u"."email", "u"."image"`;
const ASKED_TABLES = `${ASKED_FROM}
  join "user" "u" on "u"."id" = "c"."user_id"
  left join "ai_feedback" "f" on "f"."message_id" = "a"."id"`;

/** The practice question a question was about: the chat's, or the one the reader
 *  was most likely on. */
function aboutOf(context: TurnContext | null): string | null {
  if (context?.question) return context.question.id;
  const focus = context?.view?.focus;
  return focus?.kind === "question" ? focus.id : null;
}

async function askedQuestion(env: Env, row: AskedRow): Promise<AdminQuestion> {
  const context = row.context ? (JSON.parse(row.context) as TurnContext) : null;
  const about = aboutOf(context);
  const work = context?.question ?? context?.view?.questions.find(({ id }) => id === about);
  return {
    id: row.id,
    chat: row.chat,
    at: row.at,
    text: row.text,
    how: row.how,
    user: { id: row.userId, name: row.name, email: row.email, image: row.image },
    about,
    picked: work?.picked ?? null,
    chapter: await chapterName(env, context?.page),
    answer:
      row.answer === null
        ? null
        : { text: row.answer, stopReason: row.stop_reason, model: row.model, took: row.latency_ms },
    rating: row.rating,
    reason: row.reason,
    comment: row.comment,
  };
}

const readerById = (env: Env, id: string | null) =>
  env.DB.prepare(`select "id", "name", "email", "image" from "user" where "id" = ?1`).bind(id ?? "");

const firstReader = (result: D1Result): AdminReader | null =>
  (result.results[0] as AdminReader | undefined) ?? null;

async function questionList(env: Env, params: URLSearchParams): Promise<AdminQuestionList> {
  const chat = params.get("chat");
  const user = params.get("user");
  const q = typed(params);
  const where = chat
    ? `where "q"."role" = 'user' and "q"."conversation_id" = ?1`
    : `where "q"."role" = 'user' and "a"."saved_id" is null
         and (?1 = 'all' or ${ASKED_HOW} = ?1) and (?2 is null or "c"."user_id" = ?2)
         and (?3 = '' or lower("q"."text") like ?4 escape '\\'
           or lower(json_extract("q"."context", '$.question.id')) = lower(?3)
           or lower(json_extract("q"."context", '$.view.focus.id')) = lower(?3))`;
  const bind = chat ? [chat] : [oneOf(params, "how", ASKED_FILTERS), user, q, containing(q)];
  const order = chat ? `order by "q"."seq"` : `order by "q"."created_at" desc, "q"."seq" desc`;
  const [rows, count, one] = await env.DB.batch([
    env.DB.prepare(
      `select ${ASKED_COLUMNS} ${ASKED_TABLES} ${where} ${order}
       limit ${STUDY_PAGE_SIZE} offset ${numberParam(params, "offset")}`,
    ).bind(...bind),
    env.DB.prepare(`select count(*) as "total" ${ASKED_TABLES} ${where}`).bind(...bind),
    readerById(env, user),
  ]);
  return {
    questions: await Promise.all((rows.results as AskedRow[]).map((row) => askedQuestion(env, row))),
    total: totalOf(count),
    user: firstReader(one),
  };
}

/* Answers to practice questions */

/** Every answer, one to a row, with how much of it was right. Rows from before
 *  second tries were kept have no number, and are all first tries. */
const ANSWERS = `"answers" as (
    select "id", "visit", "user_id", "kind", "subject", "device", "created_at", "data",
           coalesce(json_extract("data", '$.attempt'), 1) = 1 as "first",
           case "kind" when 'answer' then json_extract("data", '$.right') * 1.0
             else json_extract("data", '$.right') * 1.0 / json_extract("data", '$.total') end as "score",
           json_extract("data", '$.seconds') as "seconds"
    from "site_event"
    where "kind" = ?1 and "improve" = 1 and "created_at" >= ?2
  )`;

const COUNTS = `count(*) as "answers", count(distinct coalesce("user_id", "visit")) as "readers",
  coalesce(sum("first"), 0) as "firsts", avg(case when "first" then "score" end) as "firstRight",
  avg("score") as "right", avg("seconds") as "seconds"`;

/** The IDs to keep: an exam section's, and those with what was typed in them. */
const IN_EXAM = `(?3 = '' or "subject" like '%-' || ?3 || '-%') and lower("subject") like ?4 escape '\\'`;

/** An exam section's code, as question IDs have it. */
const examOf = (params: URLSearchParams): string =>
  /^(?:far|aud|reg|bar|isc|tcp)$/.exec(params.get("exam") ?? "")?.[0].toUpperCase() ?? "";

type StatsRow = AnswerCounts & { subject: string };

async function questionStats(env: Env, { subject, ...counts }: StatsRow): Promise<QuestionStats> {
  const question = await loadQuestion(env, subject);
  return {
    id: subject,
    text: firstWords(asks(question)),
    chapter: await chapterName(env, question?.page),
    ...counts,
  };
}

async function answerStats(env: Env, params: URLSearchParams): Promise<AdminAnswers> {
  const page = numberParam(params, "page");
  const bind = [
    oneOf(params, "kind", ANSWER_KINDS),
    since(params),
    examOf(params),
    containing(typed(params)),
  ] as const;
  // A question with few first tries says little about what is hard, so those
  // come after the rest.
  const order =
    oneOf(params, "sort", ANSWER_SORTS) === "missed"
      ? `"firsts" >= 5 desc, "firstRight", "firsts" desc`
      : `"answers" desc`;
  const [rows, sums] = await env.DB.batch([
    env.DB.prepare(
      `with ${ANSWERS} select "subject", ${COUNTS} from "answers" where ${IN_EXAM}
       group by "subject" order by ${order}, "subject" limit ?5 offset ?6`,
    ).bind(...bind, STUDY_PAGE_SIZE, page * STUDY_PAGE_SIZE),
    env.DB.prepare(
      `with ${ANSWERS} select ${COUNTS}, count(distinct "subject") as "questions"
       from "answers" where ${IN_EXAM}`,
    ).bind(...bind),
  ]);
  return {
    totals: sums.results[0] as AdminAnswers["totals"],
    questions: await Promise.all((rows.results as StatsRow[]).map((row) => questionStats(env, row))),
    page,
    pageSize: STUDY_PAGE_SIZE,
  };
}

/** The most answers whose responses are counted for one simulation. */
const MARKS_MAX = 5_000;

async function answersTo(
  env: Env,
  id: string,
  params: URLSearchParams,
): Promise<AdminAnswersTo | null> {
  const question = await loadQuestion(env, id);
  if (question?.kind !== "multiple-choice" && question?.kind !== "simulation") return null;
  const kind: AnswerKind = question.kind === "simulation" ? "simulation" : "answer";
  const bind = [kind, since(params), id] as const;
  const [sums, given] = await env.DB.batch([
    env.DB.prepare(`with ${ANSWERS} select ${COUNTS} from "answers" where "subject" = ?3`).bind(
      ...bind,
    ),
    kind === "answer"
      ? env.DB.prepare(
          `with ${ANSWERS} select json_extract("data", '$.choice') as "choice",
             count(*) as "count", sum("first") as "firsts"
           from "answers" where "subject" = ?3 group by 1`,
        ).bind(...bind)
      : env.DB.prepare(
          `with ${ANSWERS} select json_extract("data", '$.marks') as "marks", "first"
           from "answers" where "subject" = ?3 order by "id" desc limit ${MARKS_MAX}`,
        ).bind(...bind),
  ]);

  let parts: AdminAnswersTo["parts"];
  if (question.kind === "multiple-choice") {
    const counts = given.results as { choice: number; count: number; firsts: number }[];
    parts = question.choices.map(({ text, correct }, i) => {
      const { count = 0, firsts = 0 } = counts.find(({ choice }) => choice === i) ?? {};
      return { label: text, correct, count, firsts };
    });
  } else {
    const rows = given.results as { marks: string; first: number }[];
    const right = rows.map(({ marks, first }) => ({ marks, first: first === 1 }));
    parts = answerKey(question.task)
      .flatMap((section) =>
        section.kind === "journal"
          ? [`Journal entry ${section.number}`]
          : section.rows.map(({ label }) =>
              section.heading === "Cell" ? `Cell ${label}` : label,
            ),
      )
      .map((label, i) => {
        const got = right.filter(({ marks }) => marks[i] === "1");
        return {
          label,
          correct: null,
          count: got.length,
          firsts: got.filter(({ first }) => first).length,
        };
      });
  }
  const stats = await questionStats(env, { subject: id, ...(sums.results[0] as AnswerCounts) });
  return { ...stats, kind, asks: asks(question), parts };
}

type AttemptRow = {
  id: number;
  at: number;
  visit: string;
  kind: AnswerKind;
  subject: string;
  device: Device;
  data: string;
  userId: string | null;
} & Pick<AdminReader, "name" | "email" | "image">;

/** What an answer's row has in "data" (readAnswer and readSimulation in
 *  siteData.ts). */
type AnswerData = Partial<Attempt> & { choice?: number; right: boolean | number; total?: number };

async function adminAttempt(env: Env, row: AttemptRow): Promise<AdminAttempt> {
  const data = JSON.parse(row.data) as AnswerData;
  const question = await loadQuestion(env, row.subject);
  const choice =
    question?.kind === "multiple-choice" && data.choice !== undefined
      ? question.choices[data.choice]?.text
      : undefined;
  return {
    id: row.id,
    at: row.at,
    user: row.userId
      ? { id: row.userId, name: row.name, email: row.email, image: row.image }
      : null,
    visit: row.visit,
    kind: row.kind,
    question: row.subject,
    text: firstWords(asks(question)),
    choice: choice ?? null,
    right: Number(data.right),
    total: data.total ?? 1,
    attempt: data.attempt ?? 1,
    seconds: data.seconds ?? null,
    place: data.place ?? null,
    view: data.view ?? null,
    device: row.device,
  };
}

async function attemptList(env: Env, params: URLSearchParams): Promise<AdminAttemptList> {
  const user = params.get("user");
  const from = `from "site_event" "e" left join "user" "u" on "u"."id" = "e"."user_id"
    where "e"."kind" in ('answer', 'simulation') and "e"."improve" = 1
      and "e"."created_at" >= ?1 and (?2 is null or "e"."kind" = ?2)
      and (?3 = '' or "e"."subject" like '%-' || ?3 || '-%')
      and (?4 is null or "e"."subject" = ?4)
      and (?5 is null or "e"."user_id" = ?5) and (?6 is null or "e"."visit" = ?6)`;
  const kind = params.get("kind");
  const bind = [
    since(params),
    (ANSWER_KINDS as readonly (string | null)[]).includes(kind) ? kind : null,
    examOf(params),
    params.get("question"),
    user,
    params.get("visit"),
  ] as const;
  const [rows, count, one] = await env.DB.batch([
    env.DB.prepare(
      `select "e"."id", "e"."created_at" as "at", "e"."visit", "e"."kind", "e"."subject",
              "e"."device", "e"."data", "u"."id" as "userId", "u"."name", "u"."email", "u"."image"
       ${from} order by "e"."id" desc limit ?7 offset ?8`,
    ).bind(...bind, STUDY_PAGE_SIZE, numberParam(params, "offset")),
    env.DB.prepare(`select count(*) as "total" ${from}`).bind(...bind),
    readerById(env, user),
  ]);
  return {
    attempts: await Promise.all((rows.results as AttemptRow[]).map((row) => adminAttempt(env, row))),
    total: totalOf(count),
    user: firstReader(one),
  };
}

/* A file */

/** Rows read at a time. */
const BATCH = 2_000;

type Cell = string | number | boolean | null | undefined;

/** A cell of a CSV file. A spreadsheet takes a text that starts with one of
 *  these signs for a formula, so a reader's words get an apostrophe first. */
function cell(value: Cell): string {
  if (value === null || value === undefined) return "";
  const text =
    typeof value === "string" ? value.replace(/^(?=[=+\-@\t\r])/, "'") : String(value);
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

const line = (cells: Cell[]): string => `${cells.map(cell).join(",")}\r\n`;

/** What an event's data may have, in the order of its columns. */
const DATA_COLUMNS = [
  "attempt",
  "choice",
  "right",
  "total",
  "marks",
  "responses",
  "seconds",
  "again",
  "place",
  "view",
  "how",
  "preset",
  "askOpened",
  "askSide",
  "askWidth",
  "textSize",
  "colorMode",
  "windowWidth",
] as const;

type Row = { rowid: number } & Record<string, Cell>;

/** What a file has: its first line, the rows after one, and a row as cells. A
 *  reader is their account's random ID, never their name or email address. */
const FILES: Record<Download, { head: string[]; sql: string; cells: (row: Row) => Cell[] }> = (() => {
  const events = (use: "research" | "improve") => ({
    head: ["time", "reader", "visit", "device", "event", "subject", ...DATA_COLUMNS],
    sql: `select "id" as "rowid", "created_at", "user_id", "visit", "device", "kind", "subject", "data"
      from "site_event" where "${use}" = 1 and "created_at" >= ?1 and "id" > ?2
      order by "id" limit ${BATCH}`,
    cells: (row: Row) => {
      const data = JSON.parse(row.data as string) as Record<string, Cell | object>;
      return [
        new Date(row.created_at as number).toISOString(),
        row.user_id,
        row.visit,
        row.device,
        row.kind,
        row.subject,
        ...DATA_COLUMNS.map((name): Cell => {
          const value = data[name];
          // The first choice is 1, as a reader counts them.
          if (name === "choice" && typeof value === "number") return value + 1;
          // Apart, so that a spreadsheet does not take them for one number.
          if (name === "marks" && typeof value === "string") return [...value].join(" ");
          return value && typeof value === "object" ? JSON.stringify(value) : (value as Cell);
        }),
      ];
    },
  });
  return {
    research: events("research"),
    improve: events("improve"),
    questions: {
      head: [
        ...["time", "reader", "chat", "how", "question", "about", "picked", "chapter", "answer"],
        ...["ended", "model", "milliseconds", "rating", "reason", "comment"],
      ],
      sql: `select "q"."rowid" as "rowid", ${ASKED_COLUMNS} ${ASKED_TABLES}
        where "q"."role" = 'user' and "q"."created_at" >= ?1 and "q"."rowid" > ?2
        order by "q"."rowid" limit ${BATCH}`,
      cells: (row: Row) => {
        const asked = row as unknown as AskedRow;
        const context = asked.context ? (JSON.parse(asked.context) as TurnContext) : null;
        const picked = context?.question?.picked ?? null;
        return [
          new Date(asked.at).toISOString(),
          asked.userId,
          asked.chat,
          asked.how,
          asked.text,
          aboutOf(context),
          picked === null ? null : picked + 1,
          context?.page,
          asked.answer,
          asked.stop_reason,
          asked.model,
          asked.latency_ms,
          asked.rating,
          asked.reason,
          asked.comment,
        ];
      },
    },
  };
})();

function download(env: Env, params: URLSearchParams): Response {
  const what = oneOf(params, "what", DOWNLOADS);
  const { head, sql, cells } = FILES[what];
  const start = since(params);
  const encoder = new TextEncoder();
  let after = 0;
  // Each batch is read as the browser takes the one before.
  const body = new ReadableStream<Uint8Array>({
    start(controller) {
      // Spreadsheets need the mark at the start to read the file as UTF-8.
      controller.enqueue(encoder.encode(`\uFEFF${line(head)}`));
    },
    async pull(controller) {
      const { results } = await env.DB.prepare(sql).bind(start, after).all<Row>();
      if (results.length > 0) {
        controller.enqueue(encoder.encode(results.map((row) => line(cells(row))).join("")));
        after = results[results.length - 1].rowid;
      }
      if (results.length < BATCH) controller.close();
    },
  });
  const day = new Date().toISOString().slice(0, 10);
  return new Response(body, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="cpabear-${what}-${day}.csv"`,
      "cache-control": "no-store",
    },
  });
}
