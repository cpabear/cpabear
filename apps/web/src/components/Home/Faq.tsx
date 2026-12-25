import React from "react";
import Link from "@docusaurus/Link";
import { Accordion } from "@base-ui/react/accordion";
import { ChevronDown } from "lucide-react";
import { LIMITS } from "@site/src/components/AskAI/protocol";
import { HISTORY } from "@site/src/components/Dashboard/protocol";
import { floorTo, useHomeContent } from "./shared";
import styles from "./styles.module.css";

// Questions readers ask before they start, in Base UI's Accordion, as on
// Dataslope's home page, under three bears at a desk.

type Item = { q: string; a: React.ReactNode };

function useItems(): Item[] {
  const { counts } = useHomeContent();
  const questions = floorTo(counts.multipleChoice, 1000).toLocaleString("en-US");
  const simulations = Object.values(counts.simulations).reduce((sum, count) => sum + count, 0);
  return [
    {
      q: "Is it free?",
      a: "Yes, 100% free, with no paywall: every chapter of the textbook, every practice question, every task-based simulation (TBS), and every flashcard. An account is free too, and lets you ask Ask AI your own questions. We may add paid features later. If we do, you will see the price before you buy, and we will charge you only for what you choose.",
    },
    {
      q: "Can I pass the exam with CPA Bear alone?",
      a: "Probably not, so please do not rely on it as your only resource. CPA Bear is an experimental project in its early stages. It serves you best in two ways: as a place to get started and test the waters before you commit to a prep package, and as a supplement to the prep materials you already use.",
    },
    {
      q: "Do I need an account?",
      a: `No. You can read the whole textbook, answer every practice question, and read Ask AI's answers to its suggested questions (up to ${LIMITS.guestAnswers} a day) without one. A free account, with Google, GitHub, or an email address, lets you ask Ask AI your own questions and keeps a history of the chapters you read and how your practice went for ${HISTORY.retentionDays} days. You can pause or clear the history, or delete the account, from your account page.`,
    },
    {
      q: "What do you do with my study data?",
      a: (
        <>
          We use it to run CPA Bear, to improve it, and for research on how people study for the
          exam. With an account, that is your history and your Ask AI chats. With or without one,
          it is also a little data about how you use the site, such as the pages you open and your
          first answers to practice questions, which you can turn off. Nothing we publish
          identifies you. The <Link to="/privacy">Privacy Policy</Link> has the details.
        </>
      ),
    },
    {
      q: "Which exam does CPA Bear follow?",
      a: "The 2027 CPA Exam Blueprints, which take effect on January 1, 2027. The blueprint guide sets out what each section covers and what changed for 2027.",
    },
    {
      q: "Which sections does it cover?",
      a: "All six: the three core sections every candidate takes (Financial Accounting and Reporting, Auditing and Attestation, and Taxation and Regulation) and the three disciplines, of which you choose one (Business Analysis and Reporting, Information Systems and Controls, and Tax Compliance and Planning). Each has its chapters and its practice questions.",
    },
    {
      q: "What are the practice questions like?",
      a: `There are over ${questions} multiple-choice questions, written the way the AICPA writes exam questions: a short case, four choices, and one best answer. Every choice has its own explanation, so you see why a wrong answer is wrong. Chapters also have open-ended problems and review exercises.`,
    },
    {
      q: "What does Ask AI do?",
      a: `It reads the section, question, or flashcard on your screen and answers questions about it: why a choice is wrong, a hint, a step-by-step solution, or the idea behind a table. Without an account, you can read its answers to the suggested questions about a practice question, a simulation, or a flashcard, up to ${LIMITS.guestAnswers} a day. A free account lets you ask your own, up to 10 a day.`,
    },
    {
      q: "Are there task-based simulations?",
      a: `Yes, ${simulations} of them, for all six sections: cases with exhibits that ask for amounts, journal entries, choices from a list, or changes to a document. Pick TBS as the question type on a section's practice page. When you check your answers, each response shows whether it is right and why.`,
    },
    {
      q: "Can I read it on my phone?",
      a: "Yes. The textbook and the practice questions work on phones and tablets, and the reader settings let you change the text size, switch to dark mode, and hide the multiple-choice questions while you read.",
    },
    {
      q: "Is CPA Bear open source?",
      a: (
        <>
          Yes. Its{" "}
          <Link href="https://github.com/cpabear/cpabear">source is on GitHub</Link>. The
          code is under the MIT License and the chapters and questions under CC
          BY-NC 4.0; the <Link to="/license">license page</Link> explains the
          split.
        </>
      ),
    },
  ];
}

export default function Faq() {
  const items = useItems();
  return (
    <div className={styles.faq}>
      <img
        src="/img/home/bears-desk.webp"
        width={720}
        height={477}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className={styles.faqArt}
      />
      <h2 id="faq" className={styles.faqTitle}>
        Frequently asked questions
      </h2>
      <Accordion.Root className={styles.faqList}>
        {items.map((item) => (
          <Accordion.Item key={item.q} className={styles.faqItem}>
            <Accordion.Header className={styles.faqHeader}>
              <Accordion.Trigger className={styles.faqTrigger}>
                {item.q}
                <ChevronDown size={18} className={styles.faqChevron} aria-hidden="true" />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel className={styles.faqPanel}>
              <p className={styles.faqAnswer}>{item.a}</p>
            </Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </div>
  );
}
