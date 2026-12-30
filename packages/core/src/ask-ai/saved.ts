import { cardChapter } from "../flashcards/address";

// Saved answers: answers to the suggested questions (presets.ts), written
// ahead of time by apps/web/scripts/write-ask-ai-answers.ts and kept in the
// repository under apps/web/ask-ai-answers/, one file per practice question or
// task-based simulation, and one per chapter for its flashcards. The build serves the ones that still match
// their question; the panel plays a saved answer back as if it were
// streaming, with no call to the API, and the API adds it to the chat only
// when the reader asks something after it.
// The panel (apps/web/src/components/AskAI/store.ts), the chat API (apps/web/worker/), the build
// (apps/web/plugins/ask-ai-context.ts), and the script all import this file, so keep
// it free of browser and Worker APIs.

/** The repository folder, with a folder per exam section:
 *  apps/web/ask-ai-answers/far/MCQ-FAR-00012.json. */
export const SAVED_SOURCE_DIR = "ask-ai-answers";

/** The folder in it for the flashcards' answers, with a file per chapter:
 *  apps/web/ask-ai-answers/flashcards/far-inventory.json. */
export const SAVED_CARDS_DIR = "flashcards";

export type SavedAnswer = {
  /** The answer's ID (savedId), which its ratings are recorded under. */
  id: string;
  /** The preset it answers (presets.ts). */
  preset: string;
  /** The answer, in the Markdown the panel renders. */
  text: string;
  /** Three questions to suggest after it, as the model writes after a live
   *  answer. */
  followups: string[];
  /** The model that wrote it. */
  model: string;
  /** For an answer that explains each choice, whether the choice each
   *  paragraph opens with in bold is right or wrong (choiceMarks). The build
   *  adds it; the repository's files do not have it. */
  marks?: ChoiceMarks;
};

/** A question's file in the repository, or a flashcard's part of its
 *  chapter's file. */
export type SavedAnswersSource = {
  /** The question's ID, or the flashcard's key
   *  (flashcards/address.ts). */
  question: string;
  /** The question's hash in refs.json when its answers were written. Once
   *  the question changes, the build stops serving them until they are
   *  written again. */
  hash: string;
  answers: (SavedAnswer & {
    /** The date it was written, YYYY-MM-DD. */
    written: string;
  })[];
  /** The last version written of each answer (by savedKey), kept when the
   *  answer itself is dropped, so a new one never reuses an ID. */
  versions: Record<string, number>;
};

/** A chapter's file of flashcard answers in the repository. */
export type SavedCardAnswersSource = { chapter: string; cards: SavedAnswersSource[] };

/** What the build serves for a question: its current answers. Every
 *  simulation has a file, with no answers while it has none. */
export type SavedAnswers = { question: string; answers: SavedAnswer[] };

/** What the build serves for a chapter's flashcards: each card's answers, by
 *  its key. Every chapter with cards has a file, which leaves out the cards
 *  without answers. */
export type SavedCardAnswers = Record<string, SavedAnswers>;

/** A saved answer the panel showed, which the next request to the chat API
 *  names so the API can add it to the chat. */
export type SavedTurn = {
  id: string;
  /** The reader's pick when they asked, 0-based, or null. */
  picked: number | null;
};

/** Where the build serves a question's saved answers, under ask-ai-context/:
 *  a file of its own (SavedAnswers), or for a flashcard its chapter's
 *  (SavedCardAnswers), since a reader goes through a chapter's cards. */
export function savedAnswersFile(questionId: string): string {
  const chapter = cardChapter(questionId);
  return chapter ? `card-answers/${chapter}.json` : `answers/${questionId.toLowerCase()}.json`;
}

/** A question's answers in its file. */
export function savedAnswersIn(
  file: SavedAnswers | SavedCardAnswers | null,
  questionId: string,
): SavedAnswers | null {
  if (!file) return null;
  if (!cardChapter(questionId)) return file as SavedAnswers;
  return Object.hasOwn(file, questionId) ? (file as SavedCardAnswers)[questionId] : null;
}

/** The question and preset an answer is for:
 *  MCQ-FAR-00012.mcq-explain-choices, for a simulation
 *  TBS-FAR-00012.tbs-steps, or for a flashcard
 *  far-inventory.lifo-liquidation.card-detail. */
export function savedKey(questionId: string, presetId: string): string {
  return `${questionId}.${presetId}`;
}

/** An answer's ID: its key and a version, such as
 *  MCQ-FAR-00012.mcq-explain-choices.v1. An answer written again gets the
 *  next version, so its ratings stay with the text they rated, and an ID is
 *  never used twice. */
export function savedId(key: string, version: number): string {
  return `${key}.v${version}`;
}

const SAVED_ID =
  /^((?:MCQ|PRB|TBS)-(?:FAR|AUD|REG|BAR|ISC|TCP)-\d{5}|[a-z0-9-]+\.[a-z0-9-]+)\.([a-z][a-z0-9-]{0,60})\.v(\d{1,4})$/;

export function parseSavedId(id: string): {
  question: string;
  preset: string;
  version: number;
} | null {
  const match = SAVED_ID.exec(id);
  if (!match || (match[1].includes(".") && !cardChapter(match[1]))) return null;
  return { question: match[1], preset: match[2], version: Number(match[3]) };
}

/** Whether each choice an answer explains is right or wrong, keyed by the
 *  bold label that opens the choice's paragraph, as the Markdown has it
 *  between its asterisks: { "$1,132,000.": "right", ... }. */
export type ChoiceMarks = Record<string, "right" | "wrong">;

/** The preset whose answers explain each choice in turn, one paragraph a
 *  choice, each opening with the choice in bold. */
export const EXPLAIN_CHOICES_PRESET = "mcq-explain-choices";

// A label may hold inline code with an asterisk in it, as in `COUNT(*)`.
const CHOICE_LABEL = /(?:^|\n\n)\*\*((?:`[^`\n]*`|[^*`\n])+)\*\*/g;

function words(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/\\/g, "")
    .match(/[a-z0-9%§]+(?:[.,][0-9]+)*/g) ?? [];
}

/** How well a label fits a choice, from 0 for no word in common to a little
 *  over 1. Labels are often the choice shortened ("Probable, with a range."
 *  for "A loss is probable, with a range of $80,000 to $200,000"), so it is
 *  the share of the label's words that the choice has, not the other way
 *  around. The order of the words then decides between two choices that have
 *  the same ones ("Higher; lower" and "Lower; higher"). */
function overlap(label: string, choice: string): number {
  const labelWords = words(label);
  if (!labelWords.length) return 0;
  const choiceWords = words(choice);
  const shared = labelWords.filter((word) => choiceWords.includes(word)).length;
  return (shared + inOrder(labelWords, choiceWords) / 100) / labelWords.length;
}

/** How many words two lists have in common in the same order (their longest
 *  common subsequence). */
function inOrder(a: string[], b: string[]): number {
  let row = new Array<number>(b.length + 1).fill(0);
  for (const word of a) {
    const next = [0];
    b.forEach((other, at) => {
      next.push(word === other ? row[at] + 1 : Math.max(row[at + 1], next[at]));
    });
    row = next;
  }
  return row[b.length];
}

function permutations(n: number): number[][] {
  if (n === 0) return [[]];
  return permutations(n - 1).flatMap((rest) =>
    Array.from({ length: n }, (_, at) => [...rest.slice(0, at), n - 1, ...rest.slice(at)]),
  );
}

/**
 * Matches the bold labels of an answer that explains each choice to the
 * question's choices, and marks each label right or wrong from the
 * question's own answer key, so the panel can color them. Each label goes to
 * a different choice, the pairing whose labels fit their choices best. Null
 * when the answer does not have one label a choice, or a label shares no word
 * with its choice, so an answer that cannot be matched is shown as written.
 */
export function choiceMarks(
  text: string,
  choices: { text: string; correct: boolean }[],
): ChoiceMarks | null {
  const labels = [...text.matchAll(CHOICE_LABEL)].map((match) => match[1]);
  if (labels.length !== choices.length || labels.length > 6) return null;
  if (new Set(labels).size !== labels.length) return null;
  const scores = labels.map((label) => choices.map((choice) => overlap(label, choice.text)));
  let best: number[] | null = null;
  let bestScore = -1;
  for (const order of permutations(labels.length)) {
    const score = order.reduce((sum, choice, label) => sum + scores[label][choice], 0);
    if (score > bestScore) {
      best = order;
      bestScore = score;
    }
  }
  if (!best || best.some((choice, label) => scores[label][choice] === 0)) return null;
  const marks: ChoiceMarks = {};
  best.forEach((choice, label) => {
    marks[labels[label]] = choices[choice].correct ? "right" : "wrong";
  });
  return Object.values(marks).filter((mark) => mark === "right").length === 1 ? marks : null;
}
