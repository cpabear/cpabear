import React, { type ReactNode } from "react";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { floorTo, useHomeContent } from "@site/src/components/Home/shared";
import styles from "./about.module.css";

// The About page (/about), linked in the footer: what CPA Bear is, what it
// holds, and where it stands. Its figures come from the build. Keep what it
// says in step with the home page's questions (src/components/Home/Faq.tsx)
// and with /license.

const REPOSITORY = "https://github.com/cpabear/cpabear";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>{title}</h2>
      <div>{children}</div>
    </section>
  );
}

function Item({ to, name, children }: { to?: string; name: string; children: ReactNode }) {
  return (
    <div>
      <dt>{to ? <Link to={to}>{name}</Link> : name}</dt>
      <dd>{children}</dd>
    </div>
  );
}

export default function About(): React.JSX.Element {
  const { counts } = useHomeContent();
  const chapters = Object.values(counts.chapters).reduce((sum, count) => sum + count, 0);
  const questions = floorTo(counts.multipleChoice, 1000).toLocaleString("en-US");
  const simulations = Object.values(counts.simulations).reduce((sum, count) => sum + count, 0);
  return (
    <Layout
      title="About"
      description="CPA Bear has 100% free, open-source textbooks for all six sections of the CPA exam, with practice questions, simulations, and flashcards and no paywall."
    >
      <main className={styles.page}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>About CPA Bear</h1>
            <p className={styles.lead}>
              CPA Bear is a free, open-source textbook and practice environment for the CPA exam.
              It covers all six sections and follows the{" "}
              <Link to="/blueprint/2027">2027 CPA Exam Blueprints</Link>.
            </p>
          </div>
          <img
            className={styles.art}
            src={useBaseUrl("/img/about/bears-building.webp")}
            alt="A brown bear on a stepladder, a giant panda with a pencil, and a polar bear with a loose page put together a giant book."
            width={960}
            height={604}
          />
        </header>

        <Section title="What you will find">
          <dl className={styles.items}>
            <Item to="/textbooks" name="Textbooks">
              {chapters} chapters that explain each idea in plain English, then give the rule and a
              short worked example.
            </Item>
            <Item to="/practice" name="Practice">
              More than {questions} multiple-choice questions and {simulations} task-based
              simulations, drawn from any chapters you pick, one at a time with the exam's tools or
              all on one page. Every answer has an explanation.
            </Item>
            <Item to="/flashcards" name="Flashcards">
              The key ideas of every chapter as short questions and answers.
            </Item>
            <Item name="Ask AI">
              A study assistant that reads the section, question, or flashcard on your screen and
              answers questions about it.
            </Item>
          </dl>
        </Section>

        <Section title="Where it stands">
          <p>
            CPA Bear is an experimental project in its early stages, and it changes often. On its
            own, it is probably not enough to pass the exam. Use it to get started before you
            commit to a prep package, or beside the one you already have.
          </p>
          <p>
            Every change to the site and the book is in the{" "}
            <Link href={`${REPOSITORY}/commits/main`}>project&apos;s history on GitHub</Link>. If
            you find a mistake, please <Link href={`${REPOSITORY}/issues`}>report it there</Link>.
            For a question, please include its ID, such as MCQ-FAR-00001.
          </p>
        </Section>

        <Section title="Free and open source">
          <p>
            Every chapter, practice question, simulation, and flashcard is 100% free, with no
            paywall and no account needed. We may add paid features later. A free account
            lets you ask Ask AI your own questions and keeps a history of what you read and how your
            practice went. We use that data, and data about how people use the site with or without
            an account, to run and improve CPA Bear and for research; the{" "}
            <Link to="/privacy">Privacy Policy</Link> says how.
          </p>
          <p>
            The <Link href={REPOSITORY}>source is on GitHub</Link>. The code is under the MIT
            License, and the book's content is under CC BY-NC 4.0, so you may share and adapt it
            for noncommercial use with credit. The <Link to="/license">license page</Link> has the
            details.
          </p>
        </Section>

        <Section title="Independent">
          <p>
            CPA Bear is not affiliated with or endorsed by the AICPA, NASBA, or Prometric, or by any
            company that the book uses as an example. Companies' logos are there for educational
            purposes only, to identify who an example is about, and{" "}
            <Link to="/license#other-companies-names-and-logos">belong to their owners</Link>.
          </p>
        </Section>
      </main>
    </Layout>
  );
}
