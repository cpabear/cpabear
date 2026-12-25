import React from "react";
import { ArrowRight } from "lucide-react";
import { useSwitchView } from "./examScreen";
import styles from "./styles.module.css";

/** In the study view, the way to the exam view, under the page's title. */
export default function ViewSwitch({ testOpened }: { testOpened: boolean }): React.JSX.Element {
  const switchView = useSwitchView();
  return (
    <p className={styles.viewSwitch} data-pagefind-ignore="all">
      <button type="button" onClick={() => switchView("exam")}>
        {testOpened ? "Return to your test in the exam view" : "Switch to the exam view"}
        <ArrowRight size={14} aria-hidden />
      </button>
    </p>
  );
}
