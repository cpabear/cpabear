import React, { useId, type ReactNode } from "react";
import { Check } from "lucide-react";
import { BookThumbnail, ExamThumbnail } from "./thumbnails";
import { LENGTHS, type PracticeKind } from "./session";
import {
  setPracticeKind,
  setPracticeLength,
  setPracticeView,
  setRandomOrder,
  setTextbookQuestions,
  usePracticeKind,
  usePracticeLength,
  usePracticeView,
  useRandomOrder,
  useTextbookQuestions,
  type PracticeView,
} from "./settings";
import styles from "./pages.module.css";

const VIEWS: { id: PracticeView; name: string; about: string; Thumbnail: () => ReactNode }[] = [
  {
    id: "exam",
    name: "Exam view",
    about: "Laid out like the CPA exam, with its tools",
    Thumbnail: ExamThumbnail,
  },
  {
    id: "book",
    name: "CPA Bear view",
    about: "Like the textbook, with Ask AI",
    Thumbnail: BookThumbnail,
  },
];

const KINDS: [PracticeKind, string][] = [
  ["both", "Both"],
  ["mcq", "Multiple choice"],
  ["tbs", "Simulations"],
];

/** How to practice: the view, picked by a small picture of each, the kind of
 *  question, and how they are drawn. */
export default function PracticeOptions(): React.JSX.Element {
  const view = usePracticeView();
  const kind = usePracticeKind();
  const length = usePracticeLength();
  const group = useId();
  return (
    <div className={styles.options}>
      <div className={styles.views} role="radiogroup" aria-label="View">
        {VIEWS.map(({ id, name, about, Thumbnail }) => (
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
                <Check size={13} strokeWidth={3} />
              </span>
            </span>
            <span className={styles.viewName}>{name}</span>
            <span className={styles.viewAbout}>{about}</span>
          </label>
        ))}
      </div>
      <div className={styles.settings}>
        <Segments
          label="Question type"
          options={KINDS}
          value={kind}
          onChange={setPracticeKind}
        />
        <Segments
          label="Number of questions"
          options={[["all", "All"], ...LENGTHS.map((n): [string, string] => [String(n), String(n)])]}
          value={length === null ? "all" : String(length)}
          onChange={(value) => setPracticeLength(value === "all" ? null : Number(value))}
        />
        <Switch label="Random order" on={useRandomOrder()} onChange={setRandomOrder} />
        <Switch
          label="Include questions from the textbook"
          on={useTextbookQuestions()}
          onChange={setTextbookQuestions}
          // Every simulation is outside the textbook.
          disabled={kind === "tbs"}
        />
      </div>
    </div>
  );
}

/** One of a few choices, side by side on a gray track. */
function Segments<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: [value: T, label: string][];
  value: T;
  onChange: (value: T) => void;
}) {
  const id = useId();
  return (
    <div className={styles.setting}>
      <span id={id}>{label}</span>
      <span className={styles.segments} role="radiogroup" aria-labelledby={id}>
        {options.map(([option, text]) => (
          <label key={option}>
            <input
              type="radio"
              name={id}
              checked={value === option}
              onChange={() => onChange(option)}
            />
            <span>{text}</span>
          </label>
        ))}
      </span>
    </div>
  );
}

function Switch({
  label,
  on,
  onChange,
  disabled = false,
}: {
  label: string;
  on: boolean;
  onChange: (on: boolean) => void;
  disabled?: boolean;
}) {
  const id = useId();
  return (
    <label className={styles.setting} data-disabled={disabled ? "" : undefined}>
      <span id={id}>{label}</span>
      <button
        type="button"
        role="switch"
        className={styles.switch}
        aria-checked={on}
        aria-labelledby={id}
        disabled={disabled}
        onClick={() => onChange(!on)}
      />
    </label>
  );
}
