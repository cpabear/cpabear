import { useSyncExternalStore } from "react";
import {
  API,
  LIMITS,
  type ApiError,
  type ChatContext,
  type ChatRequest,
  type FeedbackRating,
  type ReaderWork,
  type SimulationWork,
  type Status,
  type StreamEvent,
  type Usage,
} from "@cpabear/core/ask-ai/protocol";
import { presetById, type Preset } from "@cpabear/core/ask-ai/presets";
import {
  savedAnswersFile,
  savedAnswersIn,
  type ChoiceMarks,
  type SavedAnswer,
  type SavedAnswers,
  type SavedCardAnswers,
  type SavedTurn,
} from "@cpabear/core/ask-ai/saved";
import {
  currentSection,
  isCalculation,
  questionNear,
  questionOnPage,
  questionReached,
  readView,
  touchQuestion,
} from "./page";
import { noteAsk } from "@site/src/components/SiteData/collect";
import { holdReadingPlace } from "./keepPlace";
import { getAskScreen, onAskScreen } from "./screen";

// Ask AI's state, shared by the navbar button, the buttons on practice
// questions, and the panel. It lives in this module rather than in React,
// so it survives page changes and the panel can load lazily. The chat is
// also kept in the tab's sessionStorage, so it survives a reload, or a phone
// reloading a tab it had put away; closing the tab ends it (the API keeps
// every message in D1 for ratings). The exam view and the flashcards show one
// question at a time, and there each question has a chat of its own, which
// lasts until the page is reloaded or closed: the panel shows the chat of the
// question on screen (showChat). A suggested question with a saved answer
// (packages/core/src/ask-ai/saved.ts) is answered here, from a file the build serves, without the
// API, so a reader who is not signed in can read it too, up to a soft daily
// limit (LIMITS.guestAnswers).

/** The feature's name on buttons and in the panel. Change it here. */
export const ASK_AI_NAME = "Ask AI";

/* State */

export type QuestionAttachment = {
  id: string;
  /** As the page labels it, such as "Practice Question 3" or "Question 2", or
   *  a flashcard's title. */
  label: string;
  kind: "multiple-choice" | "problem" | "simulation" | "flashcard";
  /** Whether a multiple-choice question (page.ts) or a flashcard is worked
   *  with numbers, which decides whether a step-by-step solution is offered.
   *  Set when the panel opens. */
  calculation?: boolean;
};

export type QuoteAttachment = {
  key: string;
  text: string;
  section: string | null;
  sectionTitle: string | null;
};

/** Where the reader was when they asked: what they were most likely
 *  looking at, shown above their message when it changed since the last. */
export type Where = {
  kind: "question" | "section";
  label: string;
  /** The chapter's title, shown with the label when the reader moved to
   *  another page since the last message. */
  chapter: string | null;
  path: string;
};

export type UserMessage = {
  role: "user";
  key: string;
  text: string;
  question: QuestionAttachment | null;
  quotes: QuoteAttachment[];
  /** The preset this message asked, if it was one. */
  presetId: string | null;
  /** The practice question the message was about: the one attached to the
   *  chat, else the one the reader was on. Its suggestions under the answer
   *  show only while that question is on screen. */
  about: string | null;
  where: Where | null;
  /** What to show above the message: `where`'s label, after the chapter's
   *  title when the reader changed pages, or null when nothing changed
   *  since the message before. */
  whereText: string | null;
};

export type AnswerState =
  | "thinking"
  | "streaming"
  | "done"
  | "stopped"
  | "refusal"
  | "error";

export type AssistantMessage = {
  role: "assistant";
  key: string;
  /** The API's ID for the answer, used to rate it. */
  id: string | null;
  text: string;
  state: AnswerState;
  error: string | null;
  rating: FeedbackRating;
  /** After a thumbs down, whether the reader is picking a reason. */
  feedback: "none" | "asking" | "sent";
  /** Three questions the model suggests asking next. */
  followups: string[];
  /** For a saved answer (saved.ts), played here rather than written by the
   *  API: its ID, which ratings go to, and the reader's pick when they
   *  asked. The next question to the API names it, so the chat keeps it. */
  saved: SavedTurn | null;
  /** For a saved answer that explains each choice, whether each choice is
   *  right or wrong (saved.ts, choiceMarks), which the answer draws as a
   *  check or an x beside the choice. */
  marks: ChoiceMarks | null;
};

export type Message = UserMessage | AssistantMessage;

export type Notice = {
  /** "signin": the reader is not signed in and asked for something only a
   *  live answer gives, or has read the day's saved answers. */
  kind: "limit" | "error" | "too-long" | "ended" | "signin";
  message: string;
};

/** The reader took Ask AI's context away (the x on the chip over the
 *  message box): the chat's question and what the reader was on. Until they
 *  move to something else on the page, the next message goes without it.
 *  `undo` is what Undo puts back. */
export type ContextOff = {
  /** What the reader was on when they took it away (focusKey), or null when
   *  it was only the chat's question. */
  key: string | null;
  undo: {
    question: QuestionAttachment | null;
    questionSent: boolean;
    target: QuestionAttachment | null;
  };
};

export type AskState = {
  open: boolean;
  status: Status | null;
  statusState: "idle" | "loading" | "ready" | "error";
  conversationId: string | null;
  messages: Message[];
  /** The question the chat is about, attached to each message. */
  question: QuestionAttachment | null;
  /** Whether the question has been sent in this chat yet. */
  questionSent: boolean;
  /** Highlighted passages for the next message only. */
  quotes: QuoteAttachment[];
  draft: string;
  busy: boolean;
  notice: Notice | null;
  /** Bumped to ask the panel to focus the message box. */
  focusRequest: number;
  /** Presets (as `question/preset`, from usedKey) and suggested follow-ups
   *  (by text) already asked in this chat, which the panel shows as done. */
  used: string[];
  /** The practice question the reader is on, which the panel offers
   *  suggested questions for. It stays while the question is near the
   *  screen and comes back when the reader returns to it (updateTarget).
   *  Kept in memory only. */
  target: QuestionAttachment | null;
  /** The flashcards and simulations known to have no saved answers, so that a
   *  reader who is not signed in is asked to sign in for them. Kept in
   *  memory only. */
  unsaved: string[];
  /** Saved answers played today in this browser while not signed in. */
  guestPlayed: number;
  /** The context the reader took away, while it holds. Kept in memory
   *  only. */
  contextOff: ContextOff | null;
  /** Whose chat this is: the question's ID in the exam view and the
   *  flashcards (or NO_QUESTION while it loads), or null for the page's. */
  chat: ChatId;
};

type ChatId = string | null;
const PAGE = null;
/** A screen whose question is still loading, whose chat goes once it is
 *  there. */
const NO_QUESTION = "";

/** The parts of the state that belong to one chat. */
type Chat = Pick<
  AskState,
  | "conversationId"
  | "messages"
  | "question"
  | "questionSent"
  | "quotes"
  | "draft"
  | "busy"
  | "notice"
  | "used"
  | "contextOff"
>;

const emptyChat: Chat = {
  conversationId: null,
  messages: [],
  question: null,
  questionSent: false,
  quotes: [],
  draft: "",
  busy: false,
  notice: null,
  used: [],
  contextOff: null,
};

const initial: AskState = {
  ...emptyChat,
  open: false,
  status: null,
  statusState: "idle",
  focusRequest: 0,
  target: null,
  unsaved: [],
  guestPlayed: 0,
  chat: PAGE,
};

let state: AskState = initial;
const listeners = new Set<() => void>();

function set(patch: Partial<AskState>): void {
  state = { ...state, ...patch };
  for (const listener of listeners) listener();
  scheduleSave();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getAskState(): AskState {
  return state;
}

export function useAskAI(): AskState {
  return useSyncExternalStore(subscribe, getAskState, () => initial);
}

/* One chat for the page, or for each question on a screen of its own */

/** The chats that are not in the panel: the page's while the exam view or the
 *  flashcards are up, and those of questions the reader has moved on from,
 *  whose answers may still be coming in. */
const away = new Map<ChatId, Chat>();

/** The parts of the state that are the chat in the panel. */
function currentChat(): Chat {
  const keys = Object.keys(emptyChat) as (keyof Chat)[];
  return Object.fromEntries(keys.map((key) => [key, state[key]])) as Chat;
}

const hasContent = (chat: Chat) =>
  Boolean(chat.conversationId || chat.messages.length > 0 || chat.draft);

function readChat(id: ChatId): Chat {
  return id === state.chat ? state : (away.get(id) ?? emptyChat);
}

/** Changes a chat, in the panel or not, so that an answer goes on into its own
 *  chat after the reader moves to another question. */
function patchChat(id: ChatId, patch: Partial<Chat>): void {
  if (id === state.chat) {
    set(patch);
    return;
  }
  const chat = away.get(id);
  // Gone, as when the reader signed out.
  if (!chat) return;
  away.set(id, { ...chat, ...patch });
  scheduleSave();
}

/** Puts a chat in the panel, and the one there away. */
function showChat(id: ChatId): void {
  if (id === state.chat) return;
  if (state.chat !== NO_QUESTION && hasContent(state)) {
    // Moving on brings back the context the reader took away.
    away.set(state.chat, { ...currentChat(), contextOff: null });
  }
  const chat = away.get(id);
  away.delete(id);
  // The new question's suggestions come with it, rather than a moment later.
  const question = state.open ? getAskScreen()?.question : null;
  if (question) fetchSaved(question);
  state = {
    ...state,
    ...emptyChat,
    ...chat,
    chat: id,
    target: question ? withFacts(question) : null,
  };
  for (const listener of listeners) listener();
  scheduleSave();
}

onAskScreen(() => {
  const screen = getAskScreen();
  showChat(screen ? (screen.question?.id ?? NO_QUESTION) : PAGE);
});

/** Updates an answer, in whichever chat it is. */
function updateMessage(key: string, patch: Partial<AssistantMessage>): void {
  const has = (chat: Chat) => chat.messages.some((message) => message.key === key);
  const id = has(state) ? state.chat : [...away].find(([, chat]) => has(chat))?.[0];
  if (id === undefined) return;
  patchChat(id, {
    messages: readChat(id).messages.map((message) =>
      message.key === key && message.role === "assistant"
        ? { ...message, ...patch }
        : message,
    ),
  });
}

// Keys are unique across reloads, since a restored chat keeps its own.
const keyPrefix = Math.random().toString(36).slice(2, 7);
let keyCounter = 0;
const nextKey = () => `m${keyPrefix}${++keyCounter}`;

/* What the reader has done with the questions on the page */

// Each multiple-choice question reports the choice the reader picked, and
// each task-based simulation the reader's responses, so a message about it
// says how far they are, even when they went on after opening Ask AI. In the
// exam view and the flashcards, the screen says so itself (screen.ts).
const works = new Map<string, ReaderWork>();

export function reportAnswer(id: string, picked: number | null): void {
  works.set(id, { picked });
}

export function reportWork(id: string, work: SimulationWork): void {
  works.set(id, { work });
}

/** What the reader has done with a question, by ID. */
export function workOn(id: string): ReaderWork {
  return (
    getAskScreen()?.workOn(id) ??
    works.get(id) ??
    (id.startsWith("TBS-") ? { work: null } : id.startsWith("MCQ-") ? { picked: null } : {})
  );
}

/* Keeping the page's chat in the tab */

const CHAT_KEY = "cpabear-ask-ai-chat";

type SavedChat = {
  version: 1;
  open: boolean;
  conversationId: string | null;
  messages: Message[];
  question: QuestionAttachment | null;
  questionSent: boolean;
  used: string[];
  draft: string;
};

let saveTimer = 0;

/** Whether the tab's chat from before a reload has been read (restoreChat).
 *  A flashcard can be on screen first, and nothing is written over that chat
 *  until then. */
let restored = false;

// Writes at most a few times a second, since an answer streams in as many
// small updates.
function scheduleSave(): void {
  if (typeof window === "undefined") return;
  window.clearTimeout(saveTimer);
  saveTimer = window.setTimeout(saveChat, 400);
}

function saveChat(): void {
  if (!restored) return;
  const page = readChat(PAGE);
  // On a screen with a chat for each question, only whether the panel is open.
  const open = state.chat !== PAGE && state.open;
  try {
    if (!hasContent(page) && !open) {
      sessionStorage.removeItem(CHAT_KEY);
      return;
    }
    const saved: SavedChat = {
      version: 1,
      open: state.open,
      conversationId: page.conversationId,
      messages: page.messages,
      question: page.question,
      questionSent: page.questionSent,
      used: page.used,
      draft: page.draft,
    };
    sessionStorage.setItem(CHAT_KEY, JSON.stringify(saved));
  } catch {
    // Storage is full or blocked: the chat still works, it just does not
    // survive a reload.
  }
}

/**
 * Brings back the page's chat after a reload. An answer that was still
 * coming in when the page went away is marked as stopped, since the
 * stream went with the page. Returns whether the panel was open, for
 * AskAIRoot to reopen it.
 */
export function restoreChat(): { open: boolean } | null {
  restored = true;
  let saved: SavedChat | null = null;
  try {
    saved = JSON.parse(sessionStorage.getItem(CHAT_KEY) ?? "null") as SavedChat | null;
  } catch {
    return null;
  }
  if (!saved || saved.version !== 1 || !Array.isArray(saved.messages)) return null;
  const messages = saved.messages.map((message): Message => {
    if (message.role === "user") {
      return {
        ...message,
        about: message.about ?? null,
        where: message.where ?? null,
        whereText: message.whereText ?? null,
      };
    }
    const unfinished = message.state === "thinking" || message.state === "streaming";
    return {
      ...message,
      saved: message.saved ?? null,
      marks: message.marks ?? null,
      feedback: message.feedback === "asking" ? "none" : message.feedback,
      ...(unfinished
        ? message.text
          ? { state: "stopped" as const }
          : {
              state: "error" as const,
              error: "The page reloaded before the answer came. Try asking again.",
            }
        : {}),
    };
  });
  away.set(PAGE, emptyChat);
  patchChat(PAGE, {
    conversationId: saved.conversationId ?? null,
    messages,
    question: saved.question ?? null,
    questionSent: Boolean(saved.questionSent),
    used: Array.isArray(saved.used) ? saved.used : [],
    draft: typeof saved.draft === "string" ? saved.draft : "",
  });
  if (state.chat === PAGE) away.delete(PAGE);
  return { open: Boolean(saved.open) };
}

/* Opening and closing */

const RESUME_KEY = "cpabear-ask-ai-resume";

/** How the panel opens or closes. Opening moves focus into it unless focus
 *  is false. The reader's place in the chapter holds still on desktop
 *  (holdReadingPlace) unless keepPlace is false, for an opening or closing
 *  that comes with a page load or a page change of its own. */
type OpenOptions = { focus?: boolean; keepPlace?: boolean };

export function openAskAI(options: OpenOptions = {}): void {
  if (!state.open && options.keepPlace !== false) holdReadingPlace();
  set({
    open: true,
    focusRequest: options.focus === false ? state.focusRequest : state.focusRequest + 1,
  });
  if (state.statusState === "idle" || state.statusState === "error") {
    void loadStatus();
  }
}

export function closeAskAI(options: Pick<OpenOptions, "keepPlace"> = {}): void {
  if (state.open && options.keepPlace !== false) holdReadingPlace();
  set({ open: false });
}

export function toggleAskAI(): void {
  if (state.open) closeAskAI();
  else openAskAI();
}

function withFacts(question: QuestionAttachment): QuestionAttachment {
  return {
    ...question,
    calculation:
      question.calculation ??
      (question.kind === "multiple-choice" && isCalculation(question.id)),
  };
}

/** Opens Ask AI about a practice question, from its Ask AI button. On a page,
 *  a chat about another question starts over, so each chat starts on one
 *  question. In the exam view, the question has its own already. */
export function askAboutQuestion(question: QuestionAttachment): void {
  // The reader is on this question now, which makes it the one the panel
  // suggests questions for.
  touchQuestion(question.id);
  if (state.contextOff) set({ contextOff: null });
  const attached = withFacts(question);
  fetchSaved(attached);
  if (state.question?.id !== question.id) {
    if (state.chat === PAGE && (state.messages.length > 0 || state.busy)) newChat();
    set({ question: attached, questionSent: state.messages.length > 0 });
  }
  set({ target: state.target?.id === question.id ? state.target : attached });
  openAskAI();
}

/**
 * Works out which practice question the panel suggests questions for, as
 * the reader scrolls: the question they are on (readView's focus), else
 * the one before it while the reader has reached it and not gone far past
 * it (questionReached), so scrolling a little past it does not take its
 * suggestions away. Scrolling well past it, or back up into the text
 * before it, clears it, and coming back brings it, and what was asked
 * about it, back.
 */
export function updateTarget(view: ReturnType<typeof currentView>): void {
  // While the reader has taken the context away, the place they took it
  // from offers nothing. Moving on to something else brings Ask AI's
  // context back.
  if (state.contextOff) {
    if (focusKey(view) === state.contextOff.key) {
      if (state.target) set({ target: null });
      return;
    }
    set({ contextOff: null });
  }
  const focus = view?.focus?.kind === "question" ? view.focus.id : null;
  let next: QuestionAttachment | null = null;
  if (focus) {
    if (state.target?.id === focus) {
      next = state.target;
    } else {
      const found = questionOnPage(focus);
      next = found && withFacts(found);
    }
  } else if (state.target && questionReached(state.target.id)) {
    next = state.target;
  }
  if (next !== state.target) {
    if (next) fetchSaved(next);
    set({ target: next });
  }
}

/** Marks a preset as asked about a question. */
export function usedKey(questionId: string | null | undefined, presetId: string): string {
  return `${questionId ?? ""}/${presetId}`;
}

/** Asks a preset about a question on the page: the chat's question, or
 *  another one the reader moved to, which then becomes the chat's
 *  question. The chat goes on. */
export function askPreset(presetId: string, question: QuestionAttachment): void {
  if (state.busy) return;
  if (state.contextOff) set({ contextOff: null });
  if (state.question?.id !== question.id) {
    set({ question, questionSent: state.chat !== PAGE && state.messages.length > 0 });
  }
  void ask({ presetId });
}

export function removeQuote(key: string): void {
  set({ quotes: state.quotes.filter((quote) => quote.key !== key) });
}

/** What the reader is on, as a key that stays the same while they stay on
 *  it, or null. */
function focusKey(view: ReturnType<typeof currentView>): string | null {
  const focus = view?.focus;
  if (!focus) return null;
  return `${window.location.pathname}#${focus.kind}:${focus.id ?? ""}`;
}

/**
 * Takes Ask AI's context away, from the x on the chip over the message box:
 * the chat's question, its suggested questions, and what the reader is on.
 * The next message goes without them, until the reader moves on to another
 * question or section, or asks about a question again. Undo
 * (restoreContext) puts it all back.
 */
export function removeContext(): void {
  set({
    contextOff: {
      key: focusKey(currentView()),
      undo: {
        question: state.question,
        questionSent: state.questionSent,
        target: state.target,
      },
    },
    question: null,
    questionSent: false,
    target: null,
  });
  window.dispatchEvent(new Event("ask-ai-view"));
}

/** Puts back the context the reader took away. */
export function restoreContext(): void {
  const off = state.contextOff;
  if (!off) return;
  set({
    contextOff: null,
    question: off.undo.question,
    questionSent: off.undo.questionSent,
    target: off.undo.target,
  });
  window.dispatchEvent(new Event("ask-ai-view"));
}

export function setDraft(draft: string): void {
  set({ draft });
}

/** Each chat's answer on its way. */
const controllers = new Map<ChatId, AbortController>();

/** Starts the chat in the panel over. */
export function newChat(): void {
  controllers.get(state.chat)?.abort();
  controllers.delete(state.chat);
  set({ ...emptyChat, focusRequest: state.focusRequest + 1 });
}

/** Clears every chat, for a reader who signs out or deletes their account. */
export function forgetChats(): void {
  for (const controller of controllers.values()) controller.abort();
  controllers.clear();
  away.clear();
  newChat();
  saveChat();
}

export function dismissNotice(): void {
  set({ notice: null });
}

/* Status and sign-in */

/** The status request on its way, which ask() waits for, to know whether
 *  the reader is signed in. */
let statusLoad: Promise<void> | null = null;

export function loadStatus(): Promise<void> {
  set({ statusState: "loading" });
  statusLoad = (async () => {
    try {
      const response = await fetch(API.status, {
        credentials: "same-origin",
        headers: { accept: "application/json" },
      });
      if (!response.ok) throw new Error(String(response.status));
      const status = (await response.json()) as Status;
      set({ status, statusState: "ready", guestPlayed: guestPlayedToday() });
    } catch {
      // The API is not running (a local `npm run start` without the Worker) or
      // not reachable: the panel says Ask AI is unavailable.
      set({ status: null, statusState: "error" });
    }
  })();
  return statusLoad;
}

/** The status, loading it first if no request has gone out yet, and
 *  waiting for one on its way. Null when the API is not reachable. */
export async function currentStatus(): Promise<Status | null> {
  if (state.statusState === "idle") await loadStatus();
  else if (state.statusState === "loading" && statusLoad) await statusLoad;
  return state.status;
}

/* Reading saved answers without signing in */

// A reader who is not signed in may play LIMITS.guestAnswers saved answers
// a day. The count is kept in this browser, by local date: a soft limit,
// which asks the reader to sign in rather than keeping anyone out, since
// a saved answer costs nothing to serve.
const GUEST_KEY = "cpabear-ask-ai-guest";

function localDay(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

function guestPlayedToday(): number {
  try {
    const saved = JSON.parse(localStorage.getItem(GUEST_KEY) ?? "null") as {
      day?: string;
      played?: number;
    } | null;
    return saved?.day === localDay() && typeof saved.played === "number" ? saved.played : 0;
  } catch {
    return 0;
  }
}

function countGuestAnswer(): void {
  const played = guestPlayedToday() + 1;
  try {
    localStorage.setItem(GUEST_KEY, JSON.stringify({ day: localDay(), played }));
  } catch {
    // Storage blocked: the count lasts as long as the page.
  }
  set({ guestPlayed: Math.max(played, state.guestPlayed + 1) });
}

/** Whether the reader is known to be signed out (not still loading). */
function signedOut(): boolean {
  return Boolean(state.status?.available && !state.status.user);
}

/** Saved answers a reader who is not signed in has left today. */
export function guestAnswersLeft(s: AskState = state): number {
  return Math.max(0, LIMITS.guestAnswers - s.guestPlayed);
}

/** For a reader who is not signed in: keeps a question the model suggested
 *  in the message box and goes to sign in, so it is there to send when they
 *  come back. */
export function askAfterSignIn(text: string): void {
  set({ draft: text });
  goToSignIn("sign-in");
}

function setUsage(usage: Usage | null | undefined): void {
  if (!usage || !state.status) return;
  set({ status: { ...state.status, usage } });
}

/** What goToSignIn keeps for the trip to the sign-in page and back. */
type Resume = {
  /** The chat it is for. */
  chat: ChatId;
  question: QuestionAttachment | null;
  quotes: AskState["quotes"];
  draft: string;
  /** The question the panel suggested questions for. */
  target: QuestionAttachment | null;
  /** Null in the exam view and the flashcards, which keep their own. */
  place: Place | null;
};

/** Where the reader was on the page: the question the panel suggested
 *  questions for and how far down the window it sat, or else how far down
 *  the page they had scrolled. */
type Place = { id: string; top: number } | { y: number };

function placeOnPage(): Place | null {
  if (getAskScreen()) return null;
  const root = state.target ? document.getElementById(state.target.id) : null;
  return root
    ? { id: state.target!.id, top: root.getBoundingClientRect().top }
    : { y: window.scrollY };
}

/** Scrolls back to where the reader was before signing in. The page comes
 *  back at the top, and a question's suggestions show only while it is near
 *  the screen. Fonts and images that load after the page can move it, so
 *  it goes again once they have, unless the reader has started scrolling. */
function returnToPlace(place: Place): void {
  const go = () => {
    if ("id" in place) {
      const root = document.getElementById(place.id);
      if (!root) return;
      const by = root.getBoundingClientRect().top - place.top;
      window.scrollTo({ top: window.scrollY + by, behavior: "instant" });
    } else {
      window.scrollTo({ top: place.y, behavior: "instant" });
    }
  };
  go();
  const own = ["wheel", "touchstart", "keydown", "pointerdown"];
  let moved = false;
  const stop = () => {
    moved = true;
  };
  for (const name of own) window.addEventListener(name, stop, { once: true, passive: true });
  const again = () => {
    if (!moved) go();
  };
  void document.fonts?.ready.then(again);
  if (document.readyState !== "complete") window.addEventListener("load", again, { once: true });
  window.setTimeout(() => {
    again();
    for (const name of own) window.removeEventListener(name, stop);
  }, 1500);
}

/** What to do just before the reader leaves the page to sign in: the exam
 *  view, practice sessions, and the flashcards keep the reader's work, to
 *  bring back (src/components/Practice/keptWork.ts). */
const leaving = new Set<() => void>();

export function onLeaveToSignIn(keep: () => void): () => void {
  leaving.add(keep);
  return () => {
    leaving.delete(keep);
  };
}

/** Sends the reader to the sign-in or sign-up page, then back to this page
 *  with the panel open, what they had attached, and the page where it was. */
export function goToSignIn(page: "sign-in" | "sign-up"): void {
  for (const keep of [...leaving]) keep();
  const resume: Resume = {
    chat: state.chat,
    question: state.question,
    quotes: state.quotes,
    draft: state.draft,
    target: state.target,
    place: placeOnPage(),
  };
  try {
    sessionStorage.setItem(RESUME_KEY, JSON.stringify(resume));
  } catch {
    // Without storage the panel still opens, just without the attachments.
  }
  const url = new URL(window.location.href);
  url.searchParams.set("ask-ai", "1");
  const next = `${url.pathname}${url.search}`;
  window.location.assign(`/${page}?next=${encodeURIComponent(next)}`);
}

export async function signOut(): Promise<void> {
  await fetch("/api/auth/sign-out", {
    method: "POST",
    credentials: "same-origin",
    headers: { "content-type": "application/json" },
    body: "{}",
  }).catch(() => null);
  forgetChats();
  await loadStatus();
}

/** After sign-in returns to the page (with ?ask-ai=1), reopens the panel
 *  with what the reader had attached, scrolled back to where they were
 *  with the suggested questions they had, and takes the flag out of the
 *  URL. */
export function resumeAfterSignIn(): void {
  const url = new URL(window.location.href);
  if (url.searchParams.get("ask-ai") !== "1") return;
  url.searchParams.delete("ask-ai");
  window.history.replaceState(
    window.history.state,
    "",
    `${url.pathname}${url.search}${url.hash}`,
  );
  try {
    const saved = sessionStorage.getItem(RESUME_KEY);
    sessionStorage.removeItem(RESUME_KEY);
    if (saved) {
      const resume = JSON.parse(saved) as Partial<Resume>;
      const id = resume.chat ?? PAGE;
      // A question's chat, which starts over, may be here before the question
      // is on screen.
      if (id !== state.chat && !away.has(id)) away.set(id, emptyChat);
      patchChat(id, {
        question: resume.question ?? null,
        questionSent: false,
        quotes: Array.isArray(resume.quotes) ? resume.quotes : [],
        draft: typeof resume.draft === "string" ? resume.draft : "",
      });
      if (resume.place) returnToPlace(resume.place);
      // The question the panel suggested questions for, as the one the
      // reader is on, as its Ask AI button would make it.
      const target = resume.target?.id && questionOnPage(resume.target.id) ? resume.target : null;
      if (target) {
        touchQuestion(target.id);
        fetchSaved(target);
        set({ target: withFacts(target) });
      }
    }
  } catch {
    // Open the panel without the attachments.
  }
  // returnToPlace puts the reader back where they were.
  openAskAI({ keepPlace: false });
}

/* Saved answers */

type SavedFile = SavedAnswers | SavedCardAnswers;
const savedFiles = new Map<string, Promise<SavedFile | null>>();

/** A file of saved answers, fetched once a page view. Null when there is none
 *  or it cannot be fetched. */
function loadSavedFile(name: string): Promise<SavedFile | null> {
  let file = savedFiles.get(name);
  if (!file) {
    file = fetch(`/ask-ai-context/${name}`, { headers: { accept: "application/json" } })
      .then((response) => (response.ok ? (response.json() as Promise<SavedFile>) : null))
      .catch(() => {
        // Offline for a moment: try again next time.
        savedFiles.delete(name);
        return null;
      });
    savedFiles.set(name, file);
  }
  return file;
}

/** A question's saved answers, or null. A question without any has no file,
 *  and a flashcard without any is left out of its chapter's. */
async function loadSavedAnswers(questionId: string): Promise<SavedAnswers | null> {
  return savedAnswersIn(await loadSavedFile(savedAnswersFile(questionId)), questionId);
}

/** Whether a question can have saved answers. */
const canBeSaved = ({ kind }: QuestionAttachment) =>
  kind === "multiple-choice" || kind === "simulation" || kind === "flashcard";

/** Fetches a question's saved answers while the reader looks at its
 *  suggestions, so one they pick can start at once, and so the panel knows
 *  of a flashcard or a simulation that has none. */
function fetchSaved(question: QuestionAttachment): void {
  if (!canBeSaved(question)) return;
  const { id, kind } = question;
  void loadSavedFile(savedAnswersFile(id)).then((file) => {
    if (kind === "multiple-choice" || !file) return;
    if (savedAnswersIn(file, id)?.answers.length) return;
    if (!state.unsaved.includes(id)) set({ unsaved: [...state.unsaved, id] });
  });
}

/** How long to wait for a saved answer's file before asking the API. */
const SAVED_WAIT_MS = 2500;

/** The saved answer to a preset about a question, if one was written. */
async function findSaved(
  question: QuestionAttachment,
  preset: Pick<Preset, "id">,
): Promise<SavedAnswer | null> {
  if (!canBeSaved(question)) return null;
  const file = await Promise.race([
    loadSavedAnswers(question.id),
    new Promise<null>((resolve) => window.setTimeout(() => resolve(null), SAVED_WAIT_MS)),
  ]);
  return (
    file?.answers.find((answer) => answer.preset === preset.id) ?? null
  );
}

/** Waits, or stops waiting when the answer is stopped. */
function pause(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve) => {
    const timer = window.setTimeout(done, ms);
    signal.addEventListener("abort", done, { once: true });
    function done() {
      window.clearTimeout(timer);
      signal.removeEventListener("abort", done);
      resolve();
    }
  });
}

// A saved answer comes in the way a live one does. It first shows
// "Thinking", as a live answer does while the model reads the question, for
// 0.8 to 1.6 seconds from the reader's click, picked at random so no two
// feel timed alike. Then it streams a few words at a time, in uneven bursts,
// at about 1,000 characters a second, taking at least 1.5 seconds and at
// most 4. Readers who prefer reduced motion get the pause, then the whole
// answer.
const SAVED_THINK_MS = { min: 800, max: 1600 };
const SAVED_CHARS_PER_SECOND = 1000;
const SAVED_MIN_MS = 1500;
const SAVED_MAX_MS = 4000;
const SAVED_TICK_MS = { min: 30, max: 80 };

function between(range: { min: number; max: number }): number {
  return range.min + Math.random() * (range.max - range.min);
}

async function playSaved(
  key: string,
  answer: SavedAnswer,
  clicked: number,
  signal: AbortSignal,
): Promise<void> {
  // The message is still "Thinking" from when it was asked.
  await pause(clicked + between(SAVED_THINK_MS) - performance.now(), signal);
  if (signal.aborted) return;
  const text = answer.text;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!still) {
    const duration = Math.min(
      SAVED_MAX_MS,
      Math.max(SAVED_MIN_MS, (text.length / SAVED_CHARS_PER_SECOND) * 1000),
    );
    const start = performance.now();
    let shown = 0;
    while (!signal.aborted) {
      const due = Math.floor((text.length * (performance.now() - start)) / duration);
      if (due >= text.length) break;
      // Whole words, as a stream brings them.
      let end = Math.max(due, shown);
      while (end < text.length && !/\s/.test(text[end])) end++;
      if (end > shown) {
        shown = end;
        updateMessage(key, { text: text.slice(0, shown), state: "streaming" });
      }
      await pause(between(SAVED_TICK_MS), signal);
    }
  }
  if (signal.aborted) return;
  updateMessage(key, { text, state: "done", followups: answer.followups });
}

/** The saved answers played since the chat's last answer from the API,
 *  which the next request names so the API adds them to the chat. A saved
 *  answer the reader stopped partway is left out, as the API leaves out a
 *  question that got no answer. */
function savedSinceLastAnswer(): SavedTurn[] {
  const turns: SavedTurn[] = [];
  for (const message of state.messages) {
    if (message.role !== "assistant") continue;
    if (message.id) turns.length = 0;
    else if (message.saved && message.state === "done") turns.push(message.saved);
  }
  return turns.slice(-LIMITS.turns);
}

/* Asking */

/** What the reader can see now (page.ts), with their answers. */
export function currentView() {
  return readView(workOn);
}

function contextForRequest(view: ReturnType<typeof currentView>): ChatContext {
  const question = state.question
    ? { id: state.question.id, ...workOn(state.question.id) }
    : null;
  return {
    path: window.location.pathname,
    section: currentSection(),
    question,
    quotes: state.quotes.map((quote) => ({
      text: quote.text,
      section: quote.section,
    })),
    // Taken away by the reader: the page goes without its view.
    view: view && !state.contextOff
      ? {
          sections: view.sections,
          questions: view.questions,
          focus: view.focus,
          ...(view.exam ? { exam: true } : {}),
        }
      : null,
  };
}

function describeWhere(
  where: Where | null,
  before: Where | null,
  question: QuestionAttachment | null,
): string | null {
  if (!where) return null;
  const samePage = before !== null && where.path === before.path;
  if (samePage && where.label === before.label) return null;
  // A chat about a question already shows the question's label.
  if (where.label === question?.label) return null;
  if (before && !samePage && where.chapter && where.chapter !== where.label) {
    return `${where.chapter}: ${where.label}`;
  }
  return where.label;
}

/** Where the reader is, for the label above their message. */
function whereNow(view: ReturnType<typeof currentView>): Where | null {
  if (!view?.focus || !view.focusLabel) return null;
  return {
    kind: view.focus.kind,
    label: view.focusLabel,
    chapter: view.chapter,
    path: window.location.pathname,
  };
}

async function readError(response: Response): Promise<ApiError> {
  const body = (await response.json().catch(() => null)) as ApiError | null;
  return body?.code
    ? body
    : { code: "server", message: "Something went wrong. Try again." };
}

/**
 * Sends a question: a preset by ID, the reader's own text, or a follow-up
 * the model suggested (`suggested`), which leaves the message box alone.
 */
export async function ask(input: {
  presetId?: string;
  text?: string;
  suggested?: boolean;
}): Promise<void> {
  if (state.busy) return;
  const chat = state.chat;
  // Whether the reader is signed in decides what may be asked: wait for a
  // status already on its way, as when a question's own button opens the
  // panel and asks at once.
  if (state.statusState === "loading" && statusLoad) await statusLoad;
  if (state.chat !== chat || state.busy) return;
  if (state.status && !state.status.available) return;
  const preset = input.presetId ? presetById(input.presetId) : undefined;
  const text = preset ? preset.label : (input.text ?? "").trim();
  if (!text) return;
  const keepDraft = Boolean(preset || input.suggested);

  // Not signed in, only a saved answer can be read, and only so many a day.
  const guest = signedOut();
  if (guest && !preset) {
    set({
      draft: text,
      notice: { kind: "signin", message: "Sign in to ask your own questions." },
    });
    return;
  }
  if (guest) {
    const played = guestPlayedToday();
    if (played !== state.guestPlayed) set({ guestPlayed: played });
    if (played >= LIMITS.guestAnswers) {
      set({
        notice: {
          kind: "signin",
          message: `You have read ${LIMITS.guestAnswers} answers today without an account. Sign in, for free, to keep going.`,
        },
      });
      return;
    }
  }

  const view = currentView();
  const request: ChatRequest = {
    conversationId: state.conversationId,
    promptId: preset?.id ?? null,
    message: preset ? null : text.slice(0, LIMITS.message),
    ...(input.suggested && !preset ? { followup: true } : {}),
    context: contextForRequest(view),
    saved: savedSinceLastAnswer(),
  };

  const where = state.contextOff ? null : whereNow(view);
  const question = state.questionSent ? null : state.question;
  // The chat's question while the reader is still near it, else the
  // question they are on, else none: a section.
  const about =
    state.question && questionNear(state.question.id)
      ? state.question.id
      : view?.focus?.kind === "question" && !state.contextOff
        ? view.focus.id
        : null;
  const previous = [...state.messages]
    .reverse()
    .find((message): message is UserMessage => message.role === "user");
  const userMessage: UserMessage = {
    role: "user",
    key: nextKey(),
    text,
    question,
    quotes: state.quotes,
    presetId: preset?.id ?? null,
    about,
    where,
    whereText: describeWhere(where, previous?.where ?? null, question),
  };
  const answerKey = nextKey();
  const answer: AssistantMessage = {
    role: "assistant",
    key: answerKey,
    id: null,
    text: "",
    state: "thinking",
    error: null,
    rating: 0,
    feedback: "none",
    followups: [],
    saved: null,
    marks: null,
  };
  const before = {
    draft: state.draft,
    quotes: state.quotes,
    questionSent: state.questionSent,
    used: state.used,
  };
  const asked = preset
    ? usedKey(state.question?.id, preset.id)
    : input.suggested
      ? text
      : null;
  set({
    messages: [...state.messages, userMessage, answer],
    used: asked && !state.used.includes(asked) ? [...state.used, asked] : state.used,
    draft: keepDraft ? state.draft : "",
    quotes: [],
    questionSent: true,
    busy: true,
    notice: null,
  });

  // Takes the question back out of the chat when the API refused it, so
  // the reader can fix the problem and ask again.
  const withdraw = (notice: Notice | null) => {
    const now = readChat(chat);
    patchChat(chat, {
      messages: now.messages.filter(
        (message) => message.key !== userMessage.key && message.key !== answerKey,
      ),
      draft: keepDraft ? now.draft : before.draft,
      quotes: before.quotes,
      questionSent: before.questionSent,
      used: before.used,
      busy: false,
      notice,
    });
  };

  const abort = new AbortController();
  controllers.set(chat, abort);
  const finish = () => {
    if (controllers.get(chat) === abort) controllers.delete(chat);
  };

  // A preset with a saved answer is answered here, after a short pause
  // (playSaved), with no call to the API and nothing taken from the daily
  // limit.
  const chatQuestion = state.question;
  if (preset && chatQuestion) {
    const clicked = performance.now();
    const saved = await findSaved(chatQuestion, preset);
    if (abort.signal.aborted) return;
    if (saved) {
      const picked = workOn(chatQuestion.id).picked ?? null;
      updateMessage(answerKey, {
        saved: { id: saved.id, picked },
        marks: saved.marks ?? null,
      });
      if (guest) countGuestAnswer();
      noteAsk(chatQuestion.id, { how: "saved", preset: preset.id });
      await playSaved(answerKey, saved, clicked, abort.signal);
      finish();
      if (!abort.signal.aborted) patchChat(chat, { busy: false });
      return;
    }
  }
  // Without a saved answer, only the API can answer, which needs sign-in.
  if (guest) {
    finish();
    withdraw({
      kind: "signin",
      message: "This answer is not written yet. Sign in to have Ask AI write it.",
    });
    return;
  }

  let response: Response;
  try {
    response = await fetch(API.chat, {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(request),
      signal: abort.signal,
    });
  } catch {
    if (abort.signal.aborted) return;
    finish();
    withdraw({
      kind: "error",
      message: "Ask AI could not be reached. Check your connection and try again.",
    });
    return;
  }

  if (!response.ok || !response.body) {
    const error = await readError(response);
    if (abort.signal.aborted) return;
    finish();
    if (error.code === "signin") {
      withdraw(null);
      if (state.status) set({ status: { ...state.status, user: null, usage: null } });
      return;
    }
    setUsage(error.usage);
    withdraw({
      kind:
        error.code === "limit"
          ? "limit"
          : error.code === "too-long"
            ? "too-long"
            : error.code === "not-found"
              ? "ended"
              : "error",
      message: error.message,
    });
    return;
  }

  // The answer streams in as server-sent events.
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let finished = false;
  const handle = (event: StreamEvent) => {
    switch (event.type) {
      case "start":
        patchChat(chat, { conversationId: event.conversationId });
        updateMessage(answerKey, { id: event.messageId });
        setUsage(event.usage);
        noteAsk(
          preset ? (chatQuestion?.id ?? null) : about,
          preset
            ? { how: "suggested", preset: preset.id }
            : { how: input.suggested ? "followup" : "typed" },
        );
        break;
      case "delta": {
        const current = readChat(chat).messages.find((m) => m.key === answerKey);
        updateMessage(answerKey, {
          text: (current?.role === "assistant" ? current.text : "") + event.text,
          state: "streaming",
        });
        break;
      }
      case "done":
        finished = true;
        updateMessage(answerKey, {
          state: event.stopReason === "refusal" ? "refusal" : "done",
          followups: event.followups ?? [],
        });
        setUsage(event.usage);
        break;
      case "error":
        finished = true;
        updateMessage(answerKey, { state: "error", error: event.message });
        setUsage(event.usage);
        break;
    }
  };

  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      let index: number;
      while ((index = buffer.indexOf("\n\n")) !== -1) {
        const chunk = buffer.slice(0, index);
        buffer = buffer.slice(index + 2);
        const data = chunk
          .split("\n")
          .filter((line) => line.startsWith("data: "))
          .map((line) => line.slice(6))
          .join("\n");
        if (data) handle(JSON.parse(data) as StreamEvent);
      }
    }
  } catch {
    // Stopped by the reader (stop()), or the connection dropped.
  }
  finish();
  if (abort.signal.aborted) return;
  if (!finished) {
    const current = readChat(chat).messages.find((m) => m.key === answerKey);
    const hasText = current?.role === "assistant" && current.text.length > 0;
    updateMessage(answerKey, {
      state: "error",
      error: hasText
        ? "The answer stopped partway. Try asking again."
        : "Ask AI could not answer. Try again.",
    });
  }
  patchChat(chat, { busy: false });
}

/** Stops the answer being written. What was written so far stays. */
export function stop(): void {
  const controller = controllers.get(state.chat);
  if (!controller) return;
  controller.abort();
  controllers.delete(state.chat);
  set({
    busy: false,
    messages: state.messages.map((message) =>
      message.role === "assistant" &&
      (message.state === "thinking" || message.state === "streaming")
        ? { ...message, state: "stopped" }
        : message,
    ),
  });
}

/* Ratings */

export async function rate(
  key: string,
  rating: FeedbackRating,
  details: { reason?: string; comment?: string } = {},
): Promise<void> {
  const message = state.messages.find((m) => m.key === key);
  if (message?.role !== "assistant" || !(message.id || message.saved)) return;
  const previous = { rating: message.rating, feedback: message.feedback };
  const feedback =
    rating === -1
      ? details.reason || details.comment
        ? "sent"
        : "asking"
      : "none";
  updateMessage(key, { rating, feedback });
  try {
    const response = await fetch(API.feedback, {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        ...(message.saved ? { savedId: message.saved.id } : { messageId: message.id }),
        rating,
        ...details,
      }),
    });
    if (!response.ok) throw new Error(String(response.status));
  } catch {
    updateMessage(key, previous);
  }
}

export function closeFeedback(key: string): void {
  updateMessage(key, { feedback: "none" });
}
