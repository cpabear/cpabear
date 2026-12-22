// When each card comes back: a small spaced-repetition scheduler after
// SM-2, the method behind most flashcard apps. After a card, the reader
// grades their recall: Again, Hard, Good, or Easy. Again brings the card back
// in a few cards and again in ten minutes; the others push it out by days,
// further each time it is remembered, by a per-card ease that Hard lowers and
// Easy raises. Progress is kept in this browser (localStorage) for now.

export type Grade = "again" | "hard" | "good" | "easy";

export const GRADES: { grade: Grade; label: string; key: string }[] = [
  { grade: "again", label: "Again", key: "1" },
  { grade: "hard", label: "Hard", key: "2" },
  { grade: "good", label: "Good", key: "3" },
  { grade: "easy", label: "Easy", key: "4" },
];

export type CardState = {
  /** The deck (chapter uid) the card was last studied in. */
  deck: string;
  /** When it is next due, in milliseconds since the epoch. */
  due: number;
  /** Days until it is due after its last review; 0 while relearning. */
  ivl: number;
  ease: number;
  /** Reviews it was remembered in, and times it was forgotten. */
  reps: number;
  lapses: number;
  last: number;
};

export type Store = { v: 1; cards: Record<string, CardState> };

const KEY = "cpabear-flashcards";
const MINUTE = 60_000;
const DAY = 86_400_000;
const RELEARN_MINUTES = 10;
const START_EASE = 2.5;
const MIN_EASE = 1.3;
const MAX_EASE = 3.2;
const MAX_DAYS = 730;

export function loadStore(): Store {
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? (JSON.parse(raw) as Store) : null;
    if (parsed?.v === 1 && parsed.cards) return parsed;
  } catch {
    // A store that cannot be read starts over.
  }
  return { v: 1, cards: {} };
}

export function saveStore(store: Store): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(store));
  } catch {
    // Storage full or blocked: progress lasts for this visit only.
  }
}

/** Days until the card is due after `grade`, or 0 to see it again soon. */
function nextInterval(prev: CardState | undefined, grade: Grade): number {
  if (grade === "again") return 0;
  const ivl = prev?.ivl ?? 0;
  const ease = prev?.ease ?? START_EASE;
  if (!prev) return { hard: 1, good: 3, easy: 7 }[grade];
  if (ivl === 0) return { hard: 1, good: 1, easy: 3 }[grade];
  const days =
    grade === "hard"
      ? Math.max(ivl + 1, ivl * 1.2)
      : grade === "good"
        ? Math.max(ivl + 1, ivl * ease)
        : Math.max(ivl + 2, ivl * ease * 1.3);
  return Math.min(MAX_DAYS, Math.round(days));
}

export function schedule(
  prev: CardState | undefined,
  grade: Grade,
  deck: string,
  now = Date.now(),
): CardState {
  const ease = prev?.ease ?? START_EASE;
  const change = { again: -0.2, hard: -0.15, good: 0, easy: 0.15 }[grade];
  const ivl = nextInterval(prev, grade);
  return {
    deck,
    ivl,
    ease: Math.min(MAX_EASE, Math.max(MIN_EASE, ease + change)),
    due: ivl === 0 ? now + RELEARN_MINUTES * MINUTE : now + ivl * DAY,
    reps: grade === "again" ? (prev?.reps ?? 0) : (prev?.reps ?? 0) + 1,
    lapses: (prev?.lapses ?? 0) + (grade === "again" && prev && prev.ivl > 0 ? 1 : 0),
    last: now,
  };
}

/** How long until the card would come back: "10m", "3d", "2w", "4mo". */
export function preview(prev: CardState | undefined, grade: Grade): string {
  const days = nextInterval(prev, grade);
  if (days === 0) return `${RELEARN_MINUTES}m`;
  if (days < 14) return `${days}d`;
  if (days < 60) return `${Math.round(days / 7)}w`;
  if (days < 365) return `${Math.round(days / 30)}mo`;
  return `${(days / 365).toFixed(1).replace(/\.0$/, "")}y`;
}

/** A card being relearned (graded Again) counts as due at once, so a
 *  session that ends before its ten minutes are up still offers it. */
export function isDue(state: CardState | undefined, now = Date.now()): boolean {
  return state !== undefined && (state.ivl === 0 || state.due <= now);
}

/** A deck's progress from the store alone: cards studied, and due now. */
export function deckProgress(
  store: Store,
  deck: string,
  now = Date.now(),
): { studied: number; due: number } {
  let studied = 0;
  let due = 0;
  for (const state of Object.values(store.cards)) {
    if (state.deck !== deck) continue;
    studied++;
    if (isDue(state, now)) due++;
  }
  return { studied, due };
}

/** "in 3 hours", "tomorrow", "in 5 days". */
export function whenDue(due: number, now = Date.now()): string {
  const ms = due - now;
  if (ms <= 0) return "now";
  const minutes = Math.round(ms / MINUTE);
  if (minutes < 60) return `in ${minutes} minute${minutes === 1 ? "" : "s"}`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `in ${hours} hour${hours === 1 ? "" : "s"}`;
  const days = Math.round(hours / 24);
  if (days === 1) return "tomorrow";
  return `in ${days} days`;
}
