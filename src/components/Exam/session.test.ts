import { describe, expect, it } from "vitest";

import { initialSession, sessionReducer } from "./session";
import type { Exam, Question } from "./types";

const question = (id: string): Question => ({
  id,
  stem: "Which?",
  summary: "Which?",
  choices: [
    { id: "0", text: "This", note: "" },
    { id: "1", text: "That", note: "" },
  ],
  answer: "1",
  explanation: "",
});

const exam: Exam = {
  title: "Test",
  durationSeconds: 60,
  questions: [question("q1"), question("q2"), question("q3")],
};

const reduce = sessionReducer(exam);
const start = () => initialSession(exam);

describe("where a session starts", () => {
  it("is the first question", () => {
    expect(start().itemIndex).toBe(0);
  });

  it("is the question asked for", () => {
    expect(initialSession(exam, "q3").itemIndex).toBe(2);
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
    state = reduce(state, { type: "clearAnswer", questionId: "q1" });
    expect(state.answers).toEqual({ q2: "1" });
    state = reduce(state, { type: "answer", questionId: "q1", choiceId: "1" });
    expect(state.answers).toEqual({ q1: "1", q2: "1" });
  });

  it("do not change the state they are given", () => {
    const before = start();
    const after = reduce(before, { type: "answer", questionId: "q1", choiceId: "0" });
    expect(before.answers).toEqual({});
    reduce(after, { type: "clearAnswer", questionId: "q1" });
    expect(after.answers).toEqual({ q1: "0" });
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
