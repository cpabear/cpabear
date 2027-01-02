import React from "react";
import { plural } from "@cpabear/core/picks";
import { useHomeContent } from "@site/src/components/Home/shared";
import SectionIndex from "@site/src/components/SectionIndex";
import Book from "./Book";

// /textbooks, the way into all six sections of the book: a shelf of six books,
// one for each.

export default function Bookshelf({
  title,
  tabTitle,
  lead,
  description,
}: {
  title: string;
  /** The title in the browser's tab and in search results. */
  tabTitle: string;
  lead: string;
  description: string;
}): React.JSX.Element {
  const { counts } = useHomeContent();
  return (
    <SectionIndex
      title={title}
      tabTitle={tabTitle}
      lead={lead}
      description={description}
      to={(exam) => exam.textbook}
      detail={(exam) => [plural(counts.chapters[exam.id], "chapter")]}
      picture={(exam) => <Book exam={exam} />}
    />
  );
}
