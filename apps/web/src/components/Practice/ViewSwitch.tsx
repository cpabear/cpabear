import React from "react";
import { AppWindow, BookOpen } from "lucide-react";
import { useSwitchView } from "./examScreen";
import styles from "./styles.module.css";

const VIEWS = [
  { id: "exam", name: "Exam", Icon: AppWindow },
  { id: "book", name: "Study", Icon: BookOpen },
] as const;

/** The two views side by side, under the title of the study view, which is the
 *  one raised. The exam view has the same choice in its settings. */
export function StudyViewSwitch({ testOpened }: { testOpened: boolean }): React.JSX.Element {
  const switchView = useSwitchView();
  return (
    <div className={styles.viewSwitch} data-pagefind-ignore="all">
      <span className={styles.views} role="group" aria-label="View">
        {VIEWS.map(({ id, name, Icon }) => (
          <button
            key={id}
            type="button"
            aria-label={`${name} view`}
            aria-pressed={id === "book"}
            onClick={() => id === "exam" && switchView("exam")}
          >
            <Icon aria-hidden />
            {name}
          </button>
        ))}
      </span>
      {testOpened ? <span>Your test is as you left it</span> : null}
    </div>
  );
}
