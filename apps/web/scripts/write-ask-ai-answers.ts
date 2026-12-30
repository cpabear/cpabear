// Writes Ask AI's saved answers: an answer to each suggested question
// (packages/core/src/ask-ai/presets.ts) about each multiple-choice question and
// each task-based simulation, kept in ask-ai-answers/<section>/<question
// ID>.json, and about each flashcard, kept in
// ask-ai-answers/flashcards/<chapter uid>.json (packages/core/src/ask-ai/saved.ts).
// Below, "question" means any of them.
// The panel plays a saved answer back like a live one, with no call to the
// API. Each answer is written from the same book text a reader's question
// would send (worker/turn.ts) and the same system prompt (worker/prompts.ts),
// with a note that every reader who asks will get it. No suggested question
// depends on the reader's pick or responses, so each has one answer per
// question.
//
// Run `npm run build` first: the script reads the book's text from build/.
//
//   npm run write-ask-ai-answers -- [which] [how]
//
// Which answers (by default, every one that is missing, or that was written
// for an earlier version of its question):
//   --section far           one exam section
//   --chapter far-inventory one chapter, by its uid
//   --question MCQ-FAR-00012  one question (repeat for more), one simulation
//                           (TBS-FAR-00012), or one flashcard
//                           (far-inventory.lifo-liquidation)
//   --only flashcards       flashcards alone, "simulations" alone, or
//                           "questions" (multiple-choice) alone
//   --preset mcq-concept    one suggested question (repeat for more)
//   --rewrite               write current answers again too, as new versions
//   --limit 20              at most this many answers
//
// How:
//   --dry-run   count them and estimate the input; send nothing
//   --now       ask the API one answer after another, at the regular price;
//               for a handful of answers
//   (default)   send them as Message Batches, at half the price; batches
//               usually finish within an hour, and their IDs are kept in
//               .ask-ai-batches/ until --collect writes their answers
//   --collect   write the answers of finished batches
//   --model ID  the model to write with (default: AI_MODEL in wrangler.jsonc,
//               the one that answers live questions)
//   --effort E  low, medium, high, xhigh, or max (default: medium)
//
// The API key comes from ANTHROPIC_API_KEY or `ant auth login`.
//
// Answers can also be written without the API, such as in a Claude Code
// session, and filed with --import, which checks each one and gives it its
// ID and version as the API's answers get theirs:
//
//   npm run write-ask-ai-answers -- --import answers.md [--model claude-code]
//
// The file holds any number of questions' answers, each answer after a
// comment that names it and followed by its follow-up questions:
//
//   <!-- question MCQ-FAR-00001 -->
//   <!-- answer mcq-explain-choices -->
//   The answer, in Markdown, as the system prompt (worker/prompts.ts) asks.
//   <!-- followups -->
//   - A follow-up question?
//
// A flashcard is named by its key: <!-- question far-inventory.lifo-liquidation -->.
//
// --model names who wrote them (default: claude-code).

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import Anthropic from "@anthropic-ai/sdk";
import type { AskAiPage, AskAiQuestion } from "@cpabear/core/ask-ai/protocol";
import {
  FLASHCARD_PRESETS,
  flashcardPresets,
  isCalculationChoices,
  PRESETS,
  presetsFor as offeredPresets,
  SIMULATION_PRESETS,
} from "@cpabear/core/ask-ai/presets";
import {
  SAVED_CARDS_DIR,
  SAVED_SOURCE_DIR,
  savedId,
  savedKey,
  type SavedAnswersSource,
  type SavedCardAnswersSource,
} from "@cpabear/core/ask-ai/saved";
import { cardChapter } from "@cpabear/core/flashcards/address";
import { loadPage } from "../worker/context";
import type { Env } from "../worker/env";
import { SYSTEM_PROMPT } from "../worker/prompts";
import { buildTurn, FollowupSplitter, turnedCard } from "../worker/turn";

// npm runs this from the site's folder, apps/web.
const ROOT = process.cwd();
const REPOSITORY = path.join(ROOT, "../..");
const BUILD = path.join(ROOT, "build");
const SOURCE = path.join(ROOT, SAVED_SOURCE_DIR);
const BATCHES = path.join(ROOT, ".ask-ai-batches");

/** Room for the model's thinking and a long answer. */
const MAX_TOKENS = 16000;
/** A batch holds at most 100,000 requests and 256 MB. */
const BATCH_REQUESTS = 50_000;
const BATCH_BYTES = 200 * 1024 * 1024;
const EFFORTS = ["low", "medium", "high", "xhigh", "max"] as const;
type Effort = (typeof EFFORTS)[number];

/** Told to the model with every request, after the system prompt. */
const SAVED_NOTE = `# This answer is saved

This answer is written once, saved, and shown to every reader who asks this suggested question about this practice question. Readers who get it may not have answered yet, or may have picked any choice: do not mention or guess what they picked or whether they answered, and give the correct answer with its reasoning. The book already shows them a sentence or two about each choice once they answer, so make every sentence count. Do not refer to what is on the reader's screen beyond the question. The reader may have met this question in a practice session and never opened the chapter, so the answer must be complete without it: do not mention the chapter, its examples, tables, or exercises, or any company or person who is not in the question. State the rule itself. One link to a section for more reading is welcome, as long as nothing in the answer depends on it.`;

const SAVED_CARD_NOTE = `# This answer is saved

This answer is written once, saved, and shown to every reader who asks this suggested question about this flashcard. They have turned the card over, so they see its question and its answer: add to them rather than repeat them. Do not refer to anything else on the reader's screen. The reader may never have opened the chapter: do not mention it or its examples.`;

const SAVED_SIMULATION_NOTE = `# This answer is saved

This answer is written once, saved, and shown to every reader who asks this suggested question about this simulation. Readers who get it may not have entered anything yet, or may have finished: do not mention or guess their responses. Unless the suggested question asks for the solution, give no response's answer away. Do not refer to what is on the reader's screen beyond the simulation. The reader may never have opened the chapter: do not mention it or its examples.`;

const NOTES: Record<Question["kind"], string> = {
  "multiple-choice": SAVED_NOTE,
  simulation: SAVED_SIMULATION_NOTE,
  flashcard: SAVED_CARD_NOTE,
};

/** Every suggested question that can have a saved answer. */
const ALL_PRESETS: SavedPreset[] = [...PRESETS, ...SIMULATION_PRESETS, ...FLASHCARD_PRESETS];

/** What --only takes, and the kind of question each stands for. */
const ONLY: Record<string, Question["kind"]> = {
  questions: "multiple-choice",
  simulations: "simulation",
  flashcards: "flashcard",
};

/* Options */

type Options = {
  sections: Set<string>;
  chapters: Set<string>;
  questions: Set<string>;
  presets: Set<string>;
  only: Question["kind"] | null;
  rewrite: boolean;
  limit: number;
  mode: "dry-run" | "now" | "batch" | "collect" | "import";
  model: string;
  effort: Effort;
  /** Files of answers for --import. */
  files: string[];
};

function liveModel(): string {
  const config = readFileSync(path.join(REPOSITORY, "wrangler.jsonc"), "utf8");
  const model = /"AI_MODEL"\s*:\s*"([^"]+)"/.exec(config)?.[1];
  if (!model) throw new Error("No AI_MODEL in wrangler.jsonc: pass --model.");
  return model;
}

function parseOptions(args: string[]): Options {
  const options: Options = {
    sections: new Set(),
    chapters: new Set(),
    questions: new Set(),
    presets: new Set(),
    only: null,
    rewrite: false,
    limit: Infinity,
    mode: "batch",
    model: "",
    effort: "medium",
    files: [],
  };
  for (let i = 0; i < args.length; i++) {
    const flag = args[i];
    const value = () => {
      const next = args[++i];
      if (next === undefined) throw new Error(`${flag} needs a value.`);
      return next;
    };
    switch (flag) {
      case "--section":
        options.sections.add(value().toLowerCase());
        break;
      case "--chapter":
        options.chapters.add(value());
        break;
      case "--question":
        options.questions.add(questionId(value()));
        break;
      case "--only": {
        const only = value();
        if (!Object.hasOwn(ONLY, only)) {
          throw new Error(`--only is one of ${Object.keys(ONLY).join(", ")}.`);
        }
        options.only = ONLY[only];
        break;
      }
      case "--preset": {
        const id = value();
        if (!ALL_PRESETS.some((preset) => preset.id === id)) {
          throw new Error(`No preset "${id}". Presets: ${ALL_PRESETS.map((p) => p.id).join(", ")}.`);
        }
        options.presets.add(id);
        break;
      }
      case "--rewrite":
        options.rewrite = true;
        break;
      case "--limit":
        options.limit = Number(value());
        if (!Number.isInteger(options.limit) || options.limit < 1) {
          throw new Error("--limit needs a whole number.");
        }
        break;
      case "--dry-run":
        options.mode = "dry-run";
        break;
      case "--now":
        options.mode = "now";
        break;
      case "--collect":
        options.mode = "collect";
        break;
      case "--import":
        options.mode = "import";
        options.files.push(value());
        break;
      case "--model":
        options.model = value();
        break;
      case "--effort": {
        const effort = value() as Effort;
        if (!EFFORTS.includes(effort)) throw new Error(`--effort is one of ${EFFORTS.join(", ")}.`);
        options.effort = effort;
        break;
      }
      default:
        throw new Error(`Unknown option ${flag}. See the top of scripts/write-ask-ai-answers.ts.`);
    }
  }
  options.model ||= options.mode === "import" ? "claude-code" : liveModel();
  return options;
}

/* The book, from the build */

/** The Worker reads the book's text through its static assets binding;
 *  here, from the build folder. */
const env = {
  ASSETS: {
    fetch: async (input: string) => {
      const file = path.join(BUILD, decodeURIComponent(new URL(input).pathname));
      return existsSync(file)
        ? new Response(readFileSync(file), { headers: { "content-type": "application/json" } })
        : new Response(null, { status: 404 });
    },
  },
} as unknown as Env;

/** What can have saved answers. */
type Question = AskAiQuestion & { kind: "multiple-choice" | "simulation" | "flashcard" };
type SavedPreset = { id: string; label: string; prompt: string };

/** An ID as the book writes it: a question's in capitals, and a flashcard's
 *  key, which is lowercase, as it is. */
const questionId = (id: string) => (cardChapter(id) ? id : id.toUpperCase());

function readQuestions(): Map<string, Question> {
  const dir = path.join(BUILD, "ask-ai-context");
  if (!existsSync(dir)) {
    throw new Error("No build/ask-ai-context/. Run `npm run build` first.");
  }
  const questions = new Map<string, Question>();
  for (const folder of ["questions", "cards"]) {
    for (const name of readdirSync(path.join(dir, folder)).sort()) {
      const file = readFileSync(path.join(dir, folder, name), "utf8");
      for (const [id, question] of Object.entries(JSON.parse(file) as Record<string, AskAiQuestion>)) {
        if (Object.hasOwn(NOTES, question.kind)) questions.set(id, question as Question);
      }
    }
  }
  return questions;
}

/** The exam section of each chapter, by its uid, in lowercase. */
const exams = new Map<string, string>();

function examOf(id: string, question: Question): string {
  if (question.kind !== "flashcard") return id.split("-")[1].toLowerCase();
  let exam = exams.get(question.page);
  if (exam === undefined) {
    const file = path.join(BUILD, "ask-ai-context", "pages", `${question.page}.json`);
    exam = (JSON.parse(readFileSync(file, "utf8")) as AskAiPage).exam.toLowerCase();
    exams.set(question.page, exam);
  }
  return exam;
}

/* Answer files */

/** A chapter's flashcards share a file, which is read and written once. */
const cardFiles = new Map<string, SavedCardAnswersSource>();

function sourcePath(id: string): string {
  const chapter = cardChapter(id);
  return chapter
    ? path.join(SOURCE, SAVED_CARDS_DIR, `${chapter}.json`)
    : path.join(SOURCE, id.split("-")[1].toLowerCase(), `${id}.json`);
}

function readSource(id: string): SavedAnswersSource | null {
  const file = sourcePath(id);
  const chapter = cardChapter(id);
  if (!chapter) {
    return existsSync(file) ? (JSON.parse(readFileSync(file, "utf8")) as SavedAnswersSource) : null;
  }
  let cards = cardFiles.get(chapter);
  if (!cards) {
    cards = existsSync(file)
      ? (JSON.parse(readFileSync(file, "utf8")) as SavedCardAnswersSource)
      : { chapter, cards: [] };
    cardFiles.set(chapter, cards);
  }
  return cards.cards.find((card) => card.question === id) ?? null;
}

/** Files a question's answers, or a flashcard's in its chapter's file, whose
 *  cards keep the deck's order. */
function writeSource(source: SavedAnswersSource, questions: Map<string, Question>): void {
  const file = sourcePath(source.question);
  const chapter = cardChapter(source.question);
  let data: SavedAnswersSource | SavedCardAnswersSource = source;
  if (chapter) {
    readSource(source.question);
    const order = [...questions.keys()].filter((id) => cardChapter(id) === chapter);
    const cards = cardFiles.get(chapter)!.cards.filter((card) => card.question !== source.question);
    // A card that is gone from the deck goes to the end.
    const at = ({ question }: SavedAnswersSource) => (order.indexOf(question) + 1 || Infinity);
    data = { chapter, cards: [...cards, source].sort((a, b) => (at(a) === at(b) ? 0 : at(a) - at(b))) };
    cardFiles.set(chapter, data);
  }
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
}

/* What to write */

type Job = {
  customId: string;
  key: string;
  question: string;
  preset: string;
  hash: string;
};

/** The presets a question gets, as the panel offers them. */
function presetsFor(id: string, question: Question): SavedPreset[] {
  if (question.kind === "flashcard") {
    return flashcardPresets(question.calculation);
  }
  if (question.kind === "simulation") return SIMULATION_PRESETS;
  const calculation = isCalculationChoices(question.choices.map((choice) => choice.text));
  return offeredPresets({ question: id, calculation });
}

/** Names a job in a batch, which allows 64 letters, digits, hyphens, and
 *  underscores: too few for some flashcards' keys. */
function customIdOf(id: string, preset: string): string {
  const name = cardChapter(id)
    ? `card-${createHash("sha256").update(id).digest("hex").slice(0, 20)}`
    : id;
  return `${name}_${preset}`;
}

function chooseJobs(options: Options, questions: Map<string, Question>): Job[] {
  const jobs: Job[] = [];
  for (const [id, question] of questions) {
    if (options.only && options.only !== question.kind) continue;
    if (options.sections.size && !options.sections.has(examOf(id, question))) continue;
    if (options.chapters.size && !options.chapters.has(question.page)) continue;
    if (options.questions.size && !options.questions.has(id)) continue;
    const source = readSource(id);
    const current = source?.hash === question.hash ? source : null;
    for (const preset of presetsFor(id, question)) {
      if (options.presets.size && !options.presets.has(preset.id)) continue;
      const key = savedKey(id, preset.id);
      const written = current?.answers.some((answer) => answer.id.startsWith(`${key}.v`));
      if (written && !options.rewrite) continue;
      jobs.push({
        customId: customIdOf(id, preset.id),
        key,
        question: id,
        preset: preset.id,
        hash: question.hash,
      });
      if (jobs.length >= options.limit) return jobs;
    }
  }
  return jobs;
}

/** One answer's request: the book text a reader's question would send. */
async function requestFor(
  job: Job,
  question: Question,
  options: Options,
): Promise<Anthropic.Messages.MessageCreateParamsNonStreaming> {
  const preset = ALL_PRESETS.find((p) => p.id === job.preset)!;
  const page = await loadPage(env, question.page);
  if (!page) throw new Error(`${job.question}: no chapter ${question.page} in the build.`);
  const turn = await buildTurn(
    env,
    {
      preset,
      message: "",
      path: page.url,
      section: question.section,
      question: { id: job.question, picked: null },
      quotes: [],
      view: null,
      withoutPick: true,
      ...(question.kind === "flashcard" ? turnedCard(job.question) : {}),
    },
    new Set(),
    {},
  );
  // The system prompt is the same for every answer, and a question's book
  // text the same for each of its answers, so both end a cached prefix.
  // Where the reader is comes after the book text, in a block of its own, so
  // it does not break it.
  const [first, ...rest] = turn.content;
  const at = first.text.search(/\n\n<reader_(?:answer|view)[ >]/);
  const content: Anthropic.TextBlockParam[] =
    at > 0 && rest.length
      ? [
          { type: "text", text: first.text.slice(0, at), cache_control: { type: "ephemeral", ttl: "1h" } },
          { type: "text", text: first.text.slice(at + 2) },
          ...rest,
        ]
      : turn.content;
  return {
    model: options.model,
    max_tokens: MAX_TOKENS,
    output_config: { effort: options.effort },
    system: [
      { type: "text", text: SYSTEM_PROMPT },
      {
        type: "text",
        text: NOTES[question.kind],
        cache_control: { type: "ephemeral", ttl: "1h" },
      },
    ],
    messages: [{ role: "user", content }],
  };
}

/* Writing the answers */

/** Characters the book's style rules out (AGENTS.md); the system prompt
 *  asks the model to avoid them. Straight quotes and three periods replace
 *  their curly and single-character forms; the rest are reported. */
const TIDY: [RegExp, string][] = [
  [/[\u2018\u2019]/g, "'"],
  [/[\u201C\u201D]/g, '"'],
  [/\u2026/g, "..."],
  // No-break, thin, and narrow no-break spaces.
  [/[\u00A0\u2009\u202F]/g, " "],
  // Zero-width spaces and joiners, and the byte order mark.
  [/[\u200B\u200C\u200D\uFEFF]/g, ""],
];
// Dashes, arrows, the minus sign, decorative bullets, check and cross marks,
// and emoji.
const FLAGGED =
  /[\u2013\u2014\u2190-\u21FF\u2212\u2022\u25CF\u2605\u25C6\u25B2\u2713\u2705\u2717\u274C]|\p{Extended_Pictographic}/u;

type Written = { job: Job; message: Anthropic.Message };

/** An answer ready to file, from the API or from --import. */
type Draft = { job: Job; text: string; followups: string[]; model: string };

/** The API's answers as drafts; an answer that did not finish is skipped. */
function draftsOf(results: Written[], skipped: string[]): Draft[] {
  const drafts: Draft[] = [];
  for (const { job, message } of results) {
    if (message.stop_reason !== "end_turn") {
      skipped.push(`${job.key}: stopped with ${message.stop_reason}`);
      continue;
    }
    const splitter = new FollowupSplitter();
    for (const block of message.content) {
      if (block.type === "text") splitter.push(block.text);
    }
    splitter.flush();
    drafts.push({ job, text: splitter.answer, followups: splitter.followups(), model: message.model });
  }
  return drafts;
}

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

/** Adds finished answers to their questions' files. An answer whose
 *  question changed since it was sent is dropped, and so is a saved answer
 *  to a suggested question the question no longer gets. */
function writeAnswers(
  drafts: Draft[],
  questions: Map<string, Question>,
  skipped: string[] = [],
): void {
  const byQuestion = new Map<string, Draft[]>();
  for (const draft of drafts) {
    const list = byQuestion.get(draft.job.question) ?? [];
    list.push(draft);
    byQuestion.set(draft.job.question, list);
  }
  let written = 0;
  const flagged: string[] = [];
  for (const [id, list] of byQuestion) {
    const question = questions.get(id);
    const source = readSource(id);
    const file: SavedAnswersSource = {
      question: id,
      hash: question?.hash ?? "",
      // Answers written for an earlier version of the question go.
      answers: source && source.hash === question?.hash ? source.answers : [],
      versions: { ...source?.versions },
    };
    for (const { job, ...draft } of list) {
      if (!question || job.hash !== question.hash) {
        skipped.push(`${job.key}: the question changed since it was sent`);
        continue;
      }
      let text = draft.text.trim();
      for (const [pattern, replacement] of TIDY) text = text.replace(pattern, replacement);
      if (!text) {
        skipped.push(`${job.key}: no text`);
        continue;
      }
      const version = (file.versions[job.key] ?? 0) + 1;
      const answerId = savedId(job.key, version);
      if (FLAGGED.test(text)) flagged.push(answerId);
      file.versions[job.key] = version;
      file.answers = file.answers.filter((answer) => !answer.id.startsWith(`${job.key}.v`));
      file.answers.push({
        id: answerId,
        preset: job.preset,
        text,
        followups: draft.followups,
        model: draft.model,
        written: today(),
      });
      written++;
    }
    if (!question) continue;
    // So do answers to suggested questions it no longer gets, as when its
    // choices become amounts. Their versions stay, so no ID is reused.
    const offered = new Set(presetsFor(id, question).map((preset) => preset.id));
    file.answers = file.answers.filter((answer) => offered.has(answer.preset));
    if (file.answers.length === 0) continue;
    // In the order the panel offers them.
    const order = (preset: string) => ALL_PRESETS.findIndex((p) => p.id === preset);
    file.answers.sort((a, b) => order(a.preset) - order(b.preset));
    writeSource(file, questions);
  }
  console.log(`Wrote ${written} answer(s) for ${byQuestion.size} question(s).`);
  if (skipped.length) console.log(`Skipped ${skipped.length}:\n  ${skipped.join("\n  ")}`);
  if (flagged.length) {
    console.log(
      `These use characters the book avoids (dashes, arrows, symbols); check them:\n  ${flagged.join("\n  ")}`,
    );
  }
}

/* The modes */

async function dryRun(jobs: Job[], questions: Map<string, Question>, options: Options): Promise<void> {
  const byPreset = new Map<string, number>();
  let characters = 0;
  const seen = new Set<string>();
  let cached = 0;
  for (const job of jobs) {
    byPreset.set(job.preset, (byPreset.get(job.preset) ?? 0) + 1);
    const request = await requestFor(job, questions.get(job.question)!, options);
    const size = JSON.stringify(request.system).length + JSON.stringify(request.messages).length;
    characters += size;
    // Every answer after the first for a question reads the book text from
    // the cache, when the batch runs them close together.
    if (seen.has(job.question)) cached += size;
    seen.add(job.question);
  }
  const tokens = (chars: number) => Math.round(chars / 4).toLocaleString("en-US");
  console.log(`${jobs.length} answer(s) for ${seen.size} question(s), with ${options.model} at ${options.effort} effort:`);
  for (const [preset, count] of byPreset) console.log(`  ${preset}: ${count}`);
  console.log(
    `About ${tokens(characters)} input tokens in all (about ${tokens(cached)} of them could be cache reads), plus the answers and thinking.`,
  );
}

async function runNow(jobs: Job[], questions: Map<string, Question>, options: Options): Promise<void> {
  const client = new Anthropic();
  const results: Written[] = [];
  for (const [index, job] of jobs.entries()) {
    console.log(`${index + 1}/${jobs.length} ${job.key}`);
    try {
      const params = await requestFor(job, questions.get(job.question)!, options);
      const message = await client.messages.stream(params).finalMessage();
      results.push({ job, message });
    } catch (error) {
      if (error instanceof Anthropic.RateLimitError) {
        console.log("Rate limited: writing what is done. Run the command again later for the rest.");
        break;
      }
      if (error instanceof Anthropic.APIError) {
        console.log(`  ${job.key}: the API said ${error.status} ${error.message}`);
        continue;
      }
      throw error;
    }
  }
  const skipped: string[] = [];
  writeAnswers(draftsOf(results, skipped), questions, skipped);
}

async function sendBatches(jobs: Job[], questions: Map<string, Question>, options: Options): Promise<void> {
  const client = new Anthropic();
  mkdirSync(BATCHES, { recursive: true });
  let requests: Anthropic.Messages.BatchCreateParams.Request[] = [];
  let sentJobs: Job[] = [];
  let bytes = 0;
  const send = async () => {
    if (!requests.length) return;
    const batch = await client.messages.batches.create({ requests });
    writeFileSync(path.join(BATCHES, `${batch.id}.json`), JSON.stringify({ jobs: sentJobs }, null, 2));
    console.log(`Sent batch ${batch.id} with ${requests.length} answer(s).`);
    requests = [];
    sentJobs = [];
    bytes = 0;
  };
  for (const job of jobs) {
    const request = {
      custom_id: job.customId,
      params: await requestFor(job, questions.get(job.question)!, options),
    };
    const size = JSON.stringify(request).length;
    if (requests.length >= BATCH_REQUESTS || bytes + size > BATCH_BYTES) await send();
    requests.push(request);
    sentJobs.push(job);
    bytes += size;
  }
  await send();
  console.log("When they finish (usually within an hour), run: npm run write-ask-ai-answers -- --collect");
}

async function collect(questions: Map<string, Question>): Promise<void> {
  if (!existsSync(BATCHES) || !readdirSync(BATCHES).length) {
    console.log("No batches are waiting.");
    return;
  }
  const client = new Anthropic();
  for (const name of readdirSync(BATCHES).filter((file) => file.endsWith(".json"))) {
    const id = name.slice(0, -".json".length);
    const { jobs } = JSON.parse(readFileSync(path.join(BATCHES, name), "utf8")) as { jobs: Job[] };
    const batch = await client.messages.batches.retrieve(id);
    if (batch.processing_status !== "ended") {
      const counts = batch.request_counts;
      console.log(`Batch ${id} is still running: ${counts.succeeded} done, ${counts.processing} to go.`);
      continue;
    }
    const byCustomId = new Map(jobs.map((job) => [job.customId, job]));
    const results: Written[] = [];
    let failed = 0;
    for await (const result of await client.messages.batches.results(id)) {
      const job = byCustomId.get(result.custom_id);
      if (job && result.result.type === "succeeded") {
        results.push({ job, message: result.result.message });
      } else {
        failed++;
      }
    }
    console.log(`Batch ${id}: ${results.length} answer(s), ${failed} failed or expired (run the command again to send those).`);
    const skipped: string[] = [];
    writeAnswers(draftsOf(results, skipped), questions, skipped);
    rmSync(path.join(BATCHES, name));
  }
}

/** Answers written without the API, from --import files (the format is at
 *  the top of this file). Nothing is written unless every answer checks
 *  out. */
function importAnswers(options: Options, questions: Map<string, Question>): void {
  const drafts: Draft[] = [];
  const problems: string[] = [];
  const keys = new Set<string>();
  for (const file of options.files) {
    const source = readFileSync(path.resolve(file), "utf8");
    const marks = [...source.matchAll(/<!--\s*(question|answer|followups)\b\s*(.*?)\s*-->/g)];
    let question: { id: string; parts: Question } | null = null;
    let last: Draft | null = null;
    for (const [index, mark] of marks.entries()) {
      const [, kind, name] = mark;
      const start = mark.index! + mark[0].length;
      const body = source.slice(start, marks[index + 1]?.index ?? source.length).trim();
      const where = `${file}, ${kind} ${name}`.trim();
      if (kind === "question") {
        const id = questionId(name);
        const parts = questions.get(id);
        question = parts ? { id, parts } : null;
        last = null;
        if (!parts) problems.push(`${where}: no multiple-choice question, simulation, or flashcard ${id} in the build`);
        continue;
      }
      if (kind === "followups") {
        if (!last) {
          if (question) problems.push(`${where}: follow-ups with no answer before them`);
          continue;
        }
        last.followups = body
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean)
          .map((line) => line.replace(/^[-*]\s+/, ""));
        if (last.followups.length > 3) problems.push(`${where}: more than three follow-ups`);
        continue;
      }
      // An answer, named by its preset: "mcq-concept".
      last = null;
      if (!question) continue;
      const preset = presetsFor(question.id, question.parts).find((offered) => offered.id === name);
      if (!preset) {
        problems.push(`${where}: ${question.id} does not offer this suggested question`);
        continue;
      }
      if (!body) {
        problems.push(`${where}: no answer`);
        continue;
      }
      const key = savedKey(question.id, preset.id);
      if (keys.has(key)) problems.push(`${where}: answered twice`);
      keys.add(key);
      last = {
        job: {
          customId: customIdOf(question.id, preset.id),
          key,
          question: question.id,
          preset: preset.id,
          hash: question.parts.hash,
        },
        text: body,
        followups: [],
        model: options.model,
      };
      drafts.push(last);
    }
  }
  if (problems.length) {
    console.log(`Nothing written. Fix these first:\n  ${problems.join("\n  ")}`);
    process.exitCode = 1;
    return;
  }
  const missing = drafts.filter((draft) => !draft.followups.length).map((draft) => draft.job.key);
  if (missing.length) console.log(`These have no follow-up questions:\n  ${missing.join("\n  ")}`);
  writeAnswers(drafts, questions);
}

async function main(): Promise<void> {
  const options = parseOptions(process.argv.slice(2));
  const questions = readQuestions();
  if (options.mode === "collect") return collect(questions);
  if (options.mode === "import") return importAnswers(options, questions);
  const jobs = chooseJobs(options, questions);
  if (!jobs.length) {
    console.log("Every answer asked for is written and current.");
    return;
  }
  if (options.mode === "dry-run") return dryRun(jobs, questions, options);
  if (options.mode === "now") return runNow(jobs, questions, options);
  return sendBatches(jobs, questions, options);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
