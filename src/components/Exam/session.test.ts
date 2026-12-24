import { describe, expect, it } from "vitest";

import { initialSession, sessionReducer } from "./session";
import type { Exam } from "./types";

const exam: Exam = {
  title: "Test",
  durationSeconds: 60,
  items: [
    { id: "q1", kind: "mcq", summary: "Which?" },
    { id: "q2", kind: "mcq", summary: "Which?" },
    { id: "t1", kind: "tbs", summary: "Complete the table." },
  ],
};

const reduce = sessionReducer(exam);
const start = () => initialSession(exam);

describe("where a session starts", () => {
  it("is the first question", () => {
    expect(start().itemIndex).toBe(0);
  });

  it("is the question asked for", () => {
    expect(initialSession(exam, "t1").itemIndex).toBe(2);
  });

  it("is the first question when the test lacks the one asked for", () => {
    expect(initialSession(exam, "nothing").itemIndex).toBe(0);
  });
});

describe("answers", () => {
  it("stand once picked, since the result shows at once", () => {
    let state = reduce(start(), { type: "answer", questionId: "q1", choiceId: "0" });
    expect(state.answers).toEqual({ q1: "0" });
    state = reduce(state, { type: "answer", questionId: "q1", choiceId: "1" });
    expect(state.answers).toEqual({ q1: "0" });
  });

  it("can be cleared, one question at a time, to try again", () => {
    let state = reduce(start(), { type: "answer", questionId: "q1", choiceId: "0" });
    state = reduce(state, { type: "answer", questionId: "q2", choiceId: "1" });
    state = reduce(state, { type: "clear", questionId: "q1" });
    expect(state.answers).toEqual({ q2: "1" });
    state = reduce(state, { type: "answer", questionId: "q1", choiceId: "1" });
    expect(state.answers).toEqual({ q1: "1", q2: "1" });
  });

  it("do not change the state they are given", () => {
    const before = start();
    const after = reduce(before, { type: "answer", questionId: "q1", choiceId: "0" });
    expect(before.answers).toEqual({});
    reduce(after, { type: "clear", questionId: "q1" });
    expect(after.answers).toEqual({ q1: "0" });
  });
});

describe("a simulation's responses", () => {
  const respond = (changes: Record<string, string | null>) =>
    ({ type: "respond", questionId: "t1", changes }) as const;

  it("are set and removed one at a time", () => {
    let state = reduce(start(), respond({ "g:0:1": "2" }));
    state = reduce(state, respond({ "g:1:1": "450" }));
    expect(state.responses).toEqual({ t1: { "g:0:1": "2", "g:1:1": "450" } });
    state = reduce(state, respond({ "g:0:1": null }));
    expect(state.responses).toEqual({ t1: { "g:1:1": "450" } });
  });

  it("leave no entry behind once all are removed", () => {
    const given = reduce(start(), respond({ "g:0:1": "2" }));
    expect(reduce(given, respond({ "g:0:1": null })).responses).toEqual({});
  });

  it("are cleared, with the opened answer, to start over", () => {
    let state = reduce(start(), respond({ "g:0:1": "2" }));
    state = reduce(state, { type: "reveal", questionId: "t1" });
    expect(state.revealed).toEqual({ t1: true });
    state = reduce(state, { type: "clear", questionId: "t1" });
    expect(state.responses).toEqual({});
    expect(state.revealed).toEqual({});
    expect(state.restarts).toEqual({ t1: 1 });
  });
});

describe("moving between questions", () => {
  it("stays within the test", () => {
    expect(reduce(start(), { type: "goTo", itemIndex: 9 }).itemIndex).toBe(2);
    expect(reduce(start(), { type: "goTo", itemIndex: -1 }).itemIndex).toBe(0);
  });

  it("keeps the answers", () => {
    const answered = reduce(start(), { type: "answer", questionId: "q1", choiceId: "0" });
    expect(reduce(answered, { type: "goTo", itemIndex: 1 }).answers).toEqual({ q1: "0" });
  });
});

describe("reminders", () => {
  it("turn on and off", () => {
    let state = reduce(start(), { type: "toggleReminder", questionId: "q2" });
    expect(state.reminders).toEqual({ q2: true });
    state = reduce(state, { type: "toggleReminder", questionId: "q2" });
    expect(state.reminders).toEqual({});
  });
});
