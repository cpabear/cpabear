import React, { useEffect, useRef, useState } from "react";
import { Select } from "@base-ui/react/select";
import { ChevronDown, ListChecks, PencilLine, type LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import clsx from "clsx";
import { Ripple } from "@site/src/components/magicui/ripple";
import { BorderBeam } from "@site/src/components/magicui/border-beam";
import MultipleChoice from "@site/src/components/MultipleChoice";
import PracticeQuestion from "@site/src/components/PracticeQuestion";
import { examSection } from "@site/src/components/sections";
import { BookMarkdown, SECTIONS, sectionById, useHomeContent, usePalette, type SectionId } from "./shared";
import styles from "./styles.module.css";

// The hero's "try it" card, after Dataslope's: tabs for multiple-choice
// questions and open-ended problems, a picker for the exam section, and a
// real question from the book (plugins/home-content.ts) over a soft ripple.
// Multiple choice has five easy questions a section, picked with numbered
// buttons beside the section picker.

type TabId = "multipleChoice" | "problem";

const TABS: { id: TabId; label: string; icon: LucideIcon }[] = [
  { id: "multipleChoice", label: "Multiple choice", icon: ListChecks },
  { id: "problem", label: "Problems", icon: PencilLine },
];

/** A section's code (FAR, AUD, ...), in a column of its own, so the full
 *  names after it line up. */
function SectionCode({ id }: { id: SectionId }) {
  return <span className={clsx("cpab-code", styles.pickerCode)}>{examSection(id).code}</span>;
}

/** The trigger's moving light, in the link color, as on Dataslope's pickers. */
export function SelectBeam() {
  const palette = usePalette();
  return <BorderBeam size={40} duration={6} colorFrom={palette.link} colorTo={palette.right} />;
}

/** A compact Base UI Select for the exam section, each shown by its code
 *  and its full name. The label is for screen readers; the codes and names
 *  say what it picks. */
export function SectionPicker({
  value,
  onValueChange,
  options,
  label = "Exam section",
}: {
  value: SectionId;
  onValueChange: (value: SectionId) => void;
  options: SectionId[];
  label?: string;
}) {
  const active = sectionById(value);
  return (
    <div className={styles.picker}>
      <Select.Root
        value={value}
        onValueChange={(next) => {
          if (next != null) onValueChange(next as SectionId);
        }}
      >
        <Select.Trigger aria-label={label} className={styles.selectTrigger}>
          <SectionCode id={active.id} />
          <Select.Value className={styles.selectValue}>
            {active.name}
          </Select.Value>
          <Select.Icon className={styles.selectIcon}>
            <ChevronDown size={14} />
          </Select.Icon>
          <SelectBeam />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner
            sideOffset={6}
            alignItemWithTrigger={false}
            className={clsx("landing", styles.selectPositioner)}
          >
            <Select.Popup className={styles.selectPopup}>
              {options.map((id) => {
                const section = sectionById(id);
                return (
                  <Select.Item key={id} value={id} className={styles.selectItem}>
                    <SectionCode id={id} />
                    <Select.ItemText className={styles.pickerName}>{section.name}</Select.ItemText>
                  </Select.Item>
                );
              })}
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </div>
  );
}

/**
 * A ripple centered on its content and sized from its shorter edge, a soft
 * halo that follows the content's size, as Dataslope's RippleFrame does.
 */
export function RippleFrame({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setBox({ w: el.offsetWidth, h: el.offsetHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const NUM_CIRCLES = 7;
  const shortEdge = Math.min(box.w, box.h) || 360;
  const maxCircle = Math.round(shortEdge * 1.25);
  const mainCircleSize = Math.round(maxCircle * 0.42);
  const circleGap = Math.round((maxCircle - mainCircleSize) / (NUM_CIRCLES - 1));

  return (
    <div ref={ref} className={styles.rippleFrame}>
      <div className={styles.rippleBox} style={{ width: maxCircle, height: maxCircle }}>
        <Ripple
          className={styles.rippleNoMask}
          mainCircleOpacity={0.26}
          mainCircleSize={mainCircleSize}
          circleGap={circleGap}
          numCircles={NUM_CIRCLES}
        />
      </div>
      <div className={styles.rippleContent}>{children}</div>
    </div>
  );
}

/** Numbered buttons, one per question, as on Dataslope's preview. The
 *  current one is set in the link color. */
function QuestionPicker({
  count,
  value,
  onValueChange,
}: {
  count: number;
  value: number;
  onValueChange: (value: number) => void;
}) {
  return (
    <div className={styles.questionPicker} role="group" aria-label="Sample question">
      {Array.from({ length: count }, (_, index) => (
        <button
          key={index}
          type="button"
          className={styles.questionPickerItem}
          aria-current={index === value ? "true" : undefined}
          aria-label={`Question ${index + 1} of ${count}`}
          onClick={() => onValueChange(index)}
        >
          {index + 1}
        </button>
      ))}
    </div>
  );
}

function MultipleChoicePanel({ section, index }: { section: SectionId; index: number }) {
  const question = useHomeContent().multipleChoice[section]?.[index];
  if (!question) return null;
  // The parts MultipleChoice reads, as plugins/remark-multiple-choice.ts
  // builds them in a chapter. No id: the home page has no Ask AI.
  return (
    <div className={styles.questionCard}>
      <MultipleChoice key={question.id} badge="Practice Question">
        <div data-mcq="stem">
          <BookMarkdown>{question.stem}</BookMarkdown>
        </div>
        {question.choices.map((choice) => (
          <div key={choice.label} data-mcq="option" data-correct={String(choice.correct)}>
            <BookMarkdown>{choice.label}</BookMarkdown>
            <div data-mcq="note">
              <BookMarkdown>{choice.note}</BookMarkdown>
            </div>
          </div>
        ))}
        <div data-mcq="explanation">
          <BookMarkdown>{question.explanation}</BookMarkdown>
        </div>
      </MultipleChoice>
    </div>
  );
}

function ProblemPanel({ section }: { section: SectionId }) {
  const problem = useHomeContent().problems[section];
  if (!problem) return null;
  return (
    <div className={clsx(styles.questionCard, styles.problemCard)}>
      <PracticeQuestion key={problem.id} label="Practice Problem">
        <BookMarkdown>{problem.question}</BookMarkdown>
        <div data-practice="answer">
          <BookMarkdown>{problem.answer}</BookMarkdown>
        </div>
      </PracticeQuestion>
    </div>
  );
}

export default function HeroInteractive() {
  const content = useHomeContent();
  const [tab, setTab] = useState<TabId>("multipleChoice");
  const [section, setSection] = useState<SectionId>("far");
  const [number, setNumber] = useState(0);
  const available = SECTIONS.map((s) => s.id).filter((id) =>
    tab === "multipleChoice" ? content.multipleChoice[id]?.length : content.problems[id],
  );
  // REG has no open-ended problems; keep the picker on a section that has
  // the tab's kind of question.
  const current = available.includes(section) ? section : available[0];
  const count = content.multipleChoice[current]?.length ?? 0;
  const index = Math.min(number, Math.max(count - 1, 0));

  return (
    <div className={styles.interactive}>
      <div className={styles.tabs} role="tablist" aria-label="Kind of question">
        {TABS.map((t) => {
          const active = t.id === tab;
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.id)}
              className={styles.tab}
              data-active={active || undefined}
            >
              <Icon size={16} aria-hidden="true" />
              {t.label}
              {active ? (
                <motion.span
                  layoutId="home-tab-underline"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  className={styles.tabUnderline}
                />
              ) : null}
            </button>
          );
        })}
      </div>

      <div className={styles.panel}>
        <div className={styles.controlRow}>
          <SectionPicker
            value={current}
            onValueChange={(next) => {
              // Another section starts at its first question.
              setSection(next);
              setNumber(0);
            }}
            options={available}
          />
          {tab === "multipleChoice" && count > 1 ? (
            <QuestionPicker count={count} value={index} onValueChange={setNumber} />
          ) : null}
        </div>
        <RippleFrame>
          {tab === "multipleChoice" ? (
            <MultipleChoicePanel key={`${current}-${index}`} section={current} index={index} />
          ) : (
            <ProblemPanel key={current} section={current} />
          )}
        </RippleFrame>
      </div>
    </div>
  );
}
