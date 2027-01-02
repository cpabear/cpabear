// What the Ask AI panel (apps/web/src/components/AskAI) and the chat API (apps/web/worker/)
// send each other, and the shape of the book text the build writes for the
// API (apps/web/plugins/ask-ai-context.ts). Both sides import this file, so keep it
// free of browser and Worker APIs.

import type { TbsQuestion } from "../simulation/types";
import type { SavedTurn } from "./saved";

export const API = {
  status: "/api/ask-ai/status",
  chat: "/api/ask-ai/chat",
  feedback: "/api/ask-ai/feedback",
} as const;

/** Sign-in providers, in the order the site offers them. GitHub is last,
 *  since this is not a site for developers. */
export const PROVIDERS = ["google", "apple", "github"] as const;
export type Provider = (typeof PROVIDERS)[number];

export const LIMITS = {
  /** Characters in a message the reader types. */
  message: 2000,
  /** Characters in one highlighted passage. */
  quote: 1500,
  /** Highlighted passages attached to one message. */
  quotes: 3,
  /** Questions in one chat before the reader starts a new one. */
  turns: 20,
  /** Characters in a comment on a rating. */
  comment: 1000,
  /** Saved answers a reader who is not signed in may play a day, in one
   *  browser: a soft limit, kept in the browser (store.ts), since a saved
   *  answer costs nothing to serve. */
  guestAnswers: 20,
  /** Responses in one simulation, and characters in one of them. */
  responses: 200,
  response: 200,
} as const;

/* Requests */

/** What the reader has entered in a task-based simulation. */
export type SimulationWork = {
  /** Each response by its ID (simulation/responses.ts):
   *  what was typed, or the index of the option chosen. */
  responses: Record<string, string>;
  /** Whether the simulation shows the reader its answers. */
  checked: boolean;
};

/** What the reader has done with a question. */
export type ReaderWork = {
  /** For a multiple-choice question, the 0-based index of the choice the
   *  reader picked, or null if they have not answered. */
  picked?: number | null;
  /** For a task-based simulation, their responses so far. */
  work?: SimulationWork | null;
  /** Whether an open-ended question's answer is open, or a flashcard is
   *  turned over to its answer. */
  answerShown?: boolean;
};

export type QuestionRef = ReaderWork & {
  /** A question ID, such as MCQ-FAR-00123, or a flashcard's key. */
  id: string;
};

export type QuoteRef = {
  text: string;
  /** The ID of the heading the passage sits under. */
  section?: string | null;
};

/** Which part of a section or question is on the reader's screen. */
export type ViewPart = "all" | "start" | "middle" | "end";

export type ViewSection = {
  /** The heading's ID, or null for the chapter's opening, before its first
   *  heading. A section runs to the next heading of any level. */
  id: string | null;
  /** How much of the screen it fills, from 0 to 1. */
  share: number;
  part: ViewPart;
};

export type ViewQuestion = ReaderWork & {
  /** A question ID, such as MCQ-FAR-00123, or a flashcard's key. */
  id: string;
  /** The page's label for it, such as "Practice Question 3" or "Question 2". */
  label: string | null;
  share: number;
  part: ViewPart;
  /** Seconds since the reader last clicked, tapped, or typed in it, when
   *  that was in the last ten minutes. */
  touched?: number | null;
};

/**
 * What is on the reader's screen when they ask (apps/web/src/components/AskAI/page.ts), top to bottom,
 * and what they are most likely looking at. The API reads the book's text
 * for these from the build, so the browser sends only IDs and positions.
 */
export type ReaderView = {
  sections: ViewSection[];
  questions: ViewQuestion[];
  /** A question ID or a heading ID; a section with a null ID is the
   *  chapter's opening. */
  focus: { kind: "question" | "section"; id: string | null } | null;
  /** Whether the reader is in the exam view (apps/web/src/components/Exam), which
   *  shows one question at a time and none of the chapter. */
  exam?: boolean;
};

export const VIEW_LIMITS = { sections: 8, questions: 4 } as const;

export type ChatContext = {
  /** The page's path, such as /textbooks/far/assets/inventory. */
  path?: string | null;
  /** The ID of the heading the reader is reading under. */
  section?: string | null;
  /** The question the chat is about: the one the reader opened Ask AI
   *  from. */
  question?: QuestionRef | null;
  quotes?: QuoteRef[];
  view?: ReaderView | null;
};

export type ChatRequest = {
  /** Omitted to start a new chat. */
  conversationId?: string | null;
  /** A preset question (presets.ts). */
  promptId?: string | null;
  /** The reader's own question. */
  message?: string | null;
  /** Whether that question is one of the follow-ups offered under an answer,
   *  which the reader picked rather than typed. */
  followup?: boolean;
  context?: ChatContext;
  /** Saved answers (saved.ts) the panel played since the chat's last answer
   *  from the API, in order. The API adds them to the chat before this
   *  question, so the model sees them. */
  saved?: SavedTurn[];
};

export type FeedbackRating = 1 | -1 | 0;

export const FEEDBACK_REASONS = [
  "Incorrect",
  "Unclear",
  "Too long",
  "Didn't answer my question",
] as const;

/** A rating names either an answer from the API or a saved answer. */
export type FeedbackRequest = {
  messageId?: string;
  /** A saved answer's ID (saved.ts). */
  savedId?: string;
  /** 1 for thumbs up, -1 for thumbs down, 0 to take a rating back. */
  rating: FeedbackRating;
  reason?: string | null;
  comment?: string | null;
};

/* Responses */

export type Usage = {
  /** Questions a reader may ask each day (UTC), or null for no limit
   *  (admins). */
  limit: number | null;
  used: number;
  /** When the count starts over: the next midnight UTC, as an ISO time. */
  resetsAt: string;
};

export type Status = {
  /** False until the site's API key and sign-in are set up. */
  available: boolean;
  providers: Provider[];
  /** Whether readers can sign in with an email and password. */
  email: boolean;
  /** Questions a reader on the free plan may ask each day. */
  limit: number;
  user: {
    name: string;
    email: string;
    image: string | null;
    /** The membership plan, such as "free" (apps/web/worker/plans.ts). */
    plan: string;
    /** Admins have no daily limit. */
    admin: boolean;
    /** Whether an admin is browsing as this reader (the admin pages'
     *  Impersonate), which the navbar and a bar at the foot of the window
     *  show. */
    impersonating: boolean;
  } | null;
  usage: Usage | null;
};

/** The JSON body of an error response. */
export type ApiError = {
  code:
    | "signin"
    | "limit"
    | "unavailable"
    | "invalid"
    | "not-found"
    | "too-long"
    | "origin"
    | "server";
  message: string;
  usage?: Usage;
};

/** The chat API streams these as server-sent events, one JSON object per
 *  `data:` line. */
export type StreamEvent =
  | { type: "start"; conversationId: string; messageId: string; usage: Usage }
  | { type: "delta"; text: string }
  | {
      type: "done";
      /** The model's stop reason: "end_turn", "max_tokens", "refusal", and
       *  so on. A refused question does not count toward the daily limit. */
      stopReason: string | null;
      usage: Usage;
      /** Up to three questions the model suggests asking next. */
      followups?: string[];
    }
  | { type: "error"; message: string; usage: Usage };

/* The book's text, as written by apps/web/plugins/ask-ai-context.ts */

export type AskAiSection = {
  id: string;
  title: string;
  level: number;
  parent: string | null;
  hash: string;
  text: string;
};

export type AskAiPage = {
  uid: string;
  exam: string;
  part: string | null;
  title: string;
  url: string;
  hash: string;
  /** The text before the first section heading. */
  intro: string;
  sections: AskAiSection[];
};

export type AskAiChoice = { text: string; correct: boolean; note: string };

export type AskAiQuestion = {
  page: string;
  section: string | null;
  hash: string;
} & (
  | {
      kind: "multiple-choice";
      stem: string;
      choices: AskAiChoice[];
      explanation: string;
    }
  | { kind: "problem"; text: string; answer: string | null }
  | { kind: "exercise"; text: string }
  /** A task-based simulation, whole: the API writes it out for the model
   *  (simulation/text.ts). */
  | { kind: "simulation"; task: TbsQuestion }
  /** A flashcard (apps/web/plugins/flashcards.ts), in the book's Markdown. */
  | {
      kind: "flashcard";
      title: string;
      front: string;
      back: string;
      /** Whether it is worked with numbers (presets.ts). */
      calculation: boolean;
    }
);

export type AskAiMeta = { version: unknown };

/** The file under ask-ai-context/questions/, without .json, that holds a
 *  question: MCQ-FAR-00123 is in mcq-far-001. A task-based simulation is
 *  long, so each has a file of its own: tbs-far-00012. */
export function questionShard(id: string): string {
  return (id.startsWith("TBS-") ? id : id.slice(0, -2)).toLowerCase();
}
