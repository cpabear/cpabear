import type { ReactNode, RefObject } from "react";
import { Calculator, CircleQuestionMark, ListChecks, Settings, Sheet, X } from "lucide-react";

import ViewSwitch from "@site/src/components/Practice/ViewSwitch";
import SectionCode, { withCodes } from "@site/src/components/SectionCode";
import styles from "./Bar.module.css";

interface ToolProps {
  label: string;
  icon: ReactNode;
  pressed: boolean;
  onClick: () => void;
}

interface BarProps {
  title: string;
  /** Each tool, or null for one that a phone has no room for. */
  tools: { calculator: ToolState; spreadsheet: ToolState | null; overview: ToolState; help: ToolState };
  settings: { open: boolean; onOpen: () => void; gear: RefObject<HTMLButtonElement | null> };
  /** Leaves for the same questions in the study view. */
  onSwitchView: () => void;
  onClose: () => void;
}

type ToolState = Pick<ToolProps, "pressed" | "onClick">;

function Tool({ label, icon, pressed, onClick }: ToolProps) {
  return (
    <button type="button" className={styles.tool} aria-pressed={pressed} onClick={onClick}>
      {icon}
      {label}
    </button>
  );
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
        <Tool label="Calculator" icon={<Calculator aria-hidden />} {...tools.calculator} />
        {tools.spreadsheet && (
          <Tool label="Spreadsheet" icon={<Sheet aria-hidden />} {...tools.spreadsheet} />
        )}
        <Tool label="Overview" icon={<ListChecks aria-hidden />} {...tools.overview} />
        <Tool label="Help" icon={<CircleQuestionMark aria-hidden />} {...tools.help} />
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
