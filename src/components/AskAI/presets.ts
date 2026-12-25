// The questions Ask AI offers as one-click buttons on a multiple-choice
// question, a task-based simulation, or a flashcard. Other chats (an open-ended
// question, or the section the reader is on) start from the message box alone.
// The panel shows a preset's label and sends only its ID; the chat API
// (worker/chat.ts) sends the model the prompt kept here. A stable ID per
// preset lets the API record which preset each message used, and names the
// answers written ahead of time for it (saved.ts). Change a prompt's wording
// freely, but give it a new ID if it starts asking for something else.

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
      "Explain why each answer choice is right or wrong. Open with the answer and the reason that decides it, in one sentence. Then take the choices in the order they are listed, each under its wording in bold, with two or three sentences for each: why the correct one is right, or the mistake that leads to a wrong one, why it is tempting, and what is true instead. Keep it to about 230 words, or 300 at most.",
  },
  {
    id: "mcq-concept",
    label: "Explain the underlying concept",
    prompt:
      "Explain the concept this question tests: the idea in plain English and the reason behind it, the rule with its conditions and exceptions, and how it decides this question. Keep it to about 200 words, or 260 at most.",
  },
  {
    id: "mcq-steps",
    label: "Walk me through the solution step by step",
    prompt:
      "Walk me through solving this question step by step, the way I should work it on the exam. Use a numbered list, say what each step finds and why, and show every computation. End with the slip that most often leads to a wrong choice. Keep it to about 130 words, or 200 for a long computation.",
    when: "calculation",
  },
  {
    id: "mcq-remember",
    label: "Help me remember this rule",
    prompt:
      "Give me a short way to remember the rule this question tests: a memory aid, or a contrast with the rule it is most often confused with. Say what each part stands for and how it answers this question. Keep it to about 120 words.",
    when: "memory-aid",
  },
];

/** A preset for a task-based simulation. */
export type SimulationPreset = Omit<Preset, "when">;

// Every simulation gets these three, in this order, whatever the reader has
// entered in it so far. None depends on the reader's responses, so one saved
// answer serves every reader. Every simulation has at least one exhibit.
export const SIMULATION_PRESETS: SimulationPreset[] = [
  {
    id: "tbs-concept",
    label: "Explain the underlying concept",
    prompt:
      "Explain the concept this simulation tests: the idea in plain English and the reason behind it, the rules it uses with their conditions and exceptions, and which of these facts each rule turns on. Do not work the responses. Keep it to about 240 words, or 320 at most.",
  },
  {
    id: "tbs-steps",
    label: "Walk me through the solution step by step",
    prompt:
      "Walk me through solving this simulation step by step, the way I should work it on the exam. Use a numbered list, cover every response, say which exhibit each fact comes from, show every computation, and give the rule that decides each step. Give each step two or three sentences.",
  },
  {
    id: "tbs-exhibits",
    label: "Show me what matters in each exhibit",
    prompt:
      "Show me what matters in each exhibit of this simulation. Take the exhibits in order, each under its title in bold with a list under it. Go through each part of the exhibit: the facts to use, which part of the task each one is for, what to compare it with or compute from it, and anything that changes no answer, so I can ignore it. Do not give the answer to any response. Keep it to about 100 words an exhibit, or 400 in all at most.",
  },
];

/** A preset for a flashcard, offered on every card, or only on one worked with
 *  numbers, or only on the rest. */
export type FlashcardPreset = Omit<Preset, "when"> & { when?: "calculation" | "words" };

// Each card gets three, once it is turned over: all of them would give away
// the answer of a card that is still face up.
export const FLASHCARD_PRESETS: FlashcardPreset[] = [
  {
    id: "card-detail",
    label: "Explain this in more detail",
    prompt:
      "Explain this flashcard's answer in detail, in plain words: what it means, the reason the rule works that way, each part or condition of it, and what it is most often confused with on the exam. Add to what the card says rather than repeat it. Keep it to about 210 words, or 270 at most.",
  },
  {
    id: "card-example",
    label: "Show me an example",
    prompt:
      "Show me an example of what this flashcard tests: a small situation with one of the book's companies, with round numbers where it takes numbers. Apply the card's answer to it step by step, then change one fact and say how the result changes. If the card already has an example, use different facts. Keep it to about 150 words, or 200 at most.",
    when: "words",
  },
  {
    id: "card-steps",
    label: "Walk me through the calculation",
    prompt:
      "Walk me through this flashcard's calculation step by step, with the card's own numbers. Say what each step finds and why it is needed, show every computation, and end with the mistake that most often gives a wrong amount. Keep it to about 150 words, or 200 at most, unless the computation is long.",
    when: "calculation",
  },
  {
    id: "card-matters",
    label: "Why does this matter?",
    prompt:
      "Say why what this flashcard tests matters: the reason the rule or idea exists, and what goes wrong when it is missed, for the financial statements, the audit, the return, or whoever relies on them. Follow one concrete case from the mistake to the harm it does. Keep it to about 170 words, or 220 at most.",
  },
];

/** What decides which presets a flashcard gets. */
export type CardFacts = {
  /** Whether it is turned over, with its answer showing. */
  turned: boolean;
  /** Whether it is worked with numbers (isCalculationCard). */
  calculation: boolean;
};

/** A flashcard's presets, in order. */
export function flashcardPresets({ turned, calculation }: CardFacts): FlashcardPreset[] {
  return turned
    ? FLASHCARD_PRESETS.filter(
        (preset) => !preset.when || (preset.when === "calculation") === calculation,
      )
    : [];
}

const FIGURE = /\d+(?:,\d{3})*(?:\.\d+)?/g;
/** Numbers that are not figures to work with: dates, years, list numbers, and
 *  the names of forms and standards. */
const NOT_FIGURES =
  /\b(?:January|February|March|April|May|June|July|August|September|October|November|December) \d+|\b(?:Years?|Levels?|Forms?|ASC|ASU|Items?|Steps?|Sections?) [\d-]+|\b20\d\d\b|^\s*\d+\. /gm;
const CARD_AMOUNT = /\\\$ ?\d|\d%|\d,\d{3}/;
/** Arithmetic written out on one line: "60,000 - 20,000", or a formula with
 *  numbers in it. */
const ARITHMETIC = /\d[)%]* [-+×÷=] \(*(?:\\?\$)?\d|\\(?:frac|times|div)\b.*\d/;

/** Whether a flashcard is worked with numbers: its front gives figures to work
 *  with, and its back shows the arithmetic or has a figure of its own. Both
 *  sides are the book's Markdown. A card it gets wrong says so itself, with a
 *  "calculation:" line in its deck (plugins/flashcards.ts). */
export function isCalculationCard(front: string, back: string): boolean {
  const figures = (text: string): string[] =>
    text.replace(NOT_FIGURES, " ").match(FIGURE) ?? [];
  const given = new Set(figures(front));
  if (!given.size) return false;
  return (
    ARITHMETIC.test(back) ||
    (CARD_AMOUNT.test(front) && figures(back).some((figure) => !given.has(figure)))
  );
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
