import React, { useState, type KeyboardEvent, type ReactNode } from "react";
import clsx from "clsx";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { ArrowRight } from "lucide-react";
import SectionCode, { withCodes } from "@site/src/components/SectionCode";
import styles from "./blueprint.module.css";

// The guide to the 2027 blueprints (/blueprint/2027), laid out like the About
// page: text on the page, with each part's name at the left of what it says.
// The tabs are the practice pages', and the bears the home page's.

/* Data: Uniform CPA Examination Blueprints effective January 1, 2027
   (approved by the AICPA Board of Examiners on September 16, 2026). */

type Range = [number, number];

interface Section {
  id: "aud" | "far" | "reg" | "bar" | "isc" | "tcp";
  code: string;
  name: string;
  kind: "Core" | "Discipline";
  mcqs: number;
  tbs: number;
  testlets: number[]; // question count per testlet: two MCQ testlets, then three TBS testlets
  mcqWeight: number; // percent of the score from MCQs
  areas: { name: string; range: Range }[];
  skills: { remembering: Range; application: Range; analysis: Range; evaluation?: Range };
  change2027: string;
}

const SECTIONS: Section[] = [
  {
    id: "far",
    code: "FAR",
    name: "Financial Accounting and Reporting",
    kind: "Core",
    mcqs: 50,
    tbs: 7,
    testlets: [25, 25, 2, 3, 2],
    mcqWeight: 50,
    areas: [
      { name: "Financial Reporting", range: [30, 40] },
      { name: "Select Balance Sheet Accounts", range: [30, 40] },
      { name: "Select Transactions", range: [25, 35] },
    ],
    skills: { remembering: [5, 15], application: [45, 55], analysis: [35, 45] },
    change2027:
      "Adds NCGA Statements and Interpretations to the state and local government references. No change to what is tested.",
  },
  {
    id: "aud",
    code: "AUD",
    name: "Auditing and Attestation",
    kind: "Core",
    mcqs: 78,
    tbs: 7,
    testlets: [39, 39, 2, 3, 2],
    mcqWeight: 50,
    areas: [
      { name: "Ethics, Professional Responsibilities and General Principles", range: [15, 25] },
      { name: "Assessing Risk and Developing a Planned Response", range: [25, 35] },
      { name: "Performing Further Procedures and Obtaining Evidence", range: [30, 40] },
      { name: "Forming Conclusions and Reporting", range: [10, 20] },
    ],
    skills: { remembering: [30, 40], application: [30, 40], analysis: [15, 25], evaluation: [5, 15] },
    change2027:
      "Clarifies examples in the evidence and sampling tasks, including data and evidence generated with technologies such as artificial intelligence, and focuses the investments task on audit considerations.",
  },
  {
    id: "reg",
    code: "REG",
    name: "Taxation and Regulation",
    kind: "Core",
    mcqs: 72,
    tbs: 8,
    testlets: [36, 36, 2, 3, 3],
    mcqWeight: 50,
    areas: [
      { name: "Ethics, Professional Responsibilities and Federal Tax Procedures", range: [10, 20] },
      { name: "Business Law", range: [15, 25] },
      { name: "Federal Taxation of Property Transactions", range: [5, 15] },
      { name: "Federal Taxation of Individuals", range: [22, 32] },
      { name: "Federal Taxation of Entities (including tax preparation)", range: [23, 33] },
    ],
    skills: { remembering: [25, 35], application: [35, 45], analysis: [25, 35] },
    change2027:
      "Names digital assets explicitly in the capital gains task. The bigger REG change is the tax law itself: H.R. 1 (the One Big Beautiful Bill Act) has been testable since July 1, 2026.",
  },
  {
    id: "bar",
    code: "BAR",
    name: "Business Analysis and Reporting",
    kind: "Discipline",
    mcqs: 50,
    tbs: 7,
    testlets: [25, 25, 2, 3, 2],
    mcqWeight: 50,
    areas: [
      { name: "Business Analysis", range: [40, 50] },
      { name: "Technical Accounting and Reporting", range: [35, 45] },
      { name: "State and Local Governments", range: [10, 20] },
    ],
    skills: { remembering: [10, 20], application: [45, 55], analysis: [30, 40] },
    change2027:
      "Clarifies that the OPEB liability task covers plans administered through a trust and plans that are not.",
  },
  {
    id: "isc",
    code: "ISC",
    name: "Information Systems and Controls",
    kind: "Discipline",
    mcqs: 82,
    tbs: 6,
    testlets: [41, 41, 1, 3, 2],
    mcqWeight: 60,
    areas: [
      { name: "Information Systems and Data Management", range: [35, 45] },
      { name: "Security, Confidentiality and Privacy", range: [35, 45] },
      { name: "Considerations for System and Organization Controls (SOC) Engagements", range: [15, 25] },
    ],
    skills: { remembering: [55, 65], application: [20, 30], analysis: [10, 20] },
    change2027:
      "Narrows blockchain: candidates recognize it as a system that interacts with ERP and accounting systems. The task on using COSO to evaluate blockchain risks is removed.",
  },
  {
    id: "tcp",
    code: "TCP",
    name: "Tax Compliance and Planning",
    kind: "Discipline",
    mcqs: 68,
    tbs: 7,
    testlets: [34, 34, 2, 3, 2],
    mcqWeight: 50,
    areas: [
      { name: "Tax Compliance and Planning for Individuals and Personal Financial Planning", range: [30, 40] },
      { name: "Entity Tax Compliance", range: [30, 40] },
      { name: "Entity Tax Planning", range: [10, 20] },
      { name: "Property Transactions (disposition of assets)", range: [10, 20] },
    ],
    skills: { remembering: [5, 15], application: [55, 65], analysis: [25, 35] },
    change2027:
      "No blueprint changes. Like REG, TCP has tested the H.R. 1 tax law changes since July 1, 2026.",
  },
];

const SKILLS = [
  {
    key: "remembering" as const,
    name: "Remembering and Understanding",
    description: "Recall a rule or concept and explain what it means.",
  },
  {
    key: "application" as const,
    name: "Application",
    description: "Use a rule to work through a familiar situation or calculation.",
  },
  {
    key: "analysis" as const,
    name: "Analysis",
    description: "Break a problem into parts, spot relationships, and find what is wrong or missing.",
  },
  {
    key: "evaluation" as const,
    name: "Evaluation",
    description: "Use professional judgment to reach a conclusion. Tested only in AUD.",
  },
];

const KEY_DATES = [
  {
    date: "July 1, 2026",
    title: "H.R. 1 tax changes become testable",
    body: "One Big Beautiful Bill Act provisions with 2024 and 2025 effective dates are eligible in REG and TCP. Later provisions become eligible in the calendar quarter that begins six months after they take effect.",
  },
  {
    date: "September 16, 2026",
    title: "2027 blueprints approved",
    body: "The AICPA Board of Examiners approves the revisions. None changes the format, weights, or skill levels.",
  },
  {
    date: "November 2, 2026",
    title: "SEC approves the QC 1000 amendments",
    body: "The SEC approves the amendments to QC 1000 that the PCAOB adopted on September 9, 2026. The effective date stays December 15, 2026.",
  },
  {
    date: "January 1, 2027",
    title: "2027 blueprints take effect",
    body: "QC 1000, the PCAOB's quality control standard, also becomes eligible in AUD, except the provisions changed by its September 2026 amendments.",
  },
  {
    date: "July 1 to 11, 2027",
    title: "No testing",
    body: "Testing pauses while the exam moves to a new delivery platform.",
  },
  {
    date: "July 12, 2027",
    title: "New delivery platform",
    body: "Testing resumes with an updated interface. For the first 12 months, scores are released on an adjusted, roughly quarterly schedule. As the first day of testing in the third quarter, this is also when the 2026 amendments to QC 1000 become eligible in AUD.",
  },
];

const SOURCES = [
  {
    label: "Uniform CPA Examination Blueprints (effective January 1, 2027)",
    href: "https://www.aicpa-cima.com/resources/download/learn-what-is-tested-on-the-cpa-exam",
  },
  {
    label: "Summary of changes to the blueprints effective January 1, 2027",
    href: "https://assets.ctfassets.net/rb9cdnjh59cm/5CsrSRU2mFGsmWEo9FqwLy/83e5ec97beab5daff376dba518589e75/Summary_of_Changes_to_the_Exam_Blueprints_effective_01012027.pdf",
  },
  {
    label: "Testing of H.R. 1 (One Big Beautiful Bill Act) on the CPA Exam",
    href: "https://assets.ctfassets.net/rb9cdnjh59cm/7E8iJ3Bqw2n90Ckm3RJokr/be209fa92afc4b6abaed980c3186757f/Testing_of_H.R._1_on_the_CPA_Exam.pdf",
  },
  {
    label: "Testing of QC 1000 on the CPA Exam (November 11, 2026 update)",
    href: "https://assets.ctfassets.net/rb9cdnjh59cm/7s5ilInuEhcPRdwEpCyvod/775210da6db3671e655a9359aa67b3e6/QC_1000_Updated_Communicationv__November_11_update_.pdf",
  },
  {
    label: "CPA Exam user interface changes coming in 2027",
    href: "https://www.aicpa-cima.com/professional-insights/article/cpa-exam-user-interface-changes-coming-in-2027",
  },
  {
    label: "When you will get your CPA Exam score",
    href: "https://www.aicpa-cima.com/resources/article/find-out-when-youll-get-your-cpa-exam-score",
  },
];

/* Shared scale for every range bar, so bars compare across sections. */
const SCALE_MAX = 70;

const AXIS_TICKS = [0, 10, 20, 30, 40, 50, 60, 70];

/** A part of the page, its name at the left. The name stays in view beside a
 *  long part. */
function Part({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className={styles.part} aria-labelledby={id}>
      <h2 id={id} className={styles.heading}>
        {title}
      </h2>
      <div className={styles.body}>{children}</div>
    </section>
  );
}

function Bear({ id, size }: { id: Section["id"]; size: number }) {
  return (
    <img
      src={useBaseUrl(`/img/home/sections/bear-${id}.webp`)}
      alt=""
      width={size}
      height={size}
      loading="lazy"
    />
  );
}

function Sections({ label, kind }: { label: string; kind: Section["kind"] }) {
  return (
    <div>
      <h3 className={styles.subhead}>{label}</h3>
      <ul className={styles.sections}>
        {SECTIONS.filter((section) => section.kind === kind).map(({ id, code, name }) => (
          <li key={id}>
            <Link to={`/textbooks/${id}`} className={styles.section}>
              <Bear id={id} size={48} />
              <span>
                <strong>
                  <SectionCode>{code}</SectionCode>
                </strong>
                <span>{name}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function RangeBar({ label, range: [low, high] }: { label: string; range: Range }) {
  return (
    <div className={styles.range}>
      <div>{label}</div>
      <div className={styles.rangeValue}>
        {low}-{high}%
      </div>
      <div className={styles.track} aria-hidden>
        <span
          style={{
            left: `${(low / SCALE_MAX) * 100}%`,
            width: `${((high - low) / SCALE_MAX) * 100}%`,
          }}
        />
      </div>
    </div>
  );
}

function Axis() {
  return (
    <div className={styles.axis} aria-hidden>
      {AXIS_TICKS.map((tick) => (
        <span key={tick} style={{ left: `${(tick / SCALE_MAX) * 100}%` }}>
          {tick}%
        </span>
      ))}
    </div>
  );
}

function SectionPanel({ section }: { section: Section }) {
  return (
    <>
      <div className={styles.panelHead}>
        <Bear id={section.id} size={80} />
        <div>
          <h3 className={styles.panelTitle}>
            {section.name} (<SectionCode>{section.code}</SectionCode>)
          </h3>
          <Link to={`/textbooks/${section.id}`} className={styles.study}>
            <span>
              Read the <SectionCode>{section.code}</SectionCode> textbook
            </span>
            <ArrowRight size={15} aria-hidden />
          </Link>
        </div>
      </div>

      <dl className={styles.facts}>
        <div>
          <dt>Kind</dt>
          <dd>{section.kind}</dd>
        </div>
        <div>
          <dt>MCQs</dt>
          <dd>{section.mcqs}</dd>
        </div>
        <div>
          <dt>TBSs</dt>
          <dd>{section.tbs}</dd>
        </div>
        <div>
          <dt>MCQ and TBS weight</dt>
          <dd>
            {section.mcqWeight}% and {100 - section.mcqWeight}%
          </dd>
        </div>
      </dl>

      <h4 className={styles.subhead}>The five testlets, in order</h4>
      <ol className={styles.testlets}>
        {section.testlets.map((count, i) => (
          <li key={i} data-kind={i < 2 ? "mcq" : "tbs"}>
            {count} {i < 2 ? "MCQs" : count === 1 ? "TBS" : "TBSs"}
          </li>
        ))}
      </ol>

      <div className={styles.ranges}>
        <div>
          <h4 className={styles.subhead}>Content areas</h4>
          {section.areas.map((area) => (
            <RangeBar key={area.name} label={area.name} range={area.range} />
          ))}
          <Axis />
        </div>
        <div>
          <h4 className={styles.subhead}>Skill levels</h4>
          {SKILLS.map(({ key, name }) => {
            const range = section.skills[key];
            return range ? <RangeBar key={key} label={name} range={range} /> : null;
          })}
          <Axis />
        </div>
      </div>
    </>
  );
}

/** One section at a time, picked with the practice pages' tabs. */
function SectionExplorer() {
  const [active, setActive] = useState(0);
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (active + step + SECTIONS.length) % SECTIONS.length;
    setActive(next);
    (event.currentTarget.children[next] as HTMLElement).focus();
  };
  const section = SECTIONS[active];
  return (
    <>
      <div className={styles.tabs} role="tablist" aria-label="Exam sections" onKeyDown={onKeyDown}>
        {SECTIONS.map(({ id, code, name }, i) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={`tab-${id}`}
            aria-selected={i === active}
            aria-controls="section-panel"
            tabIndex={i === active ? 0 : -1}
            className={clsx("cpab-tap", styles.tab)}
            title={name}
            onClick={() => setActive(i)}
          >
            <SectionCode>{code}</SectionCode>
          </button>
        ))}
      </div>
      <div role="tabpanel" id="section-panel" aria-labelledby={`tab-${section.id}`}>
        <SectionPanel section={section} />
      </div>
    </>
  );
}

const percent = (range?: Range) => (range ? `${range[0]}-${range[1]}%` : "Not tested");

export default function Blueprint2027(): React.JSX.Element {
  return (
    <Layout
      title="2027 CPA Exam Blueprints: What Changed, by Section"
      description="A free, plain-English guide to the 2027 CPA Exam Blueprints: the exam's format, what each section covers and weighs, and what changed from 2026."
    >
      <main className={styles.page}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>What the CPA exam tests in 2027</h1>
            <p className={styles.lead}>
              A plain-English guide to the AICPA's Uniform CPA Examination Blueprints: how the exam
              is built, what each section covers, and what changed this year. They take effect
              January 1, 2027, and this book follows them.
            </p>
          </div>
          <img
            className={styles.art}
            src={useBaseUrl("/img/blueprint/bears-drafting.webp")}
            alt="A brown bear draws on a large blueprint at a low table, beside a polar bear with a set square and a giant panda with a rolled-up plan."
            width={960}
            height={653}
          />
        </header>

        <Part id="testing-in-2026" title="If you test in 2026">
          <p>
            This book still works for you. The 2027 revisions are clarifications: the exam format,
            content areas, weights, and skill levels are the same as in the 2026 blueprints, so what
            you study here is what you will be tested on.
          </p>
          <p>
            <strong>Tax law is the same for you.</strong> The H.R. 1 (One Big Beautiful Bill Act)
            changes this book teaches have been testable in <SectionCode>REG</SectionCode> and <SectionCode>TCP</SectionCode> since July 1, 2026.
          </p>
          <p>
            <strong>A few topics differ.</strong> In <SectionCode>AUD</SectionCode>, QC 1000, SAS 149 (group audits), and SSARS
            27 are not tested until January 1, 2027, and the 2026 <SectionCode>ISC</SectionCode> blueprint still includes a task
            on using COSO to evaluate blockchain risks. The <SectionCode>AUD</SectionCode> and <SectionCode>ISC</SectionCode> chapters point out each
            difference.
          </p>
        </Part>

        <Part id="structure" title="How the exam is built">
          <p>
            You pass three Core sections and one Discipline of your choice. Each section is four
            hours and five testlets: two of multiple-choice questions (MCQs), then three of
            task-based simulations (TBSs). MCQs and TBSs each count for half of your score, except in
            <SectionCode>ISC</SectionCode>, where MCQs count for 60%.
          </p>
          <div className={styles.columns}>
            <Sections label="Core: take all three" kind="Core" />
            <Sections label="Discipline: choose one" kind="Discipline" />
          </div>
        </Part>

        <Part id="sections" title="What each section covers">
          <p>
            The blueprints give each content area and skill level a range of the exam. All bars share
            one scale, from 0 to {SCALE_MAX}%, so you can compare sections.
          </p>
          <SectionExplorer />
        </Part>

        <Part id="changes" title="What changed for 2027">
          <p>
            The AICPA says none of the revisions significantly changes the nature or scope of what is
            tested.
          </p>
          <dl className={styles.items}>
            {SECTIONS.map(({ id, code, change2027 }) => (
              <div key={id}>
                <dt>
                  <SectionCode>{code}</SectionCode>
                </dt>
                <dd>{withCodes(change2027)}</dd>
              </div>
            ))}
          </dl>
        </Part>

        <Part id="dates" title="Key dates">
          <dl className={clsx(styles.items, styles.dates)}>
            {KEY_DATES.map(({ date, title, body }) => (
              <div key={date}>
                <dt>{date}</dt>
                <dd>
                  <strong>{title}.</strong> {withCodes(body)}
                </dd>
              </div>
            ))}
          </dl>
          <p>
            Your board of accountancy sets your credit window for passed sections (often 30 months),
            and it keeps running while you wait for scores. Check your board's rules before you
            schedule around the July 2027 pause.
          </p>
        </Part>

        <Part id="skills" title="Skill levels">
          <p>
            The blueprints tag every task with a skill level based on Bloom's Taxonomy. Higher levels
            lean on judgment rather than recall.
          </p>
          <dl className={clsx(styles.items, styles.skills)}>
            {SKILLS.map(({ key, name, description }) => (
              <div key={key}>
                <dt>{name}</dt>
                <dd>{withCodes(description)}</dd>
              </div>
            ))}
          </dl>
        </Part>

        <Part id="compare" title="All six side by side">
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Section</th>
                  <th scope="col">MCQs</th>
                  <th scope="col">TBSs</th>
                  <th scope="col">MCQ weight</th>
                  {SKILLS.map(({ key, name }) => (
                    <th key={key} scope="col">
                      {name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SECTIONS.map((section) => (
                  <tr key={section.id}>
                    <th scope="row">
                      <SectionCode>{section.code}</SectionCode>
                    </th>
                    <td>{section.mcqs}</td>
                    <td>{section.tbs}</td>
                    <td>{section.mcqWeight}%</td>
                    {SKILLS.map(({ key }) => (
                      <td key={key} data-none={section.skills[key] ? undefined : ""}>
                        {percent(section.skills[key])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Part>

        <Part id="sources" title="Sources">
          <ul className={styles.sources}>
            {SOURCES.map(({ label, href }) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <p className={styles.quiet}>
            Last checked October 21, 2026. This page summarizes the AICPA blueprints and
            announcements; the official documents govern.
          </p>
        </Part>
      </main>
    </Layout>
  );
}
