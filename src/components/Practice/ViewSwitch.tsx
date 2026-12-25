import React from "react";
import { AppWindow, BookOpen } from "lucide-react";
import clsx from "clsx";
import { useSwitchView } from "./examScreen";
import type { PracticeView } from "./settings";
import styles from "./styles.module.css";

const VIEWS = [
  { id: "exam", name: "Exam", Icon: AppWindow },
  { id: "book", name: "Study", Icon: BookOpen },
] as const;

/** The two views side by side, with the one the reader is in raised. */
export default function ViewSwitch({
  view,
  onSwitch,
  className,
}: {
  view: PracticeView;
  onSwitch: (view: PracticeView) => void;
  className?: string;
}): React.JSX.Element {
  return (
    <span className={clsx(styles.views, className)} role="group" aria-label="View">
      {VIEWS.map(({ id, name, Icon }) => (
        <button
          key={id}
          type="button"
          aria-label={`${name} view`}
          aria-pressed={view === id}
          onClick={() => view !== id && onSwitch(id)}
        >
          <Icon aria-hidden />
          {name}
        </button>
      ))}
    </span>
  );
}

/** The switch in the study view, under the page's title. */
export function StudyViewSwitch({ testOpened }: { testOpened: boolean }): React.JSX.Element {
  const switchView = useSwitchView();
  return (
    <div className={styles.viewSwitch} data-pagefind-ignore="all">
      <ViewSwitch view="book" onSwitch={switchView} />
      {testOpened ? <span>Your test is as you left it</span> : null}
    </div>
  );
}
