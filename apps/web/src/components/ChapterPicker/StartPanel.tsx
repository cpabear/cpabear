import React, { type ReactNode } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { ListChecks, X, Zap, type LucideIcon } from "lucide-react";
import { BorderBeam } from "@site/src/components/magicui/border-beam";
import { withCodes } from "@site/src/components/SectionCode";
import styles from "./start.module.css";

// The two ways to start, together, each with what it opens over its own
// button: what the reader ticked, and Quick start, which needs nothing ticked.
// On a wide window they are a panel beside the chapters, which stays in view
// as the page scrolls and lists what is ticked. On a narrower one they are a
// bar along the foot of the window, one over the other on a phone, with the
// same in fewer words.
//
// One of the two buttons is the page's main one at a time, filled and with a
// light around its edge: Quick start until something is ticked, and the other
// from then on.

/** What a button says: what it does, and the things it opens, which the bar
 *  leaves to the words beside it. */
type Label = [text: string, noun: string];

/** As many lines as the panel has room for, in a short window too. */
const MOST = 6;

export default function StartPanel({
  quick,
  own,
}: {
  quick: {
    to: string;
    label: Label;
    /** What it opens, for the panel, and in fewer words for the bar. */
    detail: string;
    short: string;
  };
  own: {
    /** "Your own session". */
    title: string;
    icon: LucideIcon;
    /** What is ticked: by name, and a line for each. Null for nothing. */
    picked: { name: string; list: string[] } | null;
    /** How many questions or cards it opens, and in which order. */
    detail: string;
    /** What to do while nothing is ticked, for the panel and for the bar. */
    hint: string;
    shortHint: string;
    /** What it opens, or null while there is nothing to start. */
    to: string | null;
    label: Label;
    onClear: () => void;
    /** A setting over its button, in the panel alone. */
    setting?: ReactNode;
  };
}): React.JSX.Element {
  const { picked } = own;
  const shown = picked && picked.list.length > MOST ? MOST - 1 : MOST;
  const rest = (picked?.list.length ?? 0) - shown;
  return (
    <aside className={styles.panel} aria-label="Start">
      <section className={styles.way}>
        <div className={styles.text}>
          <div className={styles.head}>
            <Heading icon={ListChecks}>{own.title}</Heading>
            {picked ? (
              <button
                type="button"
                className={clsx("cpab-tap", styles.clear)}
                onClick={own.onClear}
                aria-label="Clear what is ticked"
              >
                <X size={16} aria-hidden />
                <span>Clear</span>
              </button>
            ) : null}
          </div>
          {picked ? (
            <ul className={styles.list}>
              {picked.list.slice(0, shown).map((line) => (
                <li key={line}>{withCodes(line)}</li>
              ))}
              {rest > 0 ? <li className={styles.rest}>and {rest} more</li> : null}
            </ul>
          ) : null}
          <p className={styles.detail} role="status">
            {picked ? (
              <>
                <span className={styles.name}>{withCodes(picked.name)}: </span>
                {own.detail}
              </>
            ) : (
              <Words long={own.hint} short={own.shortHint} />
            )}
          </p>
        </div>
        {own.setting}
        <Button to={own.to} icon={own.icon} label={own.label} main={own.to !== null} />
      </section>
      <section className={styles.way}>
        <div className={styles.text}>
          <Heading icon={Zap}>Quick start</Heading>
          <p className={styles.detail}>
            <Words long={quick.detail} short={quick.short} />
          </p>
        </div>
        <Button to={quick.to} icon={Zap} label={quick.label} main={picked === null} />
      </section>
    </aside>
  );
}

/** A setting with a switch. On the page it is for a narrow window, whose bar has
 *  no room for one. */
export function StartSetting({
  icon: Icon,
  label,
  onPage = false,
  children,
}: {
  icon: LucideIcon;
  label: string;
  onPage?: boolean;
  /** The switch. */
  children: ReactNode;
}): React.JSX.Element {
  return (
    <label className={clsx(styles.setting, onPage && styles.onPage)}>
      <Icon size={17} aria-hidden />
      {label}
      {children}
    </label>
  );
}

function Heading({ icon: Icon, children }: { icon: LucideIcon; children: string }) {
  return (
    <h2 className={styles.title}>
      <Icon size={18} aria-hidden />
      {children}
    </h2>
  );
}

/** The panel's words, and the bar's, of which the stylesheet shows one. */
function Words({ long, short }: { long: string; short: string }) {
  return (
    <>
      <span className={styles.long}>{withCodes(long)}</span>
      <span className={styles.short}>{withCodes(short)}</span>
    </>
  );
}

function Button({
  to,
  icon: Icon,
  label: [text, noun],
  main,
}: {
  to: string | null;
  icon: LucideIcon;
  label: Label;
  /** It is the page's main button for now. */
  main: boolean;
}) {
  const className = clsx(styles.button, main && styles.main);
  const label = (
    <>
      <Icon size={16} aria-hidden />
      <span>
        {text}
        {noun ? <span className={styles.noun}> {noun}</span> : null}
      </span>
    </>
  );
  return to === null ? (
    <span className={className} aria-disabled="true">
      {label}
    </span>
  ) : (
    <Link to={to} className={className}>
      {label}
      {main ? (
        <BorderBeam
          className={styles.beam}
          size={64}
          duration={5}
          borderWidth={2}
          colorFrom="transparent"
          colorTo="var(--cpab-highlight)"
        />
      ) : null}
    </Link>
  );
}
