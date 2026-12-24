import type { ReactNode } from "react";

import { ASK_AI_NAME, toggleAskAI, useAskAI } from "@site/src/components/AskAI/store";
import { AskIcon, CalculatorIcon, ClockFace, HelpIcon, OverviewIcon, SpreadsheetIcon } from "../icons";

interface ToolbarProps {
  secondsRemaining: number;
  calculatorOpen: boolean;
  /** False on a phone, which has no room for it. */
  hasSpreadsheet: boolean;
  spreadsheetOpen: boolean;
  overviewOpen: boolean;
  helpOpen: boolean;
  onToggleCalculator: () => void;
  onToggleSpreadsheet: () => void;
  onOpenOverview: () => void;
  onToggleHelp: () => void;
}

/** The countdown shows hours and minutes, never seconds. */
function clockParts(seconds: number) {
  const minutes = Math.floor(Math.max(seconds, 0) / 60);
  return { hours: Math.floor(minutes / 60), minutes: String(minutes % 60).padStart(2, "0") };
}

function Tool(props: {
  "aria-controls"?: string;
  "data-ask-ai-toggle"?: string;
  name: "calculator" | "spreadsheet" | "overview" | "help" | "ask";
  label: string;
  icon: ReactNode;
  pressed?: boolean;
  onClick?: () => void;
}) {
  const { name, label, icon, pressed, onClick, ...rest } = props;
  return (
    <button
      type="button"
      className={`exam-tool exam-tool--${name}`}
      aria-pressed={pressed}
      onClick={onClick}
      {...rest}
    >
      {icon}
      <span className="exam-tool__label">{label}</span>
    </button>
  );
}

/**
 * Ask AI, which is not the exam's. It stands apart from the exam's tools, at
 * the right end of the toolbar, so they stay where the exam has them. On a
 * phone it is the last of the row.
 */
function AskTool() {
  const { open } = useAskAI();
  return (
    <div className="exam-tools exam-tools--ask" data-ask-ai-control="">
      <Tool
        name="ask"
        label={ASK_AI_NAME}
        icon={<AskIcon />}
        pressed={open}
        onClick={toggleAskAI}
        aria-controls="ask-ai-panel"
        data-ask-ai-toggle="exam"
      />
    </div>
  );
}

export function Toolbar(props: ToolbarProps) {
  const { hours, minutes } = clockParts(props.secondsRemaining);
  return (
    <div className="exam-toolbar">
      <div
        className="exam-timer"
        role="timer"
        aria-label={`Exam time remaining: ${hours} hours ${Number(minutes)} minutes`}
      >
        <ClockFace className="exam-timer__face" />
        <span className="exam-timer__digits" aria-hidden="true">
          {hours}
          <span className="exam-timer__colon">:</span>
          {minutes}
        </span>
        <span className="exam-timer__label" aria-hidden="true">
          Exam Time Remaining
        </span>
      </div>

      <div className="exam-tools">
        <Tool
          name="calculator"
          label="Calc."
          icon={<CalculatorIcon />}
          pressed={props.calculatorOpen}
          onClick={props.onToggleCalculator}
        />
        {props.hasSpreadsheet && (
          <Tool
            name="spreadsheet"
            label="Spreadsheet"
            icon={<SpreadsheetIcon />}
            pressed={props.spreadsheetOpen}
            onClick={props.onToggleSpreadsheet}
          />
        )}
        <Tool
          name="overview"
          label="Overview"
          icon={<OverviewIcon />}
          pressed={props.overviewOpen}
          onClick={props.onOpenOverview}
        />
        <Tool
          name="help"
          label="Help"
          icon={<HelpIcon />}
          pressed={props.helpOpen}
          onClick={props.onToggleHelp}
        />
      </div>

      <AskTool />
    </div>
  );
}
