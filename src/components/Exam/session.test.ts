import { describe, expect, it } from "vitest";

import { initialSession, isAttempted, sessionReducer } from "./session";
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
  id: "e",
  title: "Test",
  durationSeconds: 60,
  testlets: [
    { id: "t1", questions: [question("q1"), question("q2"), question("q3")] },
    { id: "t2", questions: [question("q4")] },
  ],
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

  it("is the first question when the first testlet lacks the one asked for", () => {
    expect(initialSession(exam, "q4").itemIndex).toBe(0);
    expect(initialSession(exam, "nothing").itemIndex).toBe(0);
  });
});

describe("answers", () => {
  it("are recorded in the current testlet, and can be changed", () => {
    let state = reduce(start(), { type: "answer", questionId: "q1", choiceId: "0" });
    expect(isAttempted(state.progress[0], "q1")).toBe(true);
    expect(isAttempted(state.progress[0], "q2")).toBe(false);
    state = reduce(state, { type: "answer", questionId: "q1", choiceId: "1" });
    expect(state.progress[0].answers).toEqual({ q1: "1" });
    expect(state.progress[1].answers).toEqual({});
  });

  it("do not change the state they are given", () => {
    const before = start();
    reduce(before, { type: "answer", questionId: "q1", choiceId: "0" });
    expect(before.progress[0].answers).toEqual({});
  });
});

describe("moving between questions", () => {
  it("stays within the testlet", () => {
    expect(reduce(start(), { type: "goTo", itemIndex: 9 }).itemIndex).toBe(2);
    expect(reduce(start(), { type: "goTo", itemIndex: -1 }).itemIndex).toBe(0);
  });
});

describe("reminders and shown answers", () => {
  it("turn on and off", () => {
    let state = reduce(start(), { type: "toggleReminder", questionId: "q2" });
    state = reduce(state, { type: "toggleReveal", questionId: "q2" });
    expect(state.progress[0].reminders).toEqual({ q2: true });
    expect(state.revealed).toEqual({ q2: true });
    state = reduce(state, { type: "toggleReminder", questionId: "q2" });
    state = reduce(state, { type: "toggleReveal", questionId: "q2" });
    expect(state.progress[0].reminders).toEqual({});
    expect(state.revealed).toEqual({});
  });
});

describe("the end of the test", () => {
  const submit = { type: "submitTestlet" } as const;

  it("comes when the last testlet is submitted", () => {
    const second = reduce(start(), submit);
    expect(second).toMatchObject({ testletIndex: 1, itemIndex: 0, finished: false });
    expect(reduce(second, submit)).toMatchObject({ testletIndex: 1, finished: true });
  });

  it("comes when the clock runs out", () => {
    expect(reduce(start(), { type: "timeExpired" }).finished).toBe(true);
  });
});
