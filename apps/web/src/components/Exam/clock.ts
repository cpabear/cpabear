import type { ExamTimer, Pace, TimerCounts } from "@site/src/components/Practice/settings";
import type { ExamItem } from "./types";

// The time a test takes. It is counted as time spent, on the whole test and on
// each question, and every timer the reader can choose is worked out from that:
// so they can change from one to another, or change how long a question should
// take, in the middle of a test.

/** Milliseconds spent on the test, and on each question of it. */
export interface Times {
  test: number;
  questions: Record<string, number>;
}

const TICK_MS = 500;
/** The most that one tick adds. A tab in the background ticks once a minute, and
 *  that time counts. A computer asleep does not tick at all, and its does not. */
const MOST_MS = 65_000;

export class TestClock {
  times: Times;
  private listeners = new Set<() => void>();

  constructor(times: Times = { test: 0, questions: {} }) {
    this.times = times;
  }

  /** Counts time on a question until the function it returns is called. */
  run(questionId: string): () => void {
    let last = Date.now();
    const count = () => {
      const now = Date.now();
      const passed = Math.min(Math.max(0, now - last), MOST_MS);
      last = now;
      const { test, questions } = this.times;
      this.times = {
        test: test + passed,
        questions: { ...questions, [questionId]: (questions[questionId] ?? 0) + passed },
      };
      this.changed();
    };
    const timer = setInterval(count, TICK_MS);
    return () => {
      clearInterval(timer);
      count();
    };
  }

  /** The question is to be answered again, from the start. The test's own time goes on. */
  restart(questionId: string): void {
    const { [questionId]: _, ...questions } = this.times.questions;
    this.times = { ...this.times, questions };
    this.changed();
  }

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  private changed(): void {
    this.listeners.forEach((listener) => listener());
  }
}

/** A section of the exam lasts four hours, and its clock has room for one digit
 *  of hours, so a longer test gets no more than that. */
const LONGEST = 4 * 60 * 60;

/** The seconds to allow for a whole test. */
export const durationOf = (items: readonly Pick<ExamItem, "kind">[], pace: Pace): number =>
  Math.min(
    LONGEST,
    items.reduce((total, item) => total + pace[item.kind], 0),
  );

/** What a timer shows. */
export interface Reading {
  of: Exclude<ExamTimer, "off">;
  counts: TimerCounts;
  /** Seconds left or spent, or once the time is up, the seconds over it. */
  seconds: number;
  over: boolean;
  /** The seconds allowed. */
  allowed: number;
}

/** The time left is rounded up and the time spent down, so a test starts at all
 *  of its time and at none. The whole test's clock stops at 0, as the exam's
 *  does. A question's goes on, and says by how much it is over. */
export function readingOf(
  of: Reading["of"],
  counts: TimerCounts,
  milliseconds: number,
  allowed: number,
): Reading {
  const spent = milliseconds / 1000;
  const over = spent >= allowed + 1;
  if (counts === "spent") return { of, counts, seconds: Math.floor(spent), over, allowed };
  const left = Math.max(0, Math.ceil(allowed - spent));
  return over && of === "question"
    ? { of, counts, seconds: Math.floor(spent - allowed), over, allowed }
    : { of, counts, seconds: left, over, allowed };
}

const two = (value: number): string => String(value).padStart(2, "0");

/** 95 as "1:35". */
export const minutesAndSeconds = (seconds: number): string =>
  `${Math.floor(seconds / 60)}:${two(seconds % 60)}`;

/** Hours and minutes, never seconds, as on the exam's clock: 5,400 as "1:30". */
export function hoursAndMinutes(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  return `${Math.floor(minutes / 60)}:${two(minutes % 60)}`;
}

const plural = (count: number, unit: string): string => `${count} ${unit}${count === 1 ? "" : "s"}`;

/** In words, for a screen reader, and for the whole test in the book's look. */
export function inWords(seconds: number, of: Reading["of"]): string {
  const minutes = Math.floor(seconds / 60);
  const parts =
    of === "question"
      ? [minutes ? plural(minutes, "minute") : "", plural(seconds % 60, "second")]
      : [minutes >= 60 ? plural(Math.floor(minutes / 60), "hour") : "", plural(minutes % 60, "minute")];
  return parts.filter(Boolean).join(" ");
}

/** What the timer is, as a screen reader says it. */
export function spokenReading({ of, counts, seconds, over, allowed }: Reading): string {
  const what = of === "test" ? "Test" : "Question";
  const time = inWords(seconds, of);
  if (counts === "spent") return `${what} time spent: ${time}, of ${inWords(allowed, of)}`;
  return over && of === "question"
    ? `Over the time for this question by ${time}`
    : `${what} time remaining: ${time}`;
}
