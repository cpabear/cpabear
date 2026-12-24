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
      description="Practice questions and task-based simulations for all six sections of the CPA exam, by chapter."
      to={(exam) => exam.practice}
      detail={(exam) => count(exam.id)}
    />
  );
}
