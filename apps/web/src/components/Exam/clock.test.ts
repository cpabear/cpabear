import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  durationOf,
  hoursAndMinutes,
  minutesAndSeconds,
  readingOf,
  spokenReading,
  TestClock,
} from "./clock";

const pace = { mcq: 90, tbs: 1080 };

describe("the test's clock", () => {
  beforeEach(() => void vi.useFakeTimers());
  afterEach(() => void vi.useRealTimers());

  it("counts time on the test and on the question it runs for", () => {
    const clock = new TestClock();
    const stop = clock.run("a");
    vi.advanceTimersByTime(3200);
    stop();
    vi.advanceTimersByTime(60_000);
    clock.run("b")();
    const again = clock.run("a");
    vi.advanceTimersByTime(1000);
    again();
    expect(clock.times).toEqual({ test: 4200, questions: { a: 4200, b: 0 } });
  });

  it("starts a question over without taking its time off the test", () => {
    const clock = new TestClock({ test: 9000, questions: { a: 5000, b: 4000 } });
    clock.restart("a");
    expect(clock.times).toEqual({ test: 9000, questions: { b: 4000 } });
  });

  it("does not count the hours a computer was asleep", () => {
    const clock = new TestClock();
    const stop = clock.run("a");
    vi.setSystemTime(Date.now() + 3 * 3_600_000);
    stop();
    expect(clock.times.test).toBe(65_000);
  });
});

describe("what the timer shows", () => {
  it("allows for each question, up to four hours", () => {
    expect(durationOf([{ kind: "mcq" }, { kind: "tbs" }], pace)).toBe(1170);
    expect(durationOf(Array(500).fill({ kind: "mcq" }), pace)).toBe(14_400);
  });

  it("stops the test at 0, and goes on past a question's time", () => {
    expect(readingOf("test", "left", 0, 5400)).toMatchObject({ seconds: 5400, over: false });
    expect(readingOf("test", "left", 5_500_000, 5400)).toMatchObject({ seconds: 0 });
    expect(readingOf("question", "left", 88_200, 90)).toMatchObject({ seconds: 2, over: false });
    expect(readingOf("question", "left", 90_400, 90)).toMatchObject({ seconds: 0, over: false });
    expect(readingOf("question", "left", 102_900, 90)).toMatchObject({ seconds: 12, over: true });
    expect(readingOf("question", "spent", 102_900, 90)).toMatchObject({ seconds: 102, over: true });
  });

  it("writes times as the exam does, and in words", () => {
    expect(hoursAndMinutes(5400)).toBe("1:30");
    expect(minutesAndSeconds(65)).toBe("1:05");
    expect(spokenReading(readingOf("question", "spent", 61_000, 90))).toBe(
      "Question time spent: 1 minute 1 second, of 1 minute 30 seconds",
    );
    expect(spokenReading(readingOf("test", "left", 0, 5400))).toBe(
      "Test time remaining: 1 hour 30 minutes",
    );
  });
});
