import { useSyncExternalStore } from "react";
import { Timer as TimerIcon } from "lucide-react";

import { useExamTimer, usePace, useTimerCounts } from "@site/src/components/Practice/settings";
import {
  durationOf,
  hoursAndMinutes,
  minutesAndSeconds,
  type Reading,
  readingOf,
  spokenReading,
  type TestClock,
} from "../clock";
import { ClockFace } from "../icons";
import type { Exam, ExamItem } from "../types";

// The timer the reader chose in the settings: for the whole test or for the
// question on the screen, the time left or the time spent, or none. Each look
// draws it its own way.

interface TimerProps {
  clock: TestClock;
  exam: Exam;
  item: ExamItem;
}

/** What the timer shows now, or null when the reader wants none. */
function useReading({ clock, exam, item }: TimerProps): Reading | null {
  const of = useExamTimer();
  const counts = useTimerCounts();
  const pace = usePace();
  const allowed = of === "test" ? durationOf(exam.items, pace) : pace[item.kind];
  const read = () =>
    of === "off"
      ? null
      : readingOf(
          of,
          counts,
          of === "test" ? clock.times.test : (clock.times.questions[item.id] ?? 0),
          allowed,
        );
  // As text, so that the clock draws again only when it shows something else.
  const shown = useSyncExternalStore(clock.subscribe, () => JSON.stringify(read()));
  return JSON.parse(shown) as Reading | null;
}

/** The label beside the digits in the CPA exam's look. The first is the exam's own. */
function labelOf({ of, counts, over, allowed }: Reading): string {
  if (of === "test") return counts === "left" ? "Exam Time Remaining" : "Exam Time Spent";
  if (counts === "spent") return `Time Spent of ${minutesAndSeconds(allowed)}`;
  return over ? "Over Question Time" : "Question Time Remaining";
}

/** At the left end of the CPA exam look's toolbar, where the exam has its clock. */
export function ToolbarTimer(props: TimerProps) {
  const reading = useReading(props);
  // Its place stays, so that the tools are where the exam has them.
  if (!reading) return <div className="exam-timer" />;
  const late = reading.over && reading.of === "question";
  const digits = (reading.of === "test" ? hoursAndMinutes : minutesAndSeconds)(reading.seconds);
  const [before, after] = digits.split(":");
  return (
    <div
      className={`exam-timer${late ? " exam-timer--over" : ""}${digits.length > 4 ? " exam-timer--long" : ""}`}
      role="timer"
      aria-label={spokenReading(reading)}
    >
      <ClockFace className="exam-timer__face" />
      <span className="exam-timer__digits" aria-hidden="true">
        {before}
        <span className="exam-timer__colon">:</span>
        {after}
      </span>
      <span className="exam-timer__label" aria-hidden="true">
        {labelOf(reading)}
      </span>
    </div>
  );
}

/** In the book's look, a few quiet words on the question's own line. */
function wordsOf({ of, counts, seconds, over, allowed }: Reading): string {
  if (of === "question") {
    const time = minutesAndSeconds(seconds);
    if (counts === "spent") return `${time} of ${minutesAndSeconds(allowed)}`;
    return `${time} ${over ? "over" : "left"}`;
  }
  const hours = Math.floor(seconds / 3600);
  const minutes = `${Math.floor(seconds / 60) % 60} min`;
  return `${hours ? `${hours} h ${minutes}` : minutes}${counts === "left" ? " left" : ""}`;
}

export function CardTimer(props: TimerProps) {
  const reading = useReading(props);
  if (!reading) return null;
  return (
    <span
      className="exam-time"
      role="timer"
      aria-label={spokenReading(reading)}
      data-over={(reading.over && reading.of === "question") || undefined}
    >
      <TimerIcon aria-hidden />
      <span aria-hidden="true">{wordsOf(reading)}</span>
    </span>
  );
}
