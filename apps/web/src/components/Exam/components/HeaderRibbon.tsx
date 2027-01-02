import { useEffect, useState, type RefObject } from "react";
import Link from "@docusaurus/Link";
import { Check, ExternalLink, House, Link2, Settings, X } from "lucide-react";
import { questionUrl } from "@cpabear/core/practice/session";

interface HeaderRibbonProps {
  title: string;
  /** What the reader can do with the test; or, in a preview, where it is in practice. */
  actions: RibbonActions | { practice: string };
}

interface RibbonActions {
  /** The ID of the question on the screen, to copy a link to it. */
  questionId: string;
  settings: { open: boolean; onOpen: () => void; gear: RefObject<HTMLButtonElement | null> };
  onClose: () => void;
}

const BUTTON = "exam-ribbon__button cpab-tap";
const ICON_BUTTON = `${BUTTON} exam-ribbon__button--icon`;

/** Copies the address that opens one question alone. */
function CopyLink({ questionId }: { questionId: string }) {
  const [copied, setCopied] = useState<"yes" | "failed" | null>(null);
  useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setCopied(null), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin + questionUrl(questionId));
      setCopied("yes");
    } catch {
      setCopied("failed");
    }
  };
  const said = copied === "yes" ? "Link copied" : copied === "failed" ? "Could not copy" : null;
  return (
    <>
      <span className="exam-ribbon__said" role="status">
        {said}
      </span>
      <button
        type="button"
        className={ICON_BUTTON}
        aria-label="Copy a link to this question"
        title="Copy a link to this question"
        onClick={copy}
      >
        {copied === "yes" ? <Check aria-hidden /> : <Link2 aria-hidden />}
      </button>
    </>
  );
}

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
        {title}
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
            <CopyLink key={actions.questionId} questionId={actions.questionId} />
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
