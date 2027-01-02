import React, { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { AnimatePresence, useInView } from "motion/react";
import { Check, X } from "lucide-react";
import clsx from "clsx";
import { BentoCard, BentoGrid } from "@site/src/components/magicui/bento-grid";
import { AnimatedListItem } from "@site/src/components/magicui/animated-list";
import { TypingAnimation } from "@site/src/components/magicui/typing-animation";
import { floorTo, sectionById, useHomeContent, useReducedMotion } from "./shared";
import styles from "./styles.module.css";

// The book at a glance, in Magic UI's bento grid, as on Dataslope's home page:
// four cards, each with a bear (static/img/home) and a moving background that
// shows what the card holds. The names are in title case. The question count
// comes from the chapters at build time (plugins/home-content.ts), floored,
// with "+" after it.

/** One of the home page's bears, as the Icon a BentoCard draws. */
function bearIcon(file: string, width: number, height: number) {
  return function BearIcon({ className }: { className?: string }) {
    return (
      <img
        src={`/img/home/${file}`}
        width={width}
        height={height}
        alt=""
        aria-hidden="true"
        decoding="async"
        className={className}
      />
    );
  };
}

const ChaptersBear = bearIcon("bear-chapters.webp", 389, 480);
const AskAIBear = bearIcon("bear-ask-ai.webp", 462, 480);
const QuestionsBear = bearIcon("bear-questions.webp", 448, 480);
const JournalBear = bearIcon("bear-journal.webp", 445, 480);

/* All six sections: a feed of the book's chapters, a new one springing in at
   the top every so often, from every exam section in turn, each under its
   section's bear and name. */

type ChapterItem = { section: string; title: string; key: number };

function ChapterPill({ section, title }: { section: string; title: string }) {
  const { name, bear: Art } = sectionById(section);
  return (
    <figure className={styles.chapterPill}>
      <Art className={styles.chapterPillBear} title="" aria-hidden="true" />
      <figcaption className={styles.chapterPillText}>
        <span className={styles.chapterPillSection}>{name}</span>
        <span className={styles.chapterPillTitle}>{title}</span>
      </figcaption>
    </figure>
  );
}

function ChaptersBackground() {
  const { chapters } = useHomeContent();
  const reduced = useReducedMotion();
  // Every section in turn, so the feed shows the whole book.
  const ordered = useMemo(() => {
    const bySection = new Map<string, typeof chapters>();
    for (const chapter of chapters) {
      if (chapter.title.length > 34) continue;
      bySection.set(chapter.section, [...(bySection.get(chapter.section) ?? []), chapter]);
    }
    const lists = [...bySection.values()];
    const out: typeof chapters = [];
    for (let i = 0; lists.some((list) => i < list.length); i++) {
      for (const list of lists) if (i < list.length) out.push(list[i]);
    }
    return out;
  }, [chapters]);

  const VISIBLE = 5;
  const [queue, setQueue] = useState<ChapterItem[]>(() =>
    ordered.length ? [{ ...ordered[0], key: 0 }] : [],
  );
  const next = useRef(1);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref as RefObject<Element>);

  useEffect(() => {
    if (reduced || !inView || ordered.length === 0) return;
    const timer = setInterval(() => {
      setQueue((previous) => {
        const chapter = ordered[next.current % ordered.length];
        const item = { ...chapter, key: next.current };
        next.current += 1;
        return [item, ...previous].slice(0, VISIBLE);
      });
    }, 1600);
    return () => clearInterval(timer);
  }, [ordered, reduced, inView]);

  const items = reduced ? ordered.slice(0, VISIBLE).map((c, i) => ({ ...c, key: i })) : queue;

  return (
    <div className={clsx(styles.bentoBackground, styles.fadeDown)}>
      <div ref={ref} className={styles.chapterFeed}>
        <AnimatePresence>
          {items.map((item) => (
            <AnimatedListItem key={item.key}>
              <ChapterPill section={item.section} title={item.title} />
            </AnimatedListItem>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* Ask AI: the kinds of things readers ask, typed out and erased in turn. */

const ASKS = [
  "Why is this choice wrong?",
  "Give me a hint",
  "Explain this table",
  "Walk me through it",
  "Finance or operating lease?",
  "What does the auditor do next?",
];

function TypingBackground() {
  return (
    <div className={clsx(styles.bentoBackground, styles.fadeDown)}>
      <div className={styles.typingBox}>
        <TypingAnimation
          words={ASKS}
          loop
          startOnView={false}
          duration={70}
          pauseDelay={1200}
          cursorStyle="line"
          className={styles.typingText}
        />
      </div>
    </div>
  );
}

/* Practice questions: a rail of answers that fills in, some right and some
   wrong, then all right after another try. */

type AnswerState = "pending" | "right" | "wrong";

const RAIL_STAGES: { states: AnswerState[]; hold: number }[] = [
  { states: ["pending", "pending", "pending", "pending", "pending"], hold: 650 },
  { states: ["right", "pending", "pending", "pending", "pending"], hold: 450 },
  { states: ["right", "wrong", "pending", "pending", "pending"], hold: 450 },
  { states: ["right", "wrong", "right", "pending", "pending"], hold: 450 },
  { states: ["right", "wrong", "right", "right", "wrong"], hold: 1700 },
  { states: ["right", "right", "right", "right", "right"], hold: 2600 },
];

function AnswerRailBackground() {
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref as RefObject<Element>);

  useEffect(() => {
    if (reduced || !inView) return;
    const timer = setTimeout(() => setStep((s) => (s + 1) % RAIL_STAGES.length), RAIL_STAGES[step].hold);
    return () => clearTimeout(timer);
  }, [step, reduced, inView]);

  const states = reduced ? RAIL_STAGES[RAIL_STAGES.length - 1].states : RAIL_STAGES[step].states;
  const right = states.filter((s) => s === "right").length;
  const allRight = right === states.length;

  return (
    <div ref={ref} className={clsx(styles.bentoBackground, styles.fadeDown)}>
      <div className={styles.rail}>
        <div className={styles.railBadge} data-all={allRight || undefined}>
          <Check size={13} strokeWidth={3} aria-hidden="true" />
          {right}/{states.length} right
        </div>
        <div>
          {states.map((state, i) => (
            <div key={i} className={styles.railRow}>
              <div className={styles.railTrack}>
                <span className={styles.railNode} data-state={state}>
                  {state === "wrong" ? <X size={16} strokeWidth={3.5} /> : i + 1}
                </span>
                {i < states.length - 1 ? <span className={styles.railLine} data-state={state} /> : null}
              </div>
              <span className={styles.railLabel} data-state={state}>
                Practice Question {i + 1}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* Journal entries: entries from a lease, line by line, each account's type
   showing above its name in turn, as it does when a reader taps a name. */

type Line = { side: "Dr" | "Cr"; account: string; type: string; amount: string };

const ENTRIES: { date: string; lines: Line[] }[] = [
  {
    date: "Jan 1, Year 1",
    lines: [
      { side: "Dr", account: "Right-of-use asset", type: "Asset", amount: "50,000" },
      { side: "Cr", account: "Lease liability", type: "Liability", amount: "50,000" },
    ],
  },
  {
    date: "Dec 31, Year 1",
    lines: [
      { side: "Dr", account: "Interest expense", type: "Expense", amount: "3,000" },
      { side: "Dr", account: "Lease liability", type: "Liability", amount: "7,000" },
      { side: "Cr", account: "Cash", type: "Asset", amount: "10,000" },
    ],
  },
  {
    date: "Dec 31, Year 1",
    lines: [
      { side: "Dr", account: "Amortization expense", type: "Expense", amount: "10,000" },
      { side: "Cr", account: "Accumulated amortization", type: "Contra-asset", amount: "10,000" },
    ],
  },
];

function JournalBackground() {
  const reduced = useReducedMotion();
  const [entry, setEntry] = useState(0);
  const [shown, setShown] = useState(1);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref as RefObject<Element>);
  const lines = ENTRIES[entry].lines;

  useEffect(() => {
    if (reduced || !inView) return;
    const timer = setTimeout(
      () => {
        if (shown < lines.length) setShown(shown + 1);
        else {
          setEntry((entry + 1) % ENTRIES.length);
          setShown(1);
        }
      },
      shown < lines.length ? 1100 : 2400,
    );
    return () => clearTimeout(timer);
  }, [entry, shown, lines.length, reduced, inView]);

  const visible = reduced ? lines.length : shown;
  return (
    <div ref={ref} className={clsx(styles.bentoBackground, styles.fadeDown)}>
      <table className={styles.journal} aria-hidden="true">
        <thead>
          <tr>
            <th className={styles.journalCorner} />
            <th className={styles.journalAmountHead}>Debit</th>
            <th className={styles.journalAmountHead}>Credit</th>
          </tr>
        </thead>
        <tbody key={entry}>
          <tr>
            <td className={styles.journalDate} colSpan={3}>
              {ENTRIES[entry].date}
            </td>
          </tr>
          {lines.slice(0, visible).map((line, i) => (
            <tr key={i} className={styles.journalLine}>
              <td className={styles.journalAccount} data-side={line.side}>
                <span className={styles.journalName}>
                  {i === visible - 1 ? <span className={styles.journalType}>{line.type}</span> : null}
                  {line.account}
                </span>
              </td>
              <td className={styles.journalAmount}>{line.side === "Dr" ? line.amount : ""}</td>
              <td className={styles.journalAmount}>{line.side === "Cr" ? line.amount : ""}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function StatsBento() {
  const { counts } = useHomeContent();
  const features = [
    {
      Icon: ChaptersBear,
      name: "All Six Sections",
      description:
        "Every topic the 2027 blueprints test, in chapters you can read straight through, with questions to practice as you go.",
      href: "/textbooks/far",
      cta: "Start reading",
      className: styles.bentoWide,
      iconClassName: styles.bentoBear,
      background: <ChaptersBackground />,
    },
    {
      Icon: AskAIBear,
      name: "Ask AI",
      description: "Ask about the section, question, or flashcard on your screen. Free with an account.",
      className: styles.bentoNarrow,
      iconClassName: styles.bentoBearSmall,
      background: <TypingBackground />,
    },
    {
      Icon: QuestionsBear,
      name: `${floorTo(counts.multipleChoice, 1000).toLocaleString("en-US")}+ Practice Questions`,
      description: "Multiple choice in the style of the exam, with an explanation for every choice.",
      className: styles.bentoNarrow,
      iconClassName: styles.bentoBear,
      background: <AnswerRailBackground />,
    },
    {
      Icon: JournalBear,
      name: "Master Journal Entries",
      description:
        "Every account is labeled with its type, from asset to deferred inflow, so you can check the classification as you study.",
      className: styles.bentoWide,
      iconClassName: styles.bentoBear,
      background: <JournalBackground />,
    },
  ];

  return (
    <div className={styles.bentoWrap}>
      <BentoGrid className={styles.bentoGrid}>
        {features.map((feature) => (
          <BentoCard key={feature.name} {...feature} />
        ))}
      </BentoGrid>
    </div>
  );
}
