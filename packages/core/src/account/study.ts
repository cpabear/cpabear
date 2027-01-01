// What the admin pages about Ask AI's questions (/admin/questions) and about
// readers' answers (/admin/answers), in apps/web/src/components/Dashboard, and
// the Worker (apps/web/worker/adminStudy.ts) send each other. Both sides import
// this file, so keep it free of browser and Worker APIs.

import type { AskWay, Device, Place, View } from "../site-data/protocol";
import type { AdminReader } from "./protocol";

export const STUDY_API = {
  /** What readers asked Ask AI. */
  questions: "/api/admin/questions",
  /** How each practice question is answered, or one of them in detail. */
  answers: "/api/admin/answers",
  /** Each answer on its own. */
  attempts: "/api/admin/attempts",
  /** Everything as a file. */
  download: "/api/admin/download",
} as const;

/** How many questions to Ask AI, practice questions, or answers a request
 *  gets. */
export const STUDY_PAGE_SIZE = 25;

/** The periods these pages cover, in days. 0 is all there is. */
export const STUDY_DAYS = [7, 30, 90, 0] as const;
export type StudyDays = (typeof STUDY_DAYS)[number];

/** A chapter, as a list names it. */
export type ChapterName = {
  /** The exam section's code in lowercase, such as "far". */
  exam: string;
  title: string;
  url: string;
};

/* Questions to Ask AI */

/** Which questions to list: the ones readers typed, the follow-ups they
 *  picked, the suggested ones the model answered, or all of them. */
export const ASKED_FILTERS = ["typed", "followup", "suggested", "all"] as const;
export type AskedFilter = (typeof ASKED_FILTERS)[number];

export type AdminQuestion = {
  id: string;
  /** The chat it is in. */
  chat: string;
  at: number;
  text: string;
  how: AskWay;
  user: AdminReader;
  /** The practice question, simulation, or flashcard it was about, by ID. */
  about: string | null;
  /** The choice they had picked on it, counted from 0. */
  picked: number | null;
  /** The chapter they were on, or that teaches the question. */
  chapter: ChapterName | null;
  answer: {
    text: string;
    /** "end_turn" when it ran to its end. */
    stopReason: string | null;
    model: string | null;
    /** How long it took to write, in milliseconds. */
    took: number | null;
  } | null;
  rating: 1 | -1 | null;
  reason: string | null;
  comment: string | null;
};

export type AdminQuestionList = {
  questions: AdminQuestion[];
  /** Questions matching the request, across all pages. */
  total: number;
  /** The one reader the request asked for, if any. */
  user: AdminReader | null;
};

/* Answers to practice questions */

/** Multiple-choice questions or simulations. */
export const ANSWER_KINDS = ["answer", "simulation"] as const;
export type AnswerKind = (typeof ANSWER_KINDS)[number];

/** The order of the list: the most answered first, or the ones most often
 *  missed on the first try. */
export const ANSWER_SORTS = ["answers", "missed"] as const;
export type AnswerSort = (typeof ANSWER_SORTS)[number];

/** How a question, or all of them together, was answered. A share is from 0 to
 *  1. Of a simulation it is the share of its responses that were right. */
export type AnswerCounts = {
  /** Answers, second tries included. */
  answers: number;
  /** Readers with an account, and visits without one. */
  readers: number;
  /** First tries of a visit. */
  firsts: number;
  firstRight: number | null;
  right: number | null;
  /** The average time to an answer in the exam view, in seconds. */
  seconds: number | null;
};

export type QuestionStats = AnswerCounts & {
  id: string;
  /** Its first words. */
  text: string;
  chapter: ChapterName | null;
};

export type AdminAnswers = {
  totals: AnswerCounts & { questions: number };
  questions: QuestionStats[];
  page: number;
  pageSize: number;
};

/** One question: what it asks, and how often each of its choices was picked, or
 *  each of a simulation's responses was right. */
export type AdminAnswersTo = QuestionStats & {
  kind: AnswerKind;
  /** The whole question, in the book's Markdown. */
  asks: string;
  parts: {
    label: string;
    /** For a choice, whether it is the answer. */
    correct: boolean | null;
    /** Answers that picked it, or got it right, and the first tries among
     *  them. */
    count: number;
    firsts: number;
  }[];
};

export type AdminAttempt = {
  id: number;
  at: number;
  /** Null for a reader without an account. */
  user: AdminReader | null;
  /** The visit it was on: one load of the site. */
  visit: string;
  kind: AnswerKind;
  question: string;
  /** The question's first words, and the choice they picked. */
  text: string;
  choice: string | null;
  /** Responses right, of how many. A multiple-choice question has one. */
  right: number;
  total: number;
  /** Which try of the visit, from 1. */
  attempt: number;
  seconds: number | null;
  place: Place | null;
  view: View | null;
  device: Device;
};

export type AdminAttemptList = {
  attempts: AdminAttempt[];
  /** Answers matching the request, across all pages. */
  total: number;
  user: AdminReader | null;
};

/* A file */

/** What to put in a file: the data about how people use the site that may be
 *  used for research, or to improve the site, or the questions to Ask AI. */
export const DOWNLOADS = ["research", "improve", "questions"] as const;
export type Download = (typeof DOWNLOADS)[number];
