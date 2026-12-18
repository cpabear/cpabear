// The questions Ask AI offers as one-click buttons on a multiple-choice
// question. Other chats (an open-ended question, or the section the reader
// is on) start from the message box alone. The panel shows a preset's label
// and sends only its ID; the chat API (worker/chat.ts) sends the model the
// prompt kept here. A stable ID per preset lets the API record which preset
// each message used, and names the answers written ahead of time for it
// (saved.ts). Change a prompt's wording freely, but give it a new ID if it
// starts asking for something else.

import { MEMORY_AIDS } from "./memory-aids";

export type Preset = {
  id: string;
  label: string;
  prompt: string;
  /** Show only for a question worked with numbers, or only for one that
   *  is not and tests a rule with a well-known memory aid. */
  when?: "calculation" | "memory-aid";
};

/** What decides which presets a question gets. */
export type PresetFacts = {
  /** The question's ID, which says whether it has a well-known memory aid
   *  (memory-aids.ts). */
  question: string;
  /** Whether most of the question's choices are amounts, so a
   *  step-by-step solution helps. */
  calculation: boolean;
};

// Each question gets the first two, then "step by step" when its choices
// are amounts, or "remember" when they are not and the rule it tests has a
// well-known memory aid; most other questions get two. None depends on the
// reader's pick, so one saved answer serves every reader (saved.ts).
export const PRESETS: Preset[] = [
  {
    id: "mcq-explain-choices",
    label: "Explain why each answer choice is right or wrong",
    prompt:
      "Explain why each answer choice is right or wrong, in detail. Take the choices in the order they are listed. For the correct one, explain why it is right. For each wrong one, name the mistake that leads to it.",
  },
  {
    id: "mcq-concept",
    label: "Explain the underlying concept",
    prompt:
      "Explain the concept this question tests: the idea in plain English, the rule, and how it applies to this question.",
  },
  {
    id: "mcq-steps",
    label: "Walk me through the solution step by step",
    prompt:
      "Walk me through solving this question step by step, the way I should work it on the exam. Show every computation.",
    when: "calculation",
  },
  {
    id: "mcq-remember",
    label: "Help me remember this rule",
    prompt:
      "Give me a short way to remember the rule this question tests: a memory aid, or a contrast with the rule it is most often confused with. Keep it brief.",
    when: "memory-aid",
  },
];

/** The most presets a chat starts with. */
export const FIRST_PRESETS = 3;

/** Whether the rule a question tests has a well-known memory aid. */
export function hasMemoryAid(question: string): boolean {
  return Object.hasOwn(MEMORY_AIDS, question);
}

/** The presets that apply to a question, in order. */
export function presetsFor(facts: PresetFacts): Preset[] {
  return PRESETS.filter(
    (preset) =>
      !preset.when ||
      (preset.when === "calculation" && facts.calculation) ||
      (preset.when === "memory-aid" && !facts.calculation && hasMemoryAid(facts.question)),
  );
}

/** A choice that starts with an amount: "$12,000", "($1,200)", "€20 million",
 *  "12.5%", "1,200 shares". */
const AMOUNT = /^\s*\(?\s*-?\s*(?:\\?\$|€|£|¥)?\s*-?\d[\d,]*(?:\.\d+)?/;

/** Whether most of a question's choices are amounts, so a step-by-step
 *  solution helps. Choices may be the book's Markdown, which escapes
 *  dollar signs. */
export function isCalculationChoices(choices: string[]): boolean {
  const amounts = choices.filter((choice) => AMOUNT.test(choice)).length;
  return choices.length > 0 && amounts * 2 > choices.length;
}

export function presetById(id: string | null | undefined): Preset | undefined {
  return id ? PRESETS.find((preset) => preset.id === id) : undefined;
}
