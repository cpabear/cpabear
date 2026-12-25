import type { RefObject } from "react";
import { Settings } from "lucide-react";

import { withCodes } from "@site/src/components/SectionCode";
import { PinIcon } from "../icons";

interface HeaderRibbonProps {
  title: string;
  settings: { open: boolean; onOpen: () => void; gear: RefObject<HTMLButtonElement | null> };
  /** Leaves for the same questions in the book's own design. */
  onSwitchView: () => void;
  onClose: () => void;
}

export function HeaderRibbon(props: HeaderRibbonProps) {
  return (
    <header className="exam-ribbon">
      <div className="exam-ribbon__title" title={props.title}>
        {withCodes(props.title)}
      </div>
      {/* The exam has a tab for each testlet; a practice set is one. */}
      <div className="exam-ribbon__testlets">
        <div className="exam-ribbon__testlet exam-ribbon__testlet--active">
          <span className="exam-ribbon__icon">
            <PinIcon />
          </span>
          Testlet 1
        </div>
      </div>
      <div className="exam-ribbon__actions">
        <button
          ref={props.settings.gear}
          type="button"
          className="exam-ribbon__settings"
          aria-label="Settings"
          title="Settings"
          aria-haspopup="dialog"
          aria-expanded={props.settings.open}
          onClick={props.settings.onOpen}
        >
          <Settings aria-hidden />
        </button>
        <button type="button" className="exam-ribbon__view" onClick={props.onSwitchView}>
          Study View
        </button>
        <button type="button" className="exam-ribbon__close" onClick={props.onClose}>
          Close<span className="exam-ribbon__more"> Practice Test</span>
        </button>
      </div>
    </header>
  );
}
