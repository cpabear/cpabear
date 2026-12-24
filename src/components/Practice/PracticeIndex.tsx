import React from "react";
import { chaptersOf, plural } from "@site/src/components/ChapterPicker/picks";
import SectionIndex from "@site/src/components/SectionIndex";
import { countQuestions, type PracticeCatalog } from "./session";

/** /practice: the six exam sections, each leading to its practice page. */
export default function PracticeIndex({ catalog }: { catalog: PracticeCatalog }): React.JSX.Element {
  const count = (id: string) => {
    const section = catalog.find((s) => s.id === id);
    const all = countQuestions(section ? chaptersOf(section) : [], { kind: "both", textbook: true });
    return `${plural(all.mcq, "question")}, ${plural(all.tbs, "simulation")}`;
  };
  return (
    <SectionIndex
      title="Practice"
      lead="Multiple-choice questions and task-based simulations for every chapter, 100% free, each with an explanation. Open a section to pick what to practice."
      tabTitle="Free CPA Practice Questions and Simulations (TBS)"
      description="Free CPA exam practice questions (MCQ) and task-based simulations (TBS) for FAR, AUD, REG, BAR, ISC, and TCP, each with an explanation. No paywall, no account."
      to={(exam) => exam.practice}
      detail={(exam) => count(exam.id)}
    />
  );
}
