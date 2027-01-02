import React from "react";
import clsx from "clsx";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import { number, plural } from "@cpabear/core/picks";
import { examSection, type ExamSectionId } from "@cpabear/core/sections";
import Book from "@site/src/components/Bookshelf/Book";
import { SectionTabs } from "@site/src/components/ChapterPicker";
import Stack from "@site/src/components/Flashcards/Stack";
import { useHomeContent } from "@site/src/components/Home/shared";
import Clipboard from "@site/src/components/Practice/Clipboard";
import { withCodes } from "@site/src/components/SectionCode";
import ShelfItem from "@site/src/components/SectionIndex/ShelfItem";
import page from "@site/src/components/SectionIndex/page.module.css";
import styles from "./styles.module.css";

// An exam section's own page, /far to /tcp (plugins/section-pages.ts): what the
// section covers, and its textbook, practice questions, and flashcards, as the
// book, the clipboard, and the stack of cards that stand for them on the site.

/** What the 2027 blueprint tests in each, in a sentence. */
const COVERS: Record<ExamSectionId, string> = {
  far: "It covers the financial statements of businesses, not-for-profits, and governments, the accounts on the balance sheet, and transactions such as revenue, leases, and income taxes.",
  aud: "It covers an audit from start to finish: ethics and independence, assessing risk, gathering evidence, and reporting. Reviews, compilations, and attestation engagements are in it too.",
  reg: "It covers ethics and federal tax procedures, business law, and the federal taxation of property transactions, individuals, and entities.",
  bar: "It covers business analysis, such as ratios, costs, and budgets, more of the technical accounting that FAR begins, and the financial statements of state and local governments.",
  isc: "It covers information systems and how they keep data, how a company protects its data and the privacy of the people in it, and engagements on a service organization's controls (SOC).",
  tcp: "It goes further into the taxes that REG begins: compliance and planning for individuals and for entities, personal financial planning, and the sale of property.",
};

export default function SectionHome({ sectionId }: { sectionId: ExamSectionId }): React.JSX.Element {
  const exam = examSection(sectionId);
  const { code, name, discipline } = exam;
  const { counts } = useHomeContent();
  const chapters = plural(counts.chapters[sectionId], "chapter");
  const questions = plural(counts.questions[sectionId], "question");
  const simulations = plural(counts.simulations[sectionId], "simulation");
  const cards = counts.flashcards[sectionId];
  return (
    <Layout
      title={`Free ${code} CPA Exam Prep: Textbook, Questions, Flashcards`}
      description={`Free ${code} CPA exam prep on ${name}: a textbook of ${chapters}, ${questions}, ${simulations}, and ${number(cards)} flashcards.`}
    >
      <main className={clsx(page.page, styles.page)} data-pagefind-ignore="all">
        <h1 className={page.title}>{withCodes(`${name} (${code})`)}</h1>
        <p className={clsx(page.lead, styles.lead)}>
          {withCodes(
            discipline
              ? `${code} is one of the three disciplines, and you choose one. `
              : `${code} is one of the three core sections, and everyone takes all three. `,
          )}
          {withCodes(COVERS[sectionId])}{" "}
          <Link to="/blueprint/2027">See what the exam tests</Link>
        </p>
        <SectionTabs current={sectionId} picks={[]} to={(id) => examSection(id).home} />
        <ul className={styles.shelf}>
          <ShelfItem
            to={exam.textbook}
            picture={<Book exam={exam} />}
            name="Textbook"
            named
            detail={[chapters]}
          />
          <ShelfItem
            to={exam.practice}
            picture={<Clipboard exam={exam} />}
            name="Practice"
            named
            detail={[questions, simulations]}
          />
          <ShelfItem
            to={exam.flashcards}
            picture={<Stack exam={exam} />}
            name="Flashcards"
            named
            detail={[plural(cards, "card")]}
          />
        </ul>
      </main>
    </Layout>
  );
}
