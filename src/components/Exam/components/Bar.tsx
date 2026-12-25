import type { RefObject } from "react";
import { Settings, X } from "lucide-react";

import type { ExamTool } from "@site/src/components/Practice/settings";
import ViewSwitch from "@site/src/components/Practice/ViewSwitch";
import SectionCode, { withCodes } from "@site/src/components/SectionCode";
import styles from "./Bar.module.css";
import { TOOLS } from "./tools";

interface ToolState {
  pressed: boolean;
  onClick: () => void;
}

interface BarProps {
  title: string;
  /** Each tool, or null for one that the reader has hidden, or a phone has no room for. */
  tools: Record<ExamTool, ToolState | null>;
  settings: { open: boolean; onOpen: () => void; gear: RefObject<HTMLButtonElement | null> };
  /** Leaves for the same questions in the study view. */
  onSwitchView: () => void;
  onClose: () => void;
}

/** "FAR: Inventory" as "FAR Inventory", with the code in its own typeface. */
function Title({ children }: { children: string }) {
  const [, code, name] = /^([A-Z]{3}): (.+)$/.exec(children) ?? [];
  return (
    <h1 className={styles.title} title={children}>
      {code ? (
        <>
          <SectionCode>{code}</SectionCode> {name}
        </>
      ) : (
        withCodes(children)
      )}
    </h1>
  );
}

/**
 * The one bar at the top of the exam view, in the book's look: the way out and
 * the test's title, the exam's tools, the settings, and the switch to the study
 * view. It spans the window, and the exam and the Ask AI panel share the room
 * under it.
 */
export function Bar({ title, tools, settings, onSwitchView, onClose }: BarProps) {
  return (
    <header className={styles.bar}>
      <div className={styles.lead}>
        <button
          type="button"
          className={styles.round}
          aria-label="Close practice test"
          title="Close practice test"
          onClick={onClose}
        >
          <X aria-hidden />
        </button>
        <Title>{title}</Title>
      </div>
      <div className={styles.tools}>
        {TOOLS.map(({ id, name, Icon }) => {
          const tool = tools[id];
          return (
            tool && (
              <button
                key={id}
                type="button"
                className={styles.tool}
                aria-pressed={tool.pressed}
                onClick={tool.onClick}
              >
                <Icon aria-hidden />
                {name}
              </button>
            )
          );
        })}
      </div>
      <div className={styles.end}>
        <button
          ref={settings.gear}
          type="button"
          className={styles.round}
          aria-label="Settings"
          title="Settings"
          aria-haspopup="dialog"
          aria-expanded={settings.open}
          onClick={settings.onOpen}
        >
          <Settings aria-hidden />
        </button>
        <ViewSwitch view="exam" onSwitch={onSwitchView} />
      </div>
    </header>
  );
}
