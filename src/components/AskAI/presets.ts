// The questions Ask AI offers as one-click buttons on a multiple-choice
// question, a task-based simulation, or a flashcard. Other chats (an open-ended question,
// or the section the reader is on) start from the message box alone. The panel shows a preset's label
// and sends only its ID; the chat API (worker/chat.ts) sends the model the
// prompt kept here. A stable ID per preset lets the API record which preset
// each message used, and names the answers written ahead of time for it
// (saved.ts). Change a prompt's wording freely, but give it a new ID if it
// starts asking for something else. A simulation's presets have no answers
// written ahead of time ("Check my responses" depends on the reader's work),
// and neither do a flashcard's.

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

/** A preset for a task-based simulation, offered whether the reader has
 *  responded to anything in it yet or not, or only before or after. */
export type SimulationPreset = Omit<Preset, "when"> & { when?: "untouched" | "responded" };

export const SIMULATION_PRESETS: SimulationPreset[] = [
  {
    id: "tbs-start",
    label: "Help me get started",
    prompt:
      "Help me get started on this simulation without giving away any of its answers. Say what the task asks for, which exhibits matter and what to take from each, and the order to work in. Then give me the first step to try.",
    when: "untouched",
  },
  {
    id: "tbs-check",
    label: "Check my responses",
    prompt:
      "Check my responses so far. Say how many are right. For each wrong one, say what I likely did, and work it the right way from the exhibits. Say which are still blank, without giving away their answers.",
    when: "responded",
  },
  {
    id: "tbs-steps",
    label: "Walk me through the solution step by step",
    prompt:
      "Walk me through solving this simulation step by step, the way I should work it on the exam. Say which exhibit each fact comes from, and show every computation.",
  },
  {
    id: "tbs-concept",
    label: "Explain the underlying concept",
    prompt:
      "Explain the concept this simulation tests: the idea in plain English, the rules it uses, and how they apply to these facts.",
  },
];

/** A simulation's presets, in order. */
export function simulationPresets(responded: boolean): SimulationPreset[] {
  return SIMULATION_PRESETS.filter(
    (preset) => !preset.when || (preset.when === "responded") === responded,
  );
}

/** A preset for a flashcard, offered always, or only while the card is face
 *  up, with its answer still to recall. */
export type FlashcardPreset = Omit<Preset, "when"> & { when?: "face-up" };

export const FLASHCARD_PRESETS: FlashcardPreset[] = [
  {
    id: "card-hint",
    label: "Give me a hint",
    prompt:
      "Give me a hint for this flashcard, so that I can recall its answer myself: the idea it turns on, or a question that leads to it. Do not give the answer away. Keep it to two or three sentences.",
    when: "face-up",
  },
  {
    id: "card-explain",
    label: "Explain the answer",
    prompt:
      "Explain this flashcard's answer: the idea in plain English, the rule, and the reason for it. Go further than the card does.",
  },
  {
    id: "card-example",
    label: "Show me an example",
    prompt:
      "Show me a short worked example of what this flashcard tests, with round numbers where it takes numbers. If the card already has an example, use different facts.",
  },
  {
    id: "card-confused",
    label: "What is this often confused with?",
    prompt:
      "Say what candidates most often confuse with what this flashcard tests, such as a similar term or a neighboring rule. Contrast the two, and say how to tell them apart in an exam question.",
  },
];

/** A flashcard's presets, in order. */
export function flashcardPresets(turned: boolean): FlashcardPreset[] {
  return FLASHCARD_PRESETS.filter((preset) => !preset.when || !turned);
}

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

export type AnyPreset = Preset | SimulationPreset | FlashcardPreset;

export function presetById(id: string | null | undefined): AnyPreset | undefined {
  return id
    ? [...PRESETS, ...SIMULATION_PRESETS, ...FLASHCARD_PRESETS].find((preset) => preset.id === id)
    : undefined;
}
