import type { RefObject } from "react";
import { Settings } from "lucide-react";

import { withCodes } from "@site/src/components/SectionCode";
import { PinIcon } from "../icons";

interface HeaderRibbonProps {
  title: string;
  /** What the reader can do with the test. None in a preview, which has nowhere to go. */
  actions: RibbonActions | null;
}

interface RibbonActions {
  settings: { open: boolean; onOpen: () => void; gear: RefObject<HTMLButtonElement | null> };
  /** Leaves for the same questions in the book's own design. */
  onSwitchView: () => void;
  onClose: () => void;
}

export function HeaderRibbon({ title, actions }: HeaderRibbonProps) {
  return (
    <header className="exam-ribbon">
      <div className="exam-ribbon__title" title={title}>
        {withCodes(title)}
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
      {actions && (
        <div className="exam-ribbon__actions">
          <button
            ref={actions.settings.gear}
            type="button"
            className="exam-ribbon__settings"
            aria-label="Settings"
            title="Settings"
            aria-haspopup="dialog"
            aria-expanded={actions.settings.open}
            onClick={actions.settings.onOpen}
          >
            <Settings aria-hidden />
          </button>
          <button type="button" className="exam-ribbon__view" onClick={actions.onSwitchView}>
            Study View
          </button>
          <button type="button" className="exam-ribbon__close" onClick={actions.onClose}>
            Close<span className="exam-ribbon__more"> Practice Test</span>
          </button>
        </div>
      )}
    </header>
  );
}
