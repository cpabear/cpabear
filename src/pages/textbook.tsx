import React from "react";
import { plural } from "@site/src/components/ChapterPicker/picks";
import { useHomeContent } from "@site/src/components/Home/shared";
import SectionIndex from "@site/src/components/SectionIndex";

/** /textbook: the six exam sections, each leading to its first page. */
export default function Textbook(): React.JSX.Element {
  const { counts } = useHomeContent();
  return (
    <SectionIndex
      title="Textbook"
      description="The CPA Bear Book: a free textbook for all six sections of the CPA exam."
      to={(exam) => exam.textbook}
      detail={(exam) => plural(counts.chapters[exam.id], "chapter")}
    />
  );
}
