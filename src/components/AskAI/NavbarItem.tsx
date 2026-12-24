import React from "react";
import clsx from "clsx";
import { Sparkles } from "lucide-react";
import { useIsBookPage } from "@site/src/components/activeDoc";
import { ASK_AI_NAME, toggleAskAI, useAskAI } from "./store";
import { useScrollEventsForHold } from "./keepPlace";
import PanelIcon from "./PanelIcon";
import styles from "./buttons.module.css";

/**
 * Navbar item registered as `custom-askAi` in
 * src/theme/NavbarItem/ComponentTypes.tsx: a round button at the right end of
 * the navbar, after search, that opens and closes the Ask AI panel. While the
 * panel is open its icon has its bar on the side where the panel sits, and it
 * closes the panel. On phones, which have no launcher, the closed panel's
 * icon is the launcher's sparkles instead. The corner toggle (Toggle.tsx) stands
 * in for it while the navbar is scrolled away. Like the settings button, it
 * is left out of the mobile drawer, and from pages outside the book, such as
 * the home page, where Ask AI has nothing to read.
 */
export default function AskAINavbarItem({
  mobile = false,
}: {
  mobile?: boolean;
}): React.JSX.Element | null {
  const { open } = useAskAI();
  const onBookPage = useIsBookPage();
  // Opening and closing the panel holds the reader's place in the chapter,
  // which needs the page layout's scroll controller (keepPlace.ts).
  useScrollEventsForHold();
  if (mobile || !onBookPage) return null;
  const label = open ? `Close ${ASK_AI_NAME}` : ASK_AI_NAME;
  return (
    <div className={styles.navWrapper} data-ask-ai-control="">
      <button
        type="button"
        className={clsx("clean-btn", "cpab-tap", styles.navToggle)}
        aria-label={label}
        title={label}
        aria-expanded={open}
        aria-controls="ask-ai-panel"
        data-ask-ai-toggle="navbar"
        onClick={toggleAskAI}
      >
        {open ? (
          <PanelIcon open />
        ) : (
          <>
            <PanelIcon open={false} className={styles.wideIcon} />
            <Sparkles size={20} strokeWidth={1.8} className={styles.phoneIcon} aria-hidden />
          </>
        )}
      </button>
    </div>
  );
}
