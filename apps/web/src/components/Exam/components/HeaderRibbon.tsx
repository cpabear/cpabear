import type { RefObject } from "react";
import Link from "@docusaurus/Link";
import { ExternalLink, House, Settings, X } from "lucide-react";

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

const BUTTON = "exam-ribbon__button cpab-tap";
const ICON_BUTTON = `${BUTTON} exam-ribbon__button--icon`;

export function HeaderRibbon({ title, actions }: HeaderRibbonProps) {
  const preview = "practice" in actions;
  return (
    <header className="exam-ribbon">
      {/* A preview is on the home page already. */}
      {!preview && (
        <Link className={ICON_BUTTON} to="/" aria-label="CPA Bear home" title="Home">
          <House aria-hidden />
        </Link>
      )}
      <div className="exam-ribbon__title" title={title}>
        {withCodes(title)}
      </div>
      <div className="exam-ribbon__actions">
        {preview ? (
          <Link className={BUTTON} to={actions.practice} target="_blank">
            Open in practice
            <span className="exam-sr-only"> (in a new tab)</span>
            <ExternalLink aria-hidden />
          </Link>
        ) : (
          <>
            <button
              ref={actions.settings.gear}
              type="button"
              className={ICON_BUTTON}
              aria-label="Settings"
              title="Settings"
              aria-haspopup="dialog"
              aria-expanded={actions.settings.open}
              onClick={actions.settings.onOpen}
            >
              <Settings aria-hidden />
            </button>
            <button type="button" className={BUTTON} onClick={actions.onClose}>
              <span>
                Close<span className="exam-ribbon__more"> practice test</span>
              </span>
              <X aria-hidden />
            </button>
          </>
        )}
      </div>
    </header>
  );
}
