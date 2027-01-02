import { chosenAskSide } from "../AskAI/side";
import { savedAskWidth } from "../AskAI/width";
import {
  countsTime,
  pagePath,
  SITE_DATA_API,
  SITE_DATA_LIMITS,
  type AskEvent,
  type Attempt,
  type Basis,
  type ChoiceRequest,
  type Device,
  type Place,
  type Purposes,
  type SettingsEvent,
  type SiteDataRequest,
  type SiteEvent,
  type View,
} from "@cpabear/core/site-data/protocol";

// Collects data about how people use the site (packages/core/src/site-data/protocol.ts lists it), once
// consent.ts says it may. Until then it collects nothing: time on a page
// before that is not counted, and neither are answers. Everything waits in
// memory and goes to the Worker (worker/siteData.ts) in batches, the last one
// as the reader leaves the tab. Nothing is stored on the reader's device, and
// what does not get through is dropped.

/** How often a batch goes out, and the number of events that sends one
 *  sooner. */
const SEND_MS = 20_000;
const SEND_AT = 10;
/** Time stops counting this long after the reader last did anything. */
const IDLE_MS = 120_000;

type Allowed = { basis: Basis; purposes: Purposes };

/** This visit's ID, in memory only: another tab, or the next visit, has
 *  another. */
let visit: string | null = null;
let allowed: Allowed | null = null;
let queue: SiteEvent[] = [];
let timer: number | undefined;
/** The requests so far, so that a choice reaches the Worker after them. */
let sending: Promise<unknown> = Promise.resolve();

const visitId = () => (visit ??= crypto.randomUUID());

function post(url: string, body: SiteDataRequest | ChoiceRequest): Promise<unknown> {
  return fetch(url, {
    method: "POST",
    credentials: "same-origin",
    keepalive: true,
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  }).catch(() => null);
}

function add(event: SiteEvent): void {
  if (!allowed) return;
  queue.push(event);
  if (queue.length >= SEND_AT) send();
}

function send(): void {
  if (!allowed) return;
  noteSettings();
  while (queue.length > 0) {
    const events = queue.splice(0, SITE_DATA_LIMITS.events);
    const request = post(SITE_DATA_API.data, { visit: visitId(), ...allowed, device: device(), events });
    sending = Promise.all([sending, request]);
  }
}

/** Starts collecting, changes what the data is for, or, with null or no
 *  purposes, stops and drops what has not been sent. */
export function setAllowed(next: Allowed | null): void {
  const on = next !== null && (next.purposes.improve || next.purposes.research);
  const wasOn = allowed !== null;
  allowed = on ? next : null;
  if (on === wasOn) return;
  if (on) {
    for (const type of USE_EVENTS) window.addEventListener(type, inUse, USE_OPTIONS);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", leave);
    timer = window.setInterval(send, SEND_MS);
    startClock();
  } else {
    for (const type of USE_EVENTS) window.removeEventListener(type, inUse, USE_OPTIONS);
    document.removeEventListener("visibilitychange", onVisibility);
    window.removeEventListener("pagehide", leave);
    window.clearInterval(timer);
    queue = [];
    since = null;
    counted = 0;
    settings = "";
  }
}

/** Sends what the reader chose, after any data already on its way. */
export function sendChoice(choice: Omit<ChoiceRequest, "visit">): void {
  const { id, revision, purposes } = choice;
  sending = sending.then(() =>
    post(SITE_DATA_API.choice, { visit: visitId(), id, revision, purposes }),
  );
}

// Time on a page: while the tab is in view and the reader is doing something.

const USE_EVENTS = ["pointerdown", "pointermove", "keydown", "scroll", "wheel", "touchmove"];
const USE_OPTIONS = { capture: true, passive: true };

let page: { path: string; sent: boolean } | null = null;
/** When the time being counted started, or null while it is not, the time
 *  counted before that, and when the reader last did something. */
let since: number | null = null;
let counted = 0;
let lastUse = 0;

function startClock(): void {
  if (!allowed || !page || document.hidden) return;
  since = lastUse = performance.now();
}

function stopClock(): void {
  if (since === null) return;
  counted += Math.max(0, Math.min(performance.now(), lastUse + IDLE_MS) - since);
  since = null;
}

function inUse(): void {
  if (since === null) return;
  const now = performance.now();
  if (now - lastUse > IDLE_MS) {
    stopClock();
    since = now;
  }
  lastUse = now;
}

/** Adds the time on the page so far. */
function endStretch(): void {
  stopClock();
  const seconds = Math.min(Math.round(counted / 1000), SITE_DATA_LIMITS.seconds);
  counted = 0;
  if (!page || seconds < 1) return;
  add({
    kind: "page",
    subject: page.path,
    data: { seconds, ...(page.sent ? { again: true } : {}) },
  });
  page.sent = true;
}

function leave(): void {
  endStretch();
  send();
}

function onVisibility(): void {
  if (document.hidden) leave();
  else startClock();
}

/** The reader is on another page of the site. */
export function enterPage(pathname: string): void {
  const path = pagePath(pathname);
  if (page?.path === path) return;
  if (allowed) endStretch();
  page = countsTime(path) ? { path, sent: false } : null;
  startClock();
}

// Answers: every one, to a multiple-choice question or a simulation, in a
// chapter, a practice set, or a session, in either view.

/** How many times the reader has answered each question on this visit. */
const tries = new Map<string, number>();

/** A try at a question, counted before the reader allows it too, so that a
 *  second try is not taken for a first. */
function attempt(questionId: string, view: View, spent?: number): Attempt {
  const count = (tries.get(questionId) ?? 0) + 1;
  tries.set(questionId, count);
  const { pathname } = window.location;
  const place: Place = pathname.startsWith("/textbooks")
    ? "textbook"
    : pathname.startsWith("/practice/session")
      ? "session"
      : "set";
  return {
    attempt: count,
    place,
    view,
    ...(spent === undefined ? {} : { seconds: wholeSeconds(spent) }),
  };
}

const wholeSeconds = (milliseconds: number): number =>
  Math.min(Math.round(milliseconds / 1000), SITE_DATA_LIMITS.seconds);

/** The reader picked a choice. `spent` is how long the question was on the
 *  screen, in milliseconds, where it was alone there. */
export function noteAnswer(questionId: string, choice: number, view: View, spent?: number): void {
  add({
    kind: "answer",
    subject: questionId,
    data: { choice, ...attempt(questionId, view, spent) },
  });
}

/** The reader checked their responses to a simulation. */
export function noteSimulation(
  simulationId: string,
  responses: Record<string, string>,
  view: View,
  spent?: number,
): void {
  add({
    kind: "simulation",
    subject: simulationId,
    data: { responses, ...attempt(simulationId, view, spent) },
  });
}

/** The reader turned a flashcard over to its answer. */
export function noteCard(card: string, spent: number): void {
  add({ kind: "card", subject: card, data: { seconds: wholeSeconds(spent) } });
}

/** The reader asked Ask AI something: how, and about which question, or else
 *  from which page. What they typed is not part of this. */
export function noteAsk(about: string | null, data: AskEvent["data"]): void {
  const subject = about ?? pagePath(window.location.pathname);
  if (about || countsTime(subject)) add({ kind: "ask", subject, data });
}

// Settings: once a visit, and again when one has changed.

let askOpened = false;
let settings = "";

export function noteAskOpened(): void {
  askOpened = true;
}

function noteSettings(): void {
  const root = document.documentElement;
  const scale = parseFloat(root.style.getPropertyValue("--cpab-text-scale")) || 1;
  const data: SettingsEvent["data"] = {
    askOpened,
    askSide: chosenAskSide(),
    askWidth: savedAskWidth(),
    textSize: Math.round(scale * 100),
    // The exam view is light for everyone (Exam/useLightMode.ts).
    colorMode:
      (root.getAttribute("data-reader-theme") ?? root.getAttribute("data-theme")) === "dark"
        ? "dark"
        : "light",
    windowWidth: Math.round(window.innerWidth / 100) * 100,
  };
  const now = JSON.stringify(data);
  if (now === settings) return;
  settings = now;
  queue.push({ kind: "settings", subject: null, data });
}

function device(): Device {
  if (!window.matchMedia("(pointer: coarse)").matches) return "desktop";
  return Math.min(window.screen.width, window.screen.height) < 600 ? "phone" : "tablet";
}
