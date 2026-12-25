import { useSyncExternalStore } from "react";
import { LENGTHS, type PracticeLength } from "@cpabear/core/practice/session";
import { EXAM_SECTIONS, type ExamSectionId } from "@cpabear/core/sections";
import { readSettings, writeSettings } from "@/content/files";

// What the reader chose, kept on the phone: the section every tab shows, and
// how they like to study.

export type Settings = {
  section: ExamSectionId;
  /** How many questions to draw. */
  length: Exclude<PracticeLength, "custom">;
  shuffleQuestions: boolean;
  /** Brings in the textbook's own questions beside the practice sets'. */
  textbook: boolean;
  shuffleCards: boolean;
};

const DEFAULTS: Settings = {
  section: "far",
  length: "10",
  shuffleQuestions: true,
  textbook: true,
  shuffleCards: true,
};

/** The saved settings, without any that this version of the app cannot read. */
function read(): Settings {
  let saved: Partial<Record<keyof Settings, unknown>> = {};
  try {
    saved = JSON.parse(readSettings() ?? "{}") ?? {};
  } catch {
    // Not one the app wrote whole: start from the defaults.
  }
  const flag = (key: "shuffleQuestions" | "textbook" | "shuffleCards") =>
    typeof saved[key] === "boolean" ? (saved[key] as boolean) : DEFAULTS[key];
  return {
    section: EXAM_SECTIONS.find(({ id }) => id === saved.section)?.id ?? DEFAULTS.section,
    length: (["all", ...LENGTHS] as const).find((l) => l === saved.length) ?? DEFAULTS.length,
    shuffleQuestions: flag("shuffleQuestions"),
    textbook: flag("textbook"),
    shuffleCards: flag("shuffleCards"),
  };
}

let current: Settings | null = null;
const listeners = new Set<() => void>();
const get = (): Settings => (current ??= read());

export function changeSettings(change: Partial<Settings>): void {
  current = { ...get(), ...change };
  listeners.forEach((listener) => listener());
  try {
    writeSettings(JSON.stringify(current));
  } catch {
    // No room to save it: it holds until the app closes.
  }
}

export const useSettings = (): Settings =>
  useSyncExternalStore((listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }, get);
