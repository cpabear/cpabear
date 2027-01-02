import React, { type ReactNode } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { ListChecks, X, Zap, type LucideIcon } from "lucide-react";
import { BorderBeam } from "@site/src/components/magicui/border-beam";
import { withCodes } from "@site/src/components/SectionCode";
import styles from "./start.module.css";

// The two ways to start, together, each with its own button: Quick start, which
// needs nothing ticked, and what the reader ticked. On a wide window they are a
// panel beside the chapters, which stays in view as the page scrolls, says what
// each opens, and lists what is ticked. The list comes last, so the buttons stay
// where they are as it grows. On a narrower window they are a bar along its
// foot, one over the other on a phone, with their names and buttons alone.
//
// One of the two buttons is the page's main one at a time, filled and with a
// light around its edge: Quick start until something is ticked, and the other
// from then on.

/** What a button says, in the panel and in the bar. */
type Label = { panel: string; bar: string };

/** As many lines as the panel has room for, in a short window too. */
const MOST = 6;

export default function StartPanel({
  quick,
  own,
}: {
  quick: {
    to: string;
    label: Label;
    /** What it opens. */
    detail: string;
  };
  own: {
    /** "Your own session". */
    title: string;
    icon: LucideIcon;
    /** What is ticked: by name, and a line for each. Null for nothing. */
    picked: { name: string; list: string[] } | null;
    /** How many questions or cards it opens, and in which order. */
    detail: string;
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
        <div>
          <Heading icon={Zap}>Quick start</Heading>
          <p className={styles.detail}>{withCodes(quick.detail)}</p>
        </div>
        <Button to={quick.to} icon={Zap} label={quick.label} main={picked === null} />
      </section>
      <div className={styles.or} aria-hidden>
        or
      </div>
      <section className={styles.way}>
        <div>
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
          <p className={styles.detail} role="status">
            {picked ? (
              <>
                <span className={styles.name}>{withCodes(picked.name)}: </span>
                {own.detail}
              </>
            ) : (
              "Select chapters in the list."
            )}
          </p>
        </div>
        {own.setting}
        <Button to={own.to} icon={own.icon} label={own.label} main={own.to !== null} />
        {picked ? (
          <ul className={styles.list}>
            {picked.list.slice(0, shown).map((line) => (
              <li key={line}>{withCodes(line)}</li>
            ))}
            {rest > 0 ? <li className={styles.rest}>and {rest} more</li> : null}
          </ul>
        ) : null}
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

function Button({
  to,
  icon: Icon,
  label,
  main,
}: {
  to: string | null;
  icon: LucideIcon;
  label: Label;
  /** It is the page's main button for now. */
  main: boolean;
}) {
  const className = clsx(styles.button, main && styles.main);
  const content = (
    <>
      <Icon size={16} aria-hidden />
      <span className={styles.inPanel}>{label.panel}</span>
      <span className={styles.inBar}>{label.bar}</span>
    </>
  );
  return to === null ? (
    <span className={className} aria-disabled="true">
      {content}
    </span>
  ) : (
    <Link to={to} className={className}>
      {content}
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
