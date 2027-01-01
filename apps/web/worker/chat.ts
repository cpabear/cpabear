import Anthropic from "@anthropic-ai/sdk";
import {
  LIMITS,
  VIEW_LIMITS,
  type ChatRequest,
  type QuestionRef,
  type ReaderView,
  type SimulationWork,
  type StreamEvent,
  type Usage,
  type ViewPart,
  type ViewQuestion,
} from "@cpabear/core/ask-ai/protocol";
import { presetById } from "@cpabear/core/ask-ai/presets";
import {
  parseSavedId,
  type SavedAnswer,
  type SavedTurn,
} from "@cpabear/core/ask-ai/saved";
import { cardChapter } from "@cpabear/core/flashcards/address";
import { configuredProviders, currentUser } from "./auth";
import { bookVersion, loadPage, loadQuestion, loadSavedAnswer } from "./context";
import type { Env } from "./env";
import { apiError, fromOwnSite, onOwnHost, readJson } from "./http";
import { SYSTEM_PROMPT } from "./prompts";
import { emailConfigured } from "./email";
import { questionLimit } from "./plans";
import {
  buildTurn,
  FollowupSplitter,
  turnedCard,
  type BuiltTurn,
  type Quote,
  type TurnContext,
  type TurnRequest,
} from "./turn";
import { refundQuestion, takeQuestion } from "./usage";

// POST /api/ask-ai/chat: one question from a signed-in reader, answered by
// Claude as a stream of server-sent events (see StreamEvent in packages/core/src/ask-ai/protocol.ts).
//
// The browser sends where the reader is (the page, the heading, the question
// they opened Ask AI from, any highlighted text, and what is on their screen:
// the sections and practice questions that show, or the flashcard, by ID, with
// how much of the screen each fills) and either a preset ID or their own words. This handler
// reads the book's text for those from the build (context.ts), so the
// browser cannot put anything but highlights and questions in front of the
// model. Book text already sent earlier in the chat is not sent again.
//
// The chat's history lives in D1, not in the browser: each question replays
// the earlier messages exactly as they were sent and returned, which the
// prompt cache and the model's thinking both rely on. The history is only
// ever added to. Saved answers the panel played (packages/core/src/ask-ai/saved.ts) are not in it
// until the reader asks something after them: that question names them, and
// this handler records each, with the preset it answered, before the new
// question.

/** Room for the model's thinking and a long answer. */
const MAX_TOKENS = 8000;
/** Haiku 5.5 defaults to "medium"; "low" answers sooner and does well on
 *  explanations grounded in the book's text. */
const EFFORT = "low" as const;

/** Whether Ask AI is set up, and the request came to a host where sign-in
 *  works. */
export function isAvailable(request: Request, env: Env): boolean {
  return Boolean(
    onOwnHost(request, env) &&
      env.ANTHROPIC_API_KEY &&
      env.BETTER_AUTH_SECRET &&
      (configuredProviders(env).length > 0 || emailConfigured(env)),
  );
}

/* The request */

type ValidRequest = TurnRequest & {
  conversationId: string | null;
  saved: SavedTurn[];
};

const ID = /^[\w-]{1,200}$/;
const QUESTION_ID = /^(MCQ|PRB|TBS)-(FAR|AUD|REG|BAR|ISC|TCP)-\d{5}$/;
const QUESTION_LABEL = /^(Practice Question|Review Question|Question) \d{1,4}$/;
/** What the chat, or the reader's screen, may be about: a practice question,
 *  a simulation, or a flashcard. */
const isQuestion = (id: string) => QUESTION_ID.test(id) || cardChapter(id) !== null;
const PARTS: readonly ViewPart[] = ["all", "start", "middle", "end"];

/** The choice the reader picked, or null. */
function validPick(value: unknown): number | null {
  return Number.isInteger(value) && (value as number) >= 0 && (value as number) < 10
    ? (value as number)
    : null;
}

/** The reader's responses to a simulation. The model is told only of those
 *  the simulation asks for, in the simulation's own words (responsesText in
 *  packages/core/src/simulation/text.ts). */
function validWork(value: unknown): SimulationWork | null {
  if (!value || typeof value !== "object") return null;
  const { responses, checked } = value as Partial<SimulationWork>;
  if (!responses || typeof responses !== "object") return null;
  return {
    responses: Object.fromEntries(
      Object.entries(responses)
        .filter(
          ([id, response]) =>
            /^[\w.-]{1,100}$/.test(id) &&
            typeof response === "string" &&
            response.length <= LIMITS.response,
        )
        .slice(0, LIMITS.responses),
    ),
    checked: checked === true,
  };
}

/** What is on the reader's screen, keeping only well-formed entries. */
function validView(value: unknown): ReaderView | null {
  if (!value || typeof value !== "object") return null;
  const view = value as Partial<ReaderView>;
  const share = (n: unknown) =>
    typeof n === "number" && Number.isFinite(n) ? Math.min(1, Math.max(0, n)) : 0;
  const part = (p: unknown): ViewPart =>
    PARTS.includes(p as ViewPart) ? (p as ViewPart) : "middle";
  const sections = (Array.isArray(view.sections) ? view.sections : [])
    .slice(0, VIEW_LIMITS.sections)
    .flatMap((section) => {
      const id =
        section?.id === null
          ? null
          : typeof section?.id === "string" && ID.test(section.id)
            ? section.id
            : undefined;
      return id === undefined ? [] : [{ id, share: share(section.share), part: part(section.part) }];
    });
  const questions = (Array.isArray(view.questions) ? view.questions : [])
    .slice(0, VIEW_LIMITS.questions)
    .flatMap((question): ViewQuestion[] => {
      if (typeof question?.id !== "string" || !isQuestion(question.id)) return [];
      const touched = question.touched;
      const work = validWork(question.work);
      return [
        {
          id: question.id,
          label:
            typeof question.label === "string" && QUESTION_LABEL.test(question.label)
              ? question.label
              : null,
          share: share(question.share),
          part: part(question.part),
          picked: validPick(question.picked),
          ...(work ? { work } : {}),
          answerShown: question.answerShown === true,
          touched:
            typeof touched === "number" && Number.isFinite(touched) && touched >= 0
              ? Math.round(touched)
              : null,
        },
      ];
    });
  const focus = view.focus;
  const validFocus =
    focus &&
    (focus.kind === "question" || focus.kind === "section") &&
    (focus.id === null ||
      (typeof focus.id === "string" &&
        (focus.kind === "question" ? isQuestion(focus.id) : ID.test(focus.id))))
      ? { kind: focus.kind, id: focus.id }
      : null;
  return {
    sections,
    questions,
    focus: validFocus,
    ...(view.exam === true ? { exam: true } : {}),
  };
}

function validate(body: ChatRequest | null): ValidRequest | string {
  if (!body || typeof body !== "object") return "The request is not valid.";
  const preset = presetById(body.promptId);
  if (body.promptId && !preset) return "That suggested question is not available.";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  if (!preset && !message) return "Type a question first.";
  if (message.length > LIMITS.message) {
    return `Questions can be up to ${LIMITS.message.toLocaleString("en-US")} characters.`;
  }
  const context = body.context ?? {};
  const path =
    typeof context.path === "string" &&
    context.path.startsWith("/") &&
    context.path.length <= 300
      ? context.path
      : null;
  const section =
    typeof context.section === "string" && ID.test(context.section)
      ? context.section
      : null;
  const question: QuestionRef | null =
    context.question &&
    typeof context.question.id === "string" &&
    isQuestion(context.question.id)
      ? {
          id: context.question.id,
          picked: validPick(context.question.picked),
          work: validWork(context.question.work),
        }
      : null;
  const quotes: Quote[] = [];
  for (const quote of Array.isArray(context.quotes) ? context.quotes : []) {
    const text = typeof quote?.text === "string" ? quote.text.trim() : "";
    if (!text) continue;
    if (text.length > LIMITS.quote || quotes.length === LIMITS.quotes) {
      return `Highlights can be up to ${LIMITS.quote.toLocaleString("en-US")} characters, ${LIMITS.quotes} at a time.`;
    }
    quotes.push({
      text,
      section:
        typeof quote.section === "string" && ID.test(quote.section)
          ? quote.section
          : null,
    });
  }
  const conversationId =
    typeof body.conversationId === "string" && /^[\w-]{8,64}$/.test(body.conversationId)
      ? body.conversationId
      : null;
  const view = validView(context.view);
  const saved = (Array.isArray(body.saved) ? body.saved : [])
    .slice(0, LIMITS.turns)
    .flatMap((turn): SavedTurn[] =>
      typeof turn?.id === "string" && parseSavedId(turn.id)
        ? [
            {
              id: turn.id,
              picked: validPick(turn.picked),
            },
          ]
        : [],
    );
  const followup = !preset && body.followup === true;
  return { conversationId, preset, message, followup, path, section, question, quotes, view, saved };
}

/* The chat so far */

type MessageRow = {
  seq: number;
  role: "user" | "assistant";
  content: string;
  context: string | null;
  stop_reason: string | null;
};

/** The earlier questions and answers to send again. A question the model
 *  refused, or that got no answer, is left out with its reply. */
function replay(rows: MessageRow[]): {
  messages: Anthropic.MessageParam[];
  sent: Set<string>;
  answers: Record<string, string>;
  questions: number;
} {
  const messages: Anthropic.MessageParam[] = [];
  const sent = new Set<string>();
  const answers: Record<string, string> = {};
  let questions = 0;
  rows.forEach((row, index) => {
    if (row.role !== "user") return;
    questions++;
    const reply = rows[index + 1];
    if (!reply || reply.role !== "assistant" || reply.stop_reason === "refusal") {
      return;
    }
    const answer = JSON.parse(reply.content) as Anthropic.ContentBlockParam[];
    if (!Array.isArray(answer) || answer.length === 0) return;
    messages.push(
      { role: "user", content: JSON.parse(row.content) },
      { role: "assistant", content: answer },
    );
    const context = row.context ? (JSON.parse(row.context) as TurnContext) : null;
    for (const ref of context?.sent ?? []) sent.add(ref);
    Object.assign(answers, context?.answers);
  });
  return { messages, sent, answers, questions };
}

/* Saved answers */

type SavedExchange = { request: TurnRequest; answer: SavedAnswer };

/**
 * The saved answers the panel played since the chat's last answer from the
 * API, each with the question it answered, built as the reader would have
 * asked it. Only answers this build serves count, so the browser cannot put
 * words in the model's mouth; one the build no longer serves (its question
 * changed) is left out.
 */
async function savedTurns(env: Env, turns: SavedTurn[]): Promise<SavedExchange[]> {
  const exchanges: SavedExchange[] = [];
  for (const turn of turns) {
    const parsed = parseSavedId(turn.id);
    const preset = presetById(parsed?.preset);
    const answer = parsed && preset ? await loadSavedAnswer(env, turn.id) : null;
    const question = answer ? await loadQuestion(env, parsed!.question) : null;
    const page = question ? await loadPage(env, question.page) : null;
    if (!parsed || !answer || !question || !page) continue;
    exchanges.push({
      answer,
      request: {
        preset: preset!,
        message: "",
        path: page.url,
        section: question.section,
        question: { id: parsed.question, picked: turn.picked },
        quotes: [],
        view: null,
        // A saved answer about a simulation was written without the reader's
        // responses, which come with the question that follows it.
        withoutPick: question.kind === "simulation",
        ...(question.kind === "flashcard" ? turnedCard(parsed.question) : {}),
      },
    });
  }
  return exchanges;
}

export async function handleChat(
  request: Request,
  env: Env,
  ctx: ExecutionContext,
): Promise<Response> {
  if (!isAvailable(request, env)) {
    return apiError(503, "unavailable", "Ask AI is not available right now.");
  }
  if (!fromOwnSite(request, env)) {
    return apiError(403, "origin", "Ask AI only answers the book's own pages.");
  }
  const user = await currentUser(request, env);
  if (!user) return apiError(401, "signin", "Sign in to ask a question.");

  const valid = validate(await readJson<ChatRequest>(request));
  if (typeof valid === "string") return apiError(400, "invalid", valid);

  // The chat so far, if this continues one.
  let rows: MessageRow[] = [];
  if (valid.conversationId) {
    const owned = await env.DB.prepare(
      `select "id" from "ai_conversation" where "id" = ?1 and "user_id" = ?2`,
    )
      .bind(valid.conversationId, user.id)
      .first();
    if (!owned) {
      return apiError(404, "not-found", "This chat has ended. Start a new one.");
    }
    const result = await env.DB.prepare(
      `select "seq", "role", "content", "context", "stop_reason" from "ai_message"
       where "conversation_id" = ?1 order by "seq"`,
    )
      .bind(valid.conversationId)
      .all<MessageRow>();
    rows = result.results;
  }
  const history = replay(rows);
  const saved = await savedTurns(env, valid.saved);
  if (history.questions + saved.length >= LIMITS.turns) {
    return apiError(
      409,
      "too-long",
      "This chat is getting long. Start a new one to keep answers focused.",
    );
  }

  const taken = await takeQuestion(env, user.id, questionLimit(user, env));
  if (!taken.allowed) {
    return apiError(
      429,
      "limit",
      `You have asked your ${taken.usage.limit} questions for today.`,
      { usage: taken.usage },
    );
  }
  let usage: Usage = taken.usage;

  // The saved answers first, each after the question it answered, then
  // this question, so each sends only the book text the chat does not have.
  const sent = new Set(history.sent);
  const answers = { ...history.answers };
  const messages: Anthropic.MessageParam[] = [...history.messages];
  const savedAsked: (SavedExchange & { asked: BuiltTurn })[] = [];
  for (const item of saved) {
    const asked = await buildTurn(env, item.request, sent, answers);
    for (const ref of asked.context.sent) sent.add(ref);
    Object.assign(answers, asked.context.answers);
    messages.push(
      { role: "user", content: asked.content },
      { role: "assistant", content: [{ type: "text", text: item.answer.text }] },
    );
    savedAsked.push({ ...item, asked });
  }
  const turn = await buildTurn(env, valid, sent, answers);
  messages.push({ role: "user", content: turn.content });

  const now = Date.now();
  const isNew = !valid.conversationId;
  const conversationId = valid.conversationId ?? crypto.randomUUID();
  const questionId = crypto.randomUUID();
  const answerId = crypto.randomUUID();
  let seq = rows.length ? rows[rows.length - 1].seq + 1 : 0;

  const writes: D1PreparedStatement[] = [];
  if (isNew) {
    writes.push(
      env.DB.prepare(
        `insert into "ai_conversation" ("id", "user_id", "page_uid", "book_version", "model", "created_at")
         values (?1, ?2, ?3, ?4, ?5, ?6)`,
      ).bind(
        conversationId,
        user.id,
        turn.context.page,
        await bookVersion(env),
        env.AI_MODEL,
        now,
      ),
    );
  }
  const askQuestion = (
    id: string,
    at: number,
    preset: TurnRequest["preset"],
    text: string,
    asked: BuiltTurn,
  ) =>
    env.DB.prepare(
      `insert into "ai_message" ("id", "conversation_id", "seq", "role", "prompt_id", "text", "content", "context", "created_at")
       values (?1, ?2, ?3, 'user', ?4, ?5, ?6, ?7, ?8)`,
    ).bind(
      id,
      conversationId,
      at,
      preset?.id ?? null,
      preset ? preset.label : text,
      JSON.stringify(asked.content),
      JSON.stringify(asked.context),
      now,
    );
  for (const item of savedAsked) {
    writes.push(
      askQuestion(crypto.randomUUID(), seq, item.request.preset, "", item.asked),
      env.DB.prepare(
        `insert into "ai_message" ("id", "conversation_id", "seq", "role", "text", "content", "model", "stop_reason", "saved_id", "created_at")
         values (?1, ?2, ?3, 'assistant', ?4, ?5, ?6, 'end_turn', ?7, ?8)`,
      ).bind(
        crypto.randomUUID(),
        conversationId,
        seq + 1,
        item.answer.text,
        JSON.stringify([{ type: "text", text: item.answer.text }]),
        item.answer.model,
        item.answer.id,
        now,
      ),
    );
    seq += 2;
  }
  writes.push(askQuestion(questionId, seq, valid.preset, valid.message, turn));
  await env.DB.batch(writes);

  // Stream the answer to the browser as it arrives, then record it.
  const encoder = new TextEncoder();
  const { readable, writable } = new TransformStream<Uint8Array, Uint8Array>();
  const writer = writable.getWriter();
  let readerConnected = true;
  const send = async (event: StreamEvent) => {
    if (!readerConnected) return;
    try {
      await writer.write(encoder.encode(`data: ${JSON.stringify(event)}\n\n`));
    } catch {
      // The reader stopped the answer or left the page.
      readerConnected = false;
    }
  };

  const run = async () => {
    await send({ type: "start", conversationId, messageId: answerId, usage });

    const client = new Anthropic({
      apiKey: env.ANTHROPIC_API_KEY,
      baseURL: env.ANTHROPIC_BASE_URL || undefined,
    });
    const stream = client.messages.stream({
      model: env.AI_MODEL,
      max_tokens: MAX_TOKENS,
      output_config: { effort: EFFORT },
      // Caches the system prompt, the book text, and the chat so far, so
      // each follow-up question reads them from the cache.
      cache_control: { type: "ephemeral" },
      system: SYSTEM_PROMPT,
      messages,
    });

    const splitter = new FollowupSplitter();
    let final: Anthropic.Message | null = null;
    let failure: unknown = null;
    try {
      for await (const event of stream) {
        if (
          event.type === "content_block_delta" &&
          event.delta.type === "text_delta"
        ) {
          const shown = splitter.push(event.delta.text);
          if (shown) await send({ type: "delta", text: shown });
          if (!readerConnected) {
            stream.abort();
            break;
          }
        }
      }
      const rest = splitter.flush();
      if (rest) await send({ type: "delta", text: rest });
      if (readerConnected) final = await stream.finalMessage();
    } catch (error) {
      if (readerConnected) failure = error;
    }
    // The answer as the reader saw it, without the follow-ups, is what the
    // chat keeps and replays.
    const text = splitter.answer.trimEnd();

    const recordAnswer = (
      content: unknown,
      stopReason: string,
      message: Anthropic.Message | null,
    ) =>
      env.DB.prepare(
        `insert into "ai_message" ("id", "conversation_id", "seq", "role", "text", "content", "model", "stop_reason",
           "input_tokens", "output_tokens", "cache_read_tokens", "cache_write_tokens", "latency_ms", "created_at")
         values (?1, ?2, ?3, 'assistant', ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13)`,
      )
        .bind(
          answerId,
          conversationId,
          seq + 1,
          text,
          JSON.stringify(content),
          message?.model ?? env.AI_MODEL,
          stopReason,
          message?.usage.input_tokens ?? null,
          message?.usage.output_tokens ?? null,
          message?.usage.cache_read_input_tokens ?? null,
          message?.usage.cache_creation_input_tokens ?? null,
          Date.now() - now,
          Date.now(),
        )
        .run();

    try {
      if (final) {
        const stopReason = final.stop_reason ?? "end_turn";
        if (stopReason === "refusal") {
          // A question the model declines does not count.
          await refundQuestion(env, user.id, taken.day);
          usage = { ...usage, used: Math.max(0, usage.used - 1) };
        }
        await recordAnswer([{ type: "text", text }], stopReason, final);
        await send({
          type: "done",
          stopReason,
          usage,
          followups: stopReason === "refusal" ? [] : splitter.followups(),
        });
      } else if (text) {
        // Stopped by the reader, or cut off by an error partway: keep what
        // was written, so a follow-up question sees it.
        await recordAnswer(
          [{ type: "text", text }],
          failure ? "error" : "stopped",
          null,
        );
        if (failure) {
          console.error("Ask AI: the model stopped partway", failure);
          await send({
            type: "error",
            message: "The answer stopped partway. Try asking again.",
            usage,
          });
        }
      } else {
        // No answer at all: forget the question, and give it back unless the
        // reader stopped it.
        await env.DB.prepare(`delete from "ai_message" where "id" = ?1`)
          .bind(questionId)
          .run();
        if (isNew) {
          await env.DB.prepare(`delete from "ai_conversation" where "id" = ?1`)
            .bind(conversationId)
            .run();
        }
        if (failure) {
          console.error("Ask AI: the model call failed", failure);
          await refundQuestion(env, user.id, taken.day);
          usage = { ...usage, used: Math.max(0, usage.used - 1) };
          await send({
            type: "error",
            message:
              failure instanceof Anthropic.RateLimitError ||
              failure instanceof Anthropic.InternalServerError
                ? "Ask AI is busy right now. Try again in a minute."
                : "Ask AI could not answer. Try again.",
            usage,
          });
        }
      }
    } catch (error) {
      console.error("Ask AI: could not record the answer", error);
    } finally {
      try {
        await writer.close();
      } catch {
        // Already closed by the reader.
      }
    }
  };

  ctx.waitUntil(run());
  return new Response(readable, {
    headers: {
      "content-type": "text/event-stream; charset=utf-8",
      "cache-control": "no-store",
      "x-accel-buffering": "no",
    },
  });
}
