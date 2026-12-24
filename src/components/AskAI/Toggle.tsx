import React from "react";
import clsx from "clsx";
import { ASK_AI_NAME, openAskAI } from "./store";
import PanelIcon from "./PanelIcon";
import { getAskScreen } from "./screen";
import styles from "./buttons.module.css";

/**
 * The Ask AI toggle while the navbar is scrolled away on desktop: the same
 * round button, fixed in the top right corner of the window, just where the
 * navbar's button was, so the reader can open the panel without scrolling
 * back up. AskAIRoot renders it only while the panel is closed, and
 * buttons.module.css shows it only while the navbar is hidden. Phones leave
 * it out, since it would sit over the chapter text there.
 */
export default function CornerToggle(): React.JSX.Element {
  return (
    <button
      type="button"
      className={clsx("clean-btn", styles.navToggle, styles.cornerToggle)}
      aria-label={ASK_AI_NAME}
      title={ASK_AI_NAME}
      aria-expanded={false}
      aria-controls="ask-ai-panel"
      data-ask-ai-control=""
      data-ask-ai-toggle="corner"
      data-pagefind-ignore="all"
      onClick={() => openAskAI({ focus: true })}
    >
      <PanelIcon open={false} />
    </button>
  );
}

/**
 * After the panel closes on desktop, gives keyboard focus back to the toggle
 * the reader can see: the navbar's, the corner's while the navbar is
 * scrolled away, or the one the exam view or the flashcards have of their
 * own. Call it once the panel has closed, so the toggle is shown.
 */
export function focusToggle(): void {
  const navbarHidden = document.querySelector('.navbar[class*="navbarHidden"]');
  const toggle = getAskScreen()?.kind ?? (navbarHidden ? "corner" : "navbar");
  document.querySelector<HTMLElement>(`[data-ask-ai-toggle="${toggle}"]`)?.focus();
}
