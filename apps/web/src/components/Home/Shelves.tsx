import React, { type ReactNode } from "react";
import { plural } from "@cpabear/core/picks";
import { EXAM_SECTIONS, type ExamSection } from "@cpabear/core/sections";
import Book from "@site/src/components/Bookshelf/Book";
import Clipboard from "@site/src/components/Practice/Clipboard";
import ShelfItem from "@site/src/components/SectionIndex/ShelfItem";
import { useHomeContent } from "./shared";
import styles from "./styles.module.css";

// Quick links into every exam section: its textbook, as the book that stands
// for it on /textbook, and its practice questions, as the clipboard on
// /practice, six to a shelf.

export default function Shelves(): React.JSX.Element {
  const { chapters, questions, simulations } = useHomeContent().counts;
  const shelves: {
    label: string;
    to: (exam: ExamSection) => string;
    picture: (exam: ExamSection) => ReactNode;
    detail: (exam: ExamSection) => string[];
  }[] = [
    {
      label: "Textbook",
      to: (exam) => exam.textbook,
      picture: (exam) => <Book exam={exam} />,
      detail: ({ id }) => [plural(chapters[id], "chapter")],
    },
    {
      label: "Practice",
      to: (exam) => exam.practice,
      picture: (exam) => <Clipboard exam={exam} />,
      detail: ({ id }) => [plural(questions[id], "question"), plural(simulations[id], "simulation")],
    },
  ];
  return (
    <div className={styles.shelves}>
      {shelves.map(({ label, to, picture, detail }) => (
        <section key={label} aria-label={label}>
          <h3 className={styles.shelfLabel}>{label}</h3>
          <ul className={styles.shelf}>
            {EXAM_SECTIONS.map((exam) => (
              <ShelfItem
                key={exam.id}
                to={to(exam)}
                picture={picture(exam)}
                name={exam.name}
                detail={detail(exam)}
              />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
