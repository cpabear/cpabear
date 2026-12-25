import React from "react";
import { chaptersOf, plural } from "@cpabear/core/picks";
import SectionIndex from "@site/src/components/SectionIndex";
import Clipboard from "./Clipboard";
import { countQuestions, type PracticeCatalog, type PracticeChapter } from "@cpabear/core/practice/session";

const count = (chapters: PracticeChapter[]) =>
  countQuestions(chapters, { kind: "both", textbook: true });

/** /practice: the six exam sections, each an answer sheet on a clipboard that
 *  leads to the section's practice page. */
export default function PracticeIndex({ catalog }: { catalog: PracticeCatalog }): React.JSX.Element {
  const all = count(catalog.flatMap(chaptersOf));
  const questions = (Math.floor(all.mcq / 1000) * 1000).toLocaleString("en-US");
  return (
    <SectionIndex
      title="Practice"
      lead={`More than ${questions} multiple-choice questions and ${all.tbs} task-based simulations, 100% free, each with an explanation. Open a section to pick what to practice.`}
      tabTitle="Free CPA Practice Questions and Simulations (TBS)"
      description="Free CPA exam practice questions (MCQ) and task-based simulations (TBS) for FAR, AUD, REG, BAR, ISC, and TCP, each with an explanation. No paywall, no account."
      to={(exam) => exam.practice}
      detail={(exam) => {
        const { mcq, tbs } = count(chaptersOf(catalog.find((s) => s.id === exam.id)!));
        return [plural(mcq, "question"), plural(tbs, "simulation")];
      }}
      picture={(exam) => <Clipboard exam={exam} />}
    />
  );
}
