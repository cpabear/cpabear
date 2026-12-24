import type { PracticeCounts } from "@site/plugins/practice-pages";
import { useTextbookQuestions } from "./settings";

const number = (n: number) => n.toLocaleString("en-US");

/** "1 chapter", "12 chapters". */
export const plural = (n: number, one: string): string => `${number(n)} ${n === 1 ? one : `${one}s`}`;

/** Counts the questions a reader will get, with the textbook's or without. */
export function useCount(): (counts: PracticeCounts) => number {
  const withTextbook = useTextbookQuestions();
  return ({ set, textbook }) => (withTextbook ? set + textbook : set);
}
