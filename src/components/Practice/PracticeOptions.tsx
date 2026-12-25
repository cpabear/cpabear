import React, { useEffect, useId, useRef, type ReactNode } from "react";
import {
  Blend,
  BookOpen,
  Check,
  CircleAlert,
  ClipboardList,
  ListChecks,
  ListOrdered,
  Shapes,
  Shuffle,
  type LucideIcon,
} from "lucide-react";
import clsx from "clsx";
import { number } from "@site/src/components/ChapterPicker/picks";
import InfoTip from "@site/src/components/InfoTip";
import Switch from "@site/src/components/Switch";
import { BookThumbnail, ExamThumbnail, TestThumbnail } from "./thumbnails";
import { checkCount, LENGTHS, type PracticeKind, type PracticeLength } from "./session";
import {
  setPracticeKind,
  setPracticeLength,
  setPracticeView,
  setRandomOrder,
  setTextbookQuestions,
  setTypedCount,
  useExamLook,
  usePracticeKind,
  usePracticeLength,
  usePracticeView,
  useRandomOrder,
  useTextbookQuestions,
  useTypedCount,
  type ExamLook,
  type PracticeView,
} from "./settings";
import styles from "./pages.module.css";

type View = { id: PracticeView; name: string; about: string; Thumbnail: () => ReactNode };

const STUDY_VIEW: View = {
  id: "book",
  name: "Study view",
  about: "Every question on one page to scroll",
  Thumbnail: BookThumbnail,
};

/** The views to pick from. The exam view shows the look the reader has. */
const VIEWS: Record<ExamLook, View[]> = {
  book: [
    {
      id: "exam",
      name: "Exam view",
      about: "One at a time, with the exam's tools",
      Thumbnail: TestThumbnail,
    },
    STUDY_VIEW,
  ],
  exam: [
    {
      id: "exam",
      name: "Exam view",
      about: "Laid out like the CPA exam, with its tools",
      Thumbnail: ExamThumbnail,
    },
    STUDY_VIEW,
  ],
};

type Option<T extends string> = {
  value: T;
  label: string;
  /** What a short label stands for, for screen readers and on hover. */
  name?: string;
  icon?: LucideIcon;
};

const KINDS: Option<PracticeKind>[] = [
  { value: "both", label: "Both", icon: Blend },
  { value: "mcq", label: "MCQ", name: "Multiple-choice questions", icon: ListChecks },
  { value: "tbs", label: "TBS", name: "Task-based simulations", icon: ClipboardList },
];

const LENGTH_OPTIONS: Option<PracticeLength>[] = [
  { value: "all", label: "All" },
  ...LENGTHS.map((n) => ({ value: n, label: n })),
  { value: "custom", label: "Custom" },
];

/** How to practice: the view, picked by a small picture of each, the kind of
 *  question, and how they are drawn. */
export default function PracticeOptions({
  available,
  unit,
}: {
  /** How many questions the ticked chapters have, of the kind picked. */
  available: number;
  /** "questions" or "simulations". */
  unit: string;
}): React.JSX.Element {
  const view = usePracticeView();
  const look = useExamLook();
  const kind = usePracticeKind();
  const group = useId();
  return (
    <div className={styles.options}>
      <div className={styles.views} role="radiogroup" aria-label="View">
        {VIEWS[look].map(({ id, name, about, Thumbnail }) => (
          <label key={id} className={styles.view}>
            <input
              type="radio"
              name={`${group}-view`}
              checked={view === id}
              onChange={() => setPracticeView(id)}
            />
            <span className={styles.thumbnail}>
              <Thumbnail />
              <span className={styles.viewMark} aria-hidden>
                <Check size={14} strokeWidth={3} />
              </span>
            </span>
            <span className={styles.viewName}>{name}</span>
            <span className={styles.viewAbout}>{about}</span>
          </label>
        ))}
      </div>
      <div className={styles.settings}>
        <Segments
          icon={Shapes}
          label="Question type"
          options={KINDS}
          value={kind}
          onChange={setPracticeKind}
        />
        <Length available={available} unit={unit} />
        <SwitchSetting icon={Shuffle} label="Shuffle" on={useRandomOrder()} onChange={setRandomOrder} />
        <SwitchSetting
          icon={BookOpen}
          label="Include questions from the textbook"
          info="The textbook has multiple-choice questions of its own, at the end of its sections and chapters. While this is on, they join the practice questions, which are not in the textbook. Turn it off to skip questions you may have seen while reading."
          on={useTextbookQuestions()}
          onChange={setTextbookQuestions}
          // Every simulation is outside the textbook.
          disabled={kind === "tbs"}
        />
      </div>
    </div>
  );
}

/** A setting's name, after its icon. */
function Name({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <>
      <Icon className={styles.settingIcon} aria-hidden />
      {children}
    </>
  );
}

/** One of a few choices, side by side on a gray track. */
function Segments<T extends string>({
  icon,
  label,
  options,
  value,
  onChange,
  children,
}: {
  icon: LucideIcon;
  label: string;
  options: Option<T>[];
  value: T;
  onChange: (value: T, byPointer: boolean) => void;
  /** Takes the place of the last choice's label while it is picked. */
  children?: ReactNode;
}) {
  const id = useId();
  const pointer = useRef(false);
  return (
    <div className={styles.setting}>
      <span id={id} className={styles.settingName}>
        <Name icon={icon}>{label}</Name>
      </span>
      <span className={styles.segments} role="radiogroup" aria-labelledby={id}>
        {options.map(({ value: option, label: text, name, icon: Icon }, i) => {
          const replaced = children && i === options.length - 1 && value === option;
          return (
            <span key={option} className={styles.segment}>
              <label
                title={name}
                className={clsx(replaced && styles.replaced)}
                onPointerDown={() => (pointer.current = true)}
              >
                <input
                  type="radio"
                  name={id}
                  checked={value === option}
                  aria-label={name ? `${text}: ${name}` : undefined}
                  onChange={() => {
                    onChange(option, pointer.current);
                    pointer.current = false;
                  }}
                />
                <span>
                  {Icon ? <Icon aria-hidden /> : null}
                  {text}
                </span>
              </label>
              {replaced ? children : null}
            </span>
          );
        })}
      </span>
    </div>
  );
}

/** How many questions: all, a round number, or one the reader types, which the
 *  chapters they ticked must be able to give. */
function Length({ available, unit }: { available: number; unit: string }) {
  const length = usePracticeLength();
  const typed = useTypedCount();
  const { state } = checkCount(typed, available);
  const field = useRef<HTMLInputElement>(null);
  const hint = useId();
  // A click on Custom goes on to the field. With the arrow keys, which pick
  // each choice they pass, the field is the next stop of the Tab key.
  const goToField = useRef(false);
  useEffect(() => {
    if (length === "custom" && goToField.current) field.current?.focus();
    goToField.current = false;
  }, [length]);

  const most = number(available);
  const wrong = state === "wrong";
  return (
    <>
      <Segments
        icon={ListOrdered}
        label="Number of questions"
        options={LENGTH_OPTIONS}
        value={length}
        onChange={(value, byPointer) => {
          goToField.current = byPointer;
          setPracticeLength(value);
        }}
      >
        <input
          ref={field}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          maxLength={6}
          className={styles.count}
          value={typed}
          placeholder={available > 0 ? `1-${available}` : "Number"}
          aria-label={`Number of ${unit}`}
          aria-invalid={wrong}
          aria-describedby={hint}
          onChange={(event) => setTypedCount(event.target.value)}
        />
      </Segments>
      {length === "custom" ? (
        <p id={hint} className={styles.hint} data-wrong={wrong ? "" : undefined} role="status">
          {wrong ? <CircleAlert aria-hidden /> : null}
          {available > 0
            ? wrong
              ? `Enter a whole number from 1 to ${most}`
              : `From 1 to ${most} ${unit}`
            : wrong
              ? "Enter a whole number, 1 or more"
              : "Tick chapters below to see how many there are"}
        </p>
      ) : null}
    </>
  );
}

function SwitchSetting({
  icon,
  label,
  info,
  on,
  onChange,
  disabled = false,
}: {
  icon: LucideIcon;
  label: string;
  /** What it does, in a popover beside its name. */
  info?: string;
  on: boolean;
  onChange: (on: boolean) => void;
  disabled?: boolean;
}) {
  const id = useId();
  return (
    <div className={styles.setting} data-disabled={disabled ? "" : undefined}>
      <span className={styles.settingName}>
        <label htmlFor={id}>
          <Name icon={icon}>{label}</Name>
        </label>
        {info ? (
          <InfoTip label={`About "${label}"`} className={styles.info}>
            {info}
          </InfoTip>
        ) : null}
      </span>
      <Switch id={id} on={on} onChange={onChange} disabled={disabled} />
    </div>
  );
}
