// What the site collects about how people use it, with or without an account,
// as a pilot: the pages they study and for how long, every answer they give to
// a multiple-choice question or a simulation, the flashcards they turn over,
// how they use Ask AI, and a few settings. The privacy policy
// (apps/web/src/pages/privacy.md) lists it, so change the two together. The browser
// (apps/web/src/components/SiteData) and the Worker (apps/web/worker/siteData.ts) share this
// file, and so can the apps: keep it free of browser and Worker APIs. See
// "Site data" in AGENTS.md.

export const SITE_DATA_API = {
  /** GET: whether to ask first here. POST: a batch of data. */
  data: "/api/site-data",
  /** POST: the reader's choice. */
  choice: "/api/site-data/choice",
} as const;

/** What the data is for. A reader allows each one or not. */
export const PURPOSES = ["improve", "research"] as const;
export type Purpose = (typeof PURPOSES)[number];
export type Purposes = Record<Purpose, boolean>;

/** Raise this when the data or its purposes change enough that a choice made
 *  before no longer covers them: every reader is then asked again. */
export const CHOICE_REVISION = 2;
/** How long a choice lasts before the reader is asked again. */
export const CHOICE_DAYS = 182;
/** How long the Worker keeps the data. */
export const KEEP_DAYS = 730;

/** Why the data may be collected: the reader's own choice, or, where the law
 *  does not ask for consent first, the notice in the privacy policy. */
export type Basis = "choice" | "notice";

export type Device = "phone" | "tablet" | "desktop";

/** Time on a page, sent as the reader leaves it, or leaves the tab. */
export type PageEvent = {
  kind: "page";
  /** The page's path, with no query. */
  subject: string;
  data: {
    /** Seconds the page was in view and in use. */
    seconds: number;
    /** True for the time after the reader came back to the same page. */
    again?: true;
  };
};

/** Where a question was answered: in its chapter, in a practice set, or in a
 *  practice session. */
export const PLACES = ["textbook", "set", "session"] as const;
export type Place = (typeof PLACES)[number];

/** How it was shown: one question at a time in the exam view, or on a page. */
export const VIEWS = ["exam", "study"] as const;
export type View = (typeof VIEWS)[number];

/** What each answer comes with. */
export type Attempt = {
  /** Which try at the question this is on this visit, from 1. */
  attempt: number;
  place: Place;
  view: View;
  /** Seconds the question was on the screen before the answer. Only the exam
   *  view knows: it shows one question at a time. */
  seconds?: number;
};

/** An answer to a multiple-choice question: the first, and each one after Try
 *  again. */
export type AnswerEvent = {
  kind: "answer";
  /** The question's ID. */
  subject: string;
  /** The choice, counted from 0 in the book's order. The Worker adds whether
   *  it is right. */
  data: Attempt & { choice: number };
};

/** A simulation the reader responded to and then checked. */
export type SimulationEvent = {
  kind: "simulation";
  /** The simulation's ID. */
  subject: string;
  /** Each response by its ID (simulation/responses.ts): a number, or which
   *  option. The Worker adds which are right. */
  data: Attempt & { responses: Record<string, string> };
};

/** A flashcard turned over to its answer. */
export type CardEvent = {
  kind: "card";
  /** The card's key. */
  subject: string;
  /** Seconds its front was up first. */
  data: { seconds: number };
};

/** How a question to Ask AI was asked: a suggested question answered from the
 *  saved answers, one answered by the model, one of the follow-up questions
 *  offered under an answer, or one the reader typed. */
export const ASK_WAYS = ["saved", "suggested", "followup", "typed"] as const;
export type AskWay = (typeof ASK_WAYS)[number];

/** A question to Ask AI, without its words. */
export type AskEvent = {
  kind: "ask";
  /** The question, simulation, or flashcard it was about, by ID, or else the
   *  page's path. */
  subject: string;
  data: {
    how: AskWay;
    /** Which suggested question (ask-ai/presets.ts), for the first two. */
    preset?: string;
  };
};

/** How the reader has the site set up. The last one of a visit is how they
 *  left it. */
export type SettingsEvent = {
  kind: "settings";
  subject: null;
  data: {
    /** The Ask AI panel: whether they opened it on this visit, its side, and
     *  the width they set, in pixels, or null for the default. */
    askOpened: boolean;
    askSide: "left" | "right";
    askWidth: number | null;
    /** The text size, in percent. */
    textSize: number;
    colorMode: "light" | "dark";
    /** The window's width, to the nearest 100 pixels. */
    windowWidth: number;
  };
};

export type SiteEvent =
  | PageEvent
  | AnswerEvent
  | SimulationEvent
  | CardEvent
  | AskEvent
  | SettingsEvent;

export type SiteDataStatus = {
  /** Whether the law where the reader is asks for consent first. */
  ask: boolean;
};

export type SiteDataRequest = {
  /** A random ID for this visit: one load of the site in one tab. The browser
   *  keeps it in memory only, so two visits cannot be joined by it. */
  visit: string;
  basis: Basis;
  purposes: Purposes;
  device: Device;
  events: SiteEvent[];
};

export type ChoiceRequest = {
  visit: string;
  /** The consent library's ID for this choice, a UUID. */
  id: string;
  revision: number;
  purposes: Purposes;
};

export const SITE_DATA_LIMITS = {
  /** Events in one request. */
  events: 20,
  /** Characters in a request's body. Simulations' responses take the most. */
  body: 40_000,
  /** The most seconds one event may claim: four hours. */
  seconds: 14_400,
  /** Responses in one simulation, and characters in one of them: a number, or
   *  an option's. */
  responses: 200,
  response: 40,
} as const;

/** The pages outside the chapters and practice sets whose time counts. Time on
 *  other pages, such as the account and admin pages, is never collected. */
const STUDY_PAGES = new Set([
  "/",
  "/textbooks",
  "/practice",
  "/practice/session",
  "/flashcards",
  "/flashcards/study",
]);
const SECTION_PAGE = /^\/(?:practice|flashcards)\/(?:far|aud|reg|bar|isc|tcp)$/;
const CHAPTER_OR_SET = /^\/(?:textbooks|practice)\/(?:far|aud|reg|bar|isc|tcp)(?:\/[a-z0-9-]+)*$/;

/** A path without a slash at its end. */
export function pagePath(pathname: string): string {
  return pathname.replace(/\/+$/, "") || "/";
}

export function isStudyPage(path: string): boolean {
  return STUDY_PAGES.has(path) || SECTION_PAGE.test(path);
}

/** Whether a page's time counts, as far as its path tells. The Worker also
 *  checks that a chapter or practice set exists. */
export function countsTime(path: string): boolean {
  return isStudyPage(path) || CHAPTER_OR_SET.test(path);
}
