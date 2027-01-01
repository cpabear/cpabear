import type { ReactNode } from "react";

import { ASK_AI_NAME, toggleAskAI, useAskAI } from "@site/src/components/AskAI/store";
import { AskIcon, CalculatorIcon, HelpIcon, OverviewIcon, SpreadsheetIcon } from "../icons";

interface ToolbarProps {
  timer: ReactNode;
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
  /** False in a preview, whose page has no Ask AI. */
  hasAskAi: boolean;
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
  return (
    <div className="exam-toolbar">
      {props.timer}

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

      {props.hasAskAi && <AskTool />}
    </div>
  );
}
