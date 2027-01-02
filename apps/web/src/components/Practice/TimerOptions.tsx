import React from "react";
import { ClipboardList, Hourglass, ListChecks, Timer } from "lucide-react";
import { minutesAndSeconds } from "@site/src/components/Exam/clock";
import { Segments, type Option } from "./Segments";
import {
  PACES,
  setExamTimer,
  setPace,
  setTimerCounts,
  useExamTimer,
  usePace,
  useTimerCounts,
  type ExamTimer,
  type Pace,
  type TimerCounts,
} from "./settings";
import styles from "./pages.module.css";

// The exam view's timer, on the practice pages and in the exam view's settings,
// which are the same choices.

const TIMERS: Option<ExamTimer>[] = [
  { value: "question", label: "Question", name: "A timer for each question" },
  { value: "test", label: "Test", name: "One timer for the whole test" },
  { value: "off", label: "Off", name: "No timer" },
];

const COUNTS: Option<TimerCounts>[] = [
  { value: "spent", label: "Time spent" },
  { value: "left", label: "Time left" },
];

/** The times to pick from, the shortest first. */
function timesOf(kind: keyof Pace): Option<string>[] {
  const [recommended] = PACES[kind];
  return [...PACES[kind]]
    .sort((a, b) => Number(a) - Number(b))
    .map((value) => {
      const label = kind === "mcq" ? minutesAndSeconds(Number(value)) : String(Number(value) / 60);
      const words = kind === "mcq" ? "minutes and seconds" : "minutes";
      return {
        value,
        label,
        name: value === recommended ? `${words}, the time we recommend` : words,
      };
    });
}

const TIMES = { mcq: timesOf("mcq"), tbs: timesOf("tbs") };

/** Which timer, and what it shows. */
export function TimerKind({ disabled = false }: { disabled?: boolean }): React.JSX.Element {
  const timer = useExamTimer();
  return (
    <>
      <Segments
        icon={Timer}
        label="Timer"
        info="Time yourself on each question, or on the whole test, as the CPA exam does. The timer stops while a question's result shows, and you can go on when the time is up."
        options={TIMERS}
        value={timer}
        onChange={setExamTimer}
        disabled={disabled}
      />
      <Segments
        icon={Hourglass}
        label="Timer shows"
        options={COUNTS}
        value={useTimerCounts()}
        onChange={setTimerCounts}
        disabled={disabled || timer === "off"}
      />
    </>
  );
}

/** How long a question of each kind should take. */
export function TimerPace({
  disabled = false,
  kinds = "both",
}: {
  disabled?: boolean;
  /** The kinds of questions the test will have. */
  kinds?: "both" | keyof Pace;
}): React.JSX.Element {
  const timer = useExamTimer();
  const pace = usePace();
  const off = disabled || timer === "off";
  return (
    <>
      <Segments
        icon={ListChecks}
        label="Time per MCQ"
        options={TIMES.mcq}
        value={String(pace.mcq)}
        onChange={(value) => setPace("mcq", value)}
        disabled={off || kinds === "tbs"}
      />
      <Segments
        icon={ClipboardList}
        label="Minutes per TBS"
        options={TIMES.tbs}
        value={String(pace.tbs)}
        onChange={(value) => setPace("tbs", value)}
        disabled={off || kinds === "mcq"}
      />
      <p className={styles.hint}>
        We recommend 1:30 and 18, about what the exam leaves for each.
      </p>
    </>
  );
}
