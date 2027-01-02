import React, { type ReactNode } from "react";
import { plural } from "@cpabear/core/picks";
import { EXAM_SECTIONS, type ExamSection } from "@cpabear/core/sections";
import Book from "@site/src/components/Bookshelf/Book";
import Clipboard from "@site/src/components/Practice/Clipboard";
import ShelfItem from "@site/src/components/SectionIndex/ShelfItem";
import { SectionHeading, useHomeContent } from "./shared";
import styles from "./styles.module.css";

// Quick links into every exam section: its textbook, as the book that stands
// for it on /textbooks, and its practice questions, as the clipboard on
// /practice. Each has the section's name on it, so nothing but what a
// clipboard holds goes under them.

function Shelf({ item }: { item: (exam: ExamSection) => ReactNode }): React.JSX.Element {
  return (
    <ul className={styles.shelf}>
      {EXAM_SECTIONS.map((exam) => (
        <React.Fragment key={exam.id}>{item(exam)}</React.Fragment>
      ))}
    </ul>
  );
}

export function Textbooks(): React.JSX.Element {
  return (
    <>
      <SectionHeading id="textbooks" title="Textbooks">
        One book for each section. Open one to start reading.
      </SectionHeading>
      <Shelf
        item={(exam) => (
          <ShelfItem to={exam.textbook} picture={<Book exam={exam} />} name={exam.name} />
        )}
      />
    </>
  );
}

export function Practice(): React.JSX.Element {
  const { questions, simulations } = useHomeContent().counts;
  return (
    <>
      <SectionHeading id="practice" title="Practice">
        Questions and simulations for each section, every answer explained.
      </SectionHeading>
      <Shelf
        item={(exam) => (
          <ShelfItem
            to={exam.practice}
            picture={<Clipboard exam={exam} />}
            name={exam.name}
            detail={[
              plural(questions[exam.id], "question"),
              plural(simulations[exam.id], "simulation"),
            ]}
          />
        )}
      />
    </>
  );
}
