import type { RefObject } from "react";
import Link from "@docusaurus/Link";
import { Settings } from "lucide-react";

import { withCodes } from "@site/src/components/SectionCode";

interface HeaderRibbonProps {
  title: string;
  /** What the reader can do with the test; or, in a preview, where it is in practice. */
  actions: RibbonActions | { practice: string };
}

interface RibbonActions {
  settings: { open: boolean; onOpen: () => void; gear: RefObject<HTMLButtonElement | null> };
  onClose: () => void;
}

export function HeaderRibbon({ title, actions }: HeaderRibbonProps) {
  return (
    <header className="exam-ribbon">
      <div className="exam-ribbon__title" title={title}>
        {withCodes(title)}
      </div>
      <div className="exam-ribbon__actions">
        {"practice" in actions ? (
          <Link className="exam-ribbon__open" to={actions.practice}>
            Open in practice
          </Link>
        ) : (
          <>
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
            <button type="button" className="exam-ribbon__close" onClick={actions.onClose}>
              Close<span className="exam-ribbon__more"> practice test</span>
            </button>
          </>
        )}
      </div>
    </header>
  );
}
