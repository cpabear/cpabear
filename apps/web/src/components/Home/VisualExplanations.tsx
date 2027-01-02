import type { ReactNode } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { Check, ClipboardList, ExternalLink, ScrollText, type LucideIcon } from "lucide-react";
import visuals from "@generated/home-content/default/visuals.json";
import { questionUrl } from "@cpabear/core/practice/session";
import type { DrawnFigure } from "@cpabear/core/figure";
import Drawing from "@site/src/components/Drawing";
import SectionCode from "@site/src/components/SectionCode";
import { BookMarkdown, SectionHeading, floorTo, useHomeContent } from "./shared";
import styles from "./styles.module.css";

// What a reader sees after answering: a multiple-choice question and one
// response of a simulation, each with its right answer, why it is right, and the
// drawing that goes with it. Neither can be answered here; a link opens it alone in
// the exam view. plugins/home-content.ts takes both from the book, drawn, and counts
// the questions that have a drawing.

function Panel({
  icon: Icon,
  section,
  kind,
  children,
  answer,
  why,
  drawing,
  id,
  open,
  flip = false,
}: {
  icon: LucideIcon;
  section: string;
  kind: string;
  /** What is asked. */
  children: ReactNode;
  answer: string;
  why: string;
  drawing: DrawnFigure;
  /** The question's or the simulation's ID. */
  id: string;
  open: string;
  /** The drawing on the left, where there is room for two columns. */
  flip?: boolean;
}) {
  return (
    <div className={styles.stripedShell}>
      <article className={clsx(styles.visual, flip && styles.visualFlip)}>
        <div className={styles.visualWords}>
          <p className={styles.visualKind}>
            <Icon size={18} aria-hidden="true" />
            <span>
              <SectionCode>{section}</SectionCode> {kind}
            </span>
          </p>
          <div className={styles.visualAsked}>{children}</div>
          <div className={styles.visualAnswer}>
            <span className={styles.visualMark} aria-hidden="true">
              <Check size={12} strokeWidth={3.5} />
            </span>
            <div>
              <p className={styles.visualRight}>
                <span className={styles.srOnly}>The right answer: </span>
                {answer}
              </p>
              <BookMarkdown>{why}</BookMarkdown>
            </div>
          </div>
          {/* The check cannot see a question in a session's address. */}
          <Link to={questionUrl(id)} target="_blank" className={styles.visualLink} data-noBrokenLinkCheck>
            {open}
            <span className={styles.srOnly}> (in a new tab)</span>
            <ExternalLink size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className={styles.visualDrawing}>
          <Drawing {...drawing} id={undefined} size="question" />
        </div>
      </article>
    </div>
  );
}

export default function VisualExplanations() {
  const { counts } = useHomeContent();
  const { question, response } = visuals;
  return (
    <div className={styles.visuals}>
      <SectionHeading id="explanations" title="Explanations you can see">
        Once you answer, you read why each choice is right or wrong. More than{" "}
        {floorTo(counts.drawn, 100).toLocaleString("en-US")} questions, and
        some of the simulations, also have a drawing, for what is easier to see
        than to read.
      </SectionHeading>

      <div className={styles.visualList}>
        <Panel
          icon={ScrollText}
          section={question.section}
          kind="practice question"
          answer={question.answer}
          why={question.why}
          drawing={question.drawing}
          id={question.id}
          open="Open this question"
        >
          <BookMarkdown>{question.stem}</BookMarkdown>
        </Panel>
        <Panel
          icon={ClipboardList}
          section={response.section}
          kind="simulation"
          answer={response.answer}
          why={response.why}
          drawing={response.drawing}
          id={response.id}
          open="Open this simulation"
          flip
        >
          <p>{response.asked}</p>
          <dl className={styles.visualFacts}>
            <div className={styles.visualFactsHead}>
              <dt>{response.label}</dt>
              <dd>Total cost</dd>
            </div>
            {response.facts.map(([name, value]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </Panel>
      </div>
    </div>
  );
}
