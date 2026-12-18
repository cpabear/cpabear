import React, { useState, type ReactNode } from "react";
import clsx from "clsx";
import Head from "@docusaurus/Head";
import { Highlighter } from "lucide-react";
import styles from "./styles.module.css";

// Sample documents styled like signed paper on letterhead. AuditReport renders
// an auditor's or accountant's report on the audit firm's letterhead;
// SampleLetter renders a letter (engagement letter, representation letter,
// confirmation request, and so on) on the firm's or the client's letterhead.
// Write the body in MDX as children, using ReportHeading for section headings,
// Changed to mark wording that differs from a base document, and Signature,
// Signatures, and FillIn for signature blocks and reply forms.

type Standard = "aicpa" | "pcaob";

const TITLES: Record<Standard, string> = {
  aicpa: "Independent Auditor's Report",
  pcaob: "Report of Independent Registered Public Accounting Firm",
};

const FIRM = "Honeycomb & Hollow LLP";
const FIRM_CITY = "Chicago, Illinois";

// A script face for signatures, loaded only on pages that render a sample
// document. The body uses the site's body font (Source Serif 4).
const FONT_STYLESHEET =
  "https://fonts.googleapis.com/css2?family=Mrs+Saint+Delafield&display=swap";

function HoneycombMark(): React.JSX.Element {
  return (
    <svg
      className={styles.firmMark}
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M16 2.5 27.7 9.25v13.5L16 29.5 4.3 22.75V9.25Z" />
      <path d="M16 9.5 21.6 12.75v6.5L16 22.5l-5.6-3.25v-6.5Z" />
    </svg>
  );
}

// A plain twin-peak mark for client letterheads, so a letter from the entity
// never looks like it came from the audit firm.
function PeaksMark(): React.JSX.Element {
  return (
    <svg
      className={styles.firmMark}
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M2.5 26.5 12 9.5l5.2 9.3" />
      <path d="M9.5 26.5 19.5 7.5l10 19Z" />
    </svg>
  );
}

function FontLink(): React.JSX.Element {
  return (
    <Head>
      <link rel="stylesheet" href={FONT_STYLESHEET} />
    </Head>
  );
}

function Toolbar({
  label,
  source,
  highlightable,
  highlight,
  onToggle,
}: {
  label: string;
  source?: string;
  highlightable: boolean;
  highlight: boolean;
  onToggle: () => void;
}): React.JSX.Element {
  return (
    <div className={styles.toolbar}>
      <span className={styles.toolbarLabel}>
        <span className={styles.sampleTag}>{label}</span>
        {source && <span className={styles.source}>{source}</span>}
      </span>
      {highlightable && (
        <button
          type="button"
          className={styles.highlightToggle}
          aria-pressed={highlight}
          onClick={onToggle}
        >
          <Highlighter size={14} aria-hidden="true" />
          Highlight changes
        </button>
      )}
    </div>
  );
}

/** Who a letter comes from, when it is not the audit firm. */
export interface Letterhead {
  /** Name of the entity, such as "Bear Co." */
  name: string;
  /** A short line under the name, such as "Outdoor gear". */
  tagline?: string;
  /** City and state, or a short address, shown on the right. */
  address?: string;
}

function LetterheadBlock({
  name,
  tagline,
  address,
  isFirm,
}: {
  name: string;
  tagline?: string;
  address?: string;
  /** True for an accounting firm (honeycomb mark), false for the entity. */
  isFirm: boolean;
}): React.JSX.Element {
  return (
    <header className={styles.letterhead}>
      <div className={styles.firmIdentity}>
        {isFirm ? <HoneycombMark /> : <PeaksMark />}
        <div>
          <div className={styles.firmName}>{name}</div>
          {tagline && <div className={styles.firmTagline}>{tagline}</div>}
        </div>
      </div>
      {address && <div className={styles.firmAddress}>{address}</div>}
    </header>
  );
}

interface AuditReportProps {
  /** "aicpa" for a nonissuer (GAAS, SSARS, or SSAE) report, "pcaob" for an issuer report. */
  standard: Standard;
  /**
   * The report title. Defaults to the auditor's report title for the
   * standard; set it for other reports, such as "Independent Accountant's
   * Review Report". Pass an empty string for a report with no title.
   */
  title?: string;
  /** The addressee line, such as "To the Board of Directors and Shareholders of Bear Co." */
  addressee?: ReactNode;
  /** Date of the report. */
  date: string;
  /** Year the firm began serving as auditor. Issuer reports only. */
  tenureSince?: string;
  /** Name of the audit firm, used on the letterhead and as the signature. */
  firm?: string;
  /** City and state from which the report is issued. */
  city?: string;
  /** Short note on where the wording comes from, shown above the report. */
  source?: string;
  /** Show the control that turns highlighting of changed wording on and off. */
  highlightable?: boolean;
  children: ReactNode;
}

export default function AuditReport({
  standard,
  title,
  addressee,
  date,
  tenureSince,
  firm = FIRM,
  city = FIRM_CITY,
  source,
  highlightable = false,
  children,
}: AuditReportProps): React.JSX.Element {
  const [highlight, setHighlight] = useState(true);
  const reportTitle = title ?? TITLES[standard];

  return (
    <div className={styles.frame}>
      <FontLink />
      <Toolbar
        label="Sample report"
        source={source}
        highlightable={highlightable}
        highlight={highlight}
        onToggle={() => setHighlight((on) => !on)}
      />

      <article
        className={clsx(styles.paper, highlight && styles.highlightOn)}
        aria-label={`Sample report: ${reportTitle || "accountant's report"}`}
      >
        <LetterheadBlock
          name={firm}
          tagline="Certified Public Accountants"
          address={city}
          isFirm
        />

        {reportTitle && <p className={styles.title}>{reportTitle}</p>}
        {addressee && <p className={styles.addressee}>{addressee}</p>}

        <div className={styles.body}>{children}</div>

        <footer className={styles.signatureBlock}>
          <p className={styles.signature}>{firm}</p>
          {standard === "pcaob" && tenureSince && (
            <p>We have served as the Company's auditor since {tenureSince}.</p>
          )}
          <p>{city}</p>
          <p>{date}</p>
        </footer>
      </article>
    </div>
  );
}

interface SampleLetterProps {
  /** "firm" for the audit firm's letterhead, or the entity the letter comes from. */
  from?: "firm" | Letterhead;
  /** Date at the top of the letter. */
  date: string;
  /** The inside address, one line per entry. */
  recipient?: string[];
  /** What the letter is, shown in the label above it, such as "Sample letter". */
  label?: string;
  /** Short note on where the wording comes from, shown above the letter. */
  source?: string;
  /** Show the control that turns highlighting of changed wording on and off. */
  highlightable?: boolean;
  children: ReactNode;
}

/**
 * A sample letter on letterhead. Put the salutation, body, and closing in the
 * children, with Signature (or Signatures for side-by-side signers) where the
 * letter is signed.
 */
export function SampleLetter({
  from = "firm",
  date,
  recipient,
  label = "Sample letter",
  source,
  highlightable = false,
  children,
}: SampleLetterProps): React.JSX.Element {
  const [highlight, setHighlight] = useState(true);
  const sender = from === "firm" ? FIRM : from.name;

  return (
    <div className={styles.frame}>
      <FontLink />
      <Toolbar
        label={label}
        source={source}
        highlightable={highlightable}
        highlight={highlight}
        onToggle={() => setHighlight((on) => !on)}
      />

      <article
        className={clsx(styles.paper, highlight && styles.highlightOn)}
        aria-label={`${label} from ${sender}`}
      >
        {from === "firm" ? (
          <LetterheadBlock
            name={FIRM}
            tagline="Certified Public Accountants"
            address={FIRM_CITY}
            isFirm
          />
        ) : (
          <LetterheadBlock
            name={from.name}
            tagline={from.tagline}
            address={from.address}
            isFirm={false}
          />
        )}

        <p className={styles.letterDate}>{date}</p>
        {recipient && recipient.length > 0 && (
          <address className={styles.recipient}>
            {recipient.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
        )}

        <div className={clsx(styles.body, styles.letterBody)}>{children}</div>
      </article>
    </div>
  );
}

/** A section heading inside a report or letter, such as "Basis for Opinion". */
export function ReportHeading({
  children,
  sub = false,
}: {
  children: ReactNode;
  /** A lower-level heading, such as the name of a critical audit matter. */
  sub?: boolean;
}): React.JSX.Element {
  return (
    <p className={clsx(styles.heading, sub && styles.subheading)}>
      {children}
    </p>
  );
}

/**
 * Marks wording that differs from the base document. Use it inline inside a
 * sentence, or with `block` around whole paragraphs.
 */
export function Changed({
  children,
  block = false,
}: {
  children: ReactNode;
  block?: boolean;
}): React.JSX.Element {
  if (block) {
    return <div className={styles.changedBlock}>{children}</div>;
  }
  return <mark className={styles.changed}>{children}</mark>;
}

/**
 * A signature in a letter: an optional closing ("Very truly yours,"), the
 * signature itself in a script face, and the printed name and title.
 */
export function Signature({
  closing,
  name,
  printed,
  title,
}: {
  closing?: string;
  /** The signed name, shown in a script face. */
  name: string;
  /** The printed name under the signature, when it differs from a firm name. */
  printed?: string;
  /** The signer's title, such as "Chief Executive Officer". */
  title?: string;
}): React.JSX.Element {
  return (
    <div className={styles.letterSignature}>
      {closing && <p className={styles.closing}>{closing}</p>}
      <p className={styles.signature}>{name}</p>
      {printed && <p>{printed}</p>}
      {title && <p>{title}</p>}
    </div>
  );
}

/** Two or more signatures side by side, such as a CEO and a CFO. */
export function Signatures({
  closing,
  children,
}: {
  closing?: string;
  children: ReactNode;
}): React.JSX.Element {
  return (
    <div className={styles.signatureGroup}>
      {closing && <p className={styles.closing}>{closing}</p>}
      <div className={styles.signatureRow}>{children}</div>
    </div>
  );
}

/** A labeled blank line to be filled in by hand, as on a reply form. */
export function FillIn({ label }: { label: string }): React.JSX.Element {
  return (
    <span className={styles.fillIn}>
      <span>{label}</span>
      <span className={styles.fillInLine} aria-hidden="true" />
    </span>
  );
}

/**
 * A detachable reply section at the foot of a letter, such as the response
 * part of a confirmation request, set off by a dashed rule.
 */
export function ReplyForm({ children }: { children: ReactNode }): React.JSX.Element {
  return <div className={styles.replyForm}>{children}</div>;
}
