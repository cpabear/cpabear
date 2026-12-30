# Saved answers for Ask AI

This folder holds Ask AI's saved answers: an answer, written in advance, to each suggested question about each multiple-choice question, each task-based simulation, and each flashcard. When a reader picks a suggested question that has a saved answer, the panel plays it back the way a live answer comes in, "Thinking" for a moment and then a few words at a time, with no call to the Claude API, nothing written to D1, and nothing taken from the reader's daily limit. If the reader then asks a live question in the same chat, the Worker records the saved answers they played with it, so the model sees them. Questions with no saved answer, and every question a reader types, get a live answer as before.

The questions in the practice sets (`practice/`, see "Practice Sets" in AGENTS.md) have saved answers too, filed the same way: a set's questions share the book's IDs, and the answers are written from the chapter section each question tests.

There is one file per question or simulation, in its exam section's folder: `far/MCQ-FAR-00012.json`, `far/TBS-FAR-00012.json`. `npm run write-ask-ai-answers` writes them (see `scripts/write-ask-ai-answers.ts`); do not edit them by hand, except to fix a sentence after a small edit of the question (see When a question changes, below). It can ask the Claude API for them, or file answers written elsewhere, such as in a Claude Code session, with `--import`: a Markdown file that names each answer's question and suggested question in comments, with its follow-up questions after it (the script's header shows the format). Either way, the script checks each answer and gives it its ID and version.

Each question gets two or three suggested questions (`packages/core/src/ask-ai/presets.ts`): the first two for every question, then "Walk me through the solution step by step" for a calculation, or "Help me remember this rule" for a question listed in `packages/core/src/ask-ai/memory-aids.ts`, which tests a rule with a well-known memory aid. None depends on the choice the reader picked, so each has one answer per question, the same for every reader. The answers cover every chapter in all six sections, 15,065 answers for all 6,037 of the book's questions and 7,593 for the 3,014 questions in the practice sets, written in Claude Code sessions (`"model": "claude-code"`). When a question is added to `memory-aids.ts`, write its "remember" answer too.

A simulation gets the same three, whatever the reader has entered in it: "Explain the underlying concept", "Walk me through the solution step by step", and "Show me what matters in each exhibit". The first and the last give no response's answer away, and none mentions the reader's responses. The third takes the exhibits in order, each under its exact title in bold: which facts to use, which part of the task each is for, and what changes no answer. They cover all 480 simulations, 1,440 answers, written in Claude Code sessions. `npm run write-ask-ai-answers -- --only simulations` writes those a new or changed simulation is missing.

A flashcard gets three suggested questions, whichever side is up: "Explain this in more detail", "Show me an example" (or "Walk me through the calculation" on a card worked with numbers), and "Why does this matter?". A chapter's cards share a file, in `flashcards/`: `flashcards/far-inventory.json` holds `{ "chapter": "far-inventory", "cards": [...] }`, where each card is an object like the one below whose `question` is the card's key, `far-inventory.lifo-liquidation`. They cover every card in all six sections, 16,371 answers for 5,457 cards, written in Claude Code sessions too. `npm run write-ask-ai-answers -- --only flashcards` writes those a new or changed card is missing.

```json
{
  "question": "MCQ-FAR-00012",
  "hash": "the question's hash in refs.json when its answers were written",
  "answers": [
    {
      "id": "MCQ-FAR-00012.mcq-explain-choices.v1",
      "preset": "mcq-explain-choices",
      "text": "The answer, in Markdown, as the model wrote it.",
      "followups": ["Three follow-up questions the panel suggests next."],
      "model": "who wrote it: a model ID, or claude-code",
      "written": "2026-12-10"
    }
  ],
  "versions": { "MCQ-FAR-00012.mcq-explain-choices": 1 }
}
```

- **Complete on its own.** Readers meet questions and cards in random sessions, and may never have opened the chapter. So an answer does not mention the chapter, its examples, tables, or exercises, or a company or person who is not in the question. It states the rule itself. It may link to a section for more reading ("See [Title](/textbook/...)."), as long as nothing in the answer depends on the link.
- **Detailed and plain.** An answer explains the point, not only states it: the reason behind the rule, each condition or part, the exception that matters, what it is confused with, and what would change the result. A reader should still understand it on the first reading. Its first sentence answers what they asked; sentences are short, in plain words, with one idea to each. It says each thing once: no table or closing paragraph that repeats the text, and no restating the question or the card. Detail means more reasoning, never padding. In words of text:

  | Suggested question | Aim for | At most |
  |---|---:|---:|
  | Explain why each answer choice is right or wrong | 200-260 | 300 |
  | Explain the underlying concept | 180-230 | 260 |
  | Walk me through the solution step by step | 110-150 | 200 |
  | Help me remember this rule | 90-130 | 150 |
  | A simulation's "Explain the underlying concept" | 210-280 | 340 |
  | A simulation's "Walk me through the solution step by step" | 330-450 | 620 |
  | A simulation's "Show me what matters in each exhibit" | 90-120 an exhibit | 440, or 520 with four |
  | A card's "Explain this in more detail" | 180-240 | 280 |
  | A card's "Show me an example" | 130-175 | 210 |
  | A card's "Walk me through the calculation" | 120-175 | 210 |
  | A card's "Why does this matter?" | 145-195 | 225 |

  A long computation, a journal entry, or a rule with many conditions may take about a third more, and a narrow point less. The prompts in `packages/core/src/ask-ai/presets.ts` and `worker/prompts.ts` ask for the same, so live answers follow it too. In December 2026 the answers were cut to about half these lengths and proved too short, so do not shorten one that reads well. The three answers about one card do not repeat one another: the first explains, the example applies the rule to new facts and then changes one of them, and the last follows one mistake to the harm it does.
- **No claims about how often the exam asks something.** The exam's questions are confidential, so nobody can say what it "often" or "usually" asks, or which wrong answer it "likes". Say what a question may do, or which mistake is easy to make: "An exam question may give both rates", "Watch for two wrong choices".
- **A simulation's answers.** Read each against the simulation's exhibits and solution. The steps show where every figure comes from, with its arithmetic or the exhibit it is in, and give each choice its reason. The concept answer explains every rule and term the responses turn on, with the conditions that limit it. The concept and exhibit answers leave each response for the reader to decide, follow-up questions included. No follow-up asks what the answer has just explained.
- **IDs.** Each answer's ID names its question, its suggested question, and a version: `MCQ-FAR-00012.mcq-explain-choices.v1`. Ratings of saved answers are kept in D1 by this ID (`ai_saved_feedback`), so an ID is never reused: when an answer is written again, it gets the next version, which `versions` keeps even after the answer is gone.
- **When a question changes.** The build serves a file only while its `hash` matches the question's current hash, so a reader never gets an answer to an older version of a question. Until the script writes new answers, a changed question's suggested questions get live answers, and the build lists it. When a question stops getting a suggested question, as when its choices become amounts and it gets "Walk me through the solution step by step" in place of "Help me remember this rule", the script drops that answer the next time it writes the question's file.
- **When the answers are still true.** After an edit that leaves a multiple-choice question's answers true, such as a shorter stem, run `npm run keep-ask-ai-answers` instead (see `scripts/keep-ask-ai-answers.ts`). It checks each changed question's answers against the question as it is now, gives those that fit the new `hash`, and names each sentence that mentions a figure, a date, or a name the question no longer gives. Drop or change that sentence here and run it again. An answer kept this way, or fixed in a sentence, keeps its ID and its ratings.
- **What the build serves.** `plugins/ask-ai-context.ts` checks each file and writes the answers, without `hash`, `written`, or `versions`, to `/ask-ai-context/answers/mcq-far-00012.json`, and a chapter's flashcards' to `/ask-ai-context/card-answers/far-inventory.json`. It adds `marks` to each "explain choices" answer: whether the choice each paragraph opens with in bold is right or wrong, from the question's own answer key. A malformed file or answer fails a production build.
