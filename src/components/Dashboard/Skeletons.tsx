import React, { type ReactNode } from "react";
import clsx from "clsx";
import { styles } from "./shared";

// What the account and admin pages show while they load: the page as it will
// be, with a quiet gray bar in place of each piece of data. They are laid out
// with the same classes as the real rows, so nothing moves when the data
// arrives. A page's heading and its labels are known from the start, so those
// show as themselves.

/** A bar in place of a word or a number, in a line of the text around it, or,
 *  with a height, in place of a button, a field, or a picture. */
export function Bone({
  width,
  height,
  round = false,
}: {
  width: string;
  height?: string;
  round?: boolean;
}): React.JSX.Element {
  const bar = (
    <span className={styles.bone} data-round={round ? "" : undefined} style={{ width, height }} />
  );
  // On its own in a flex row, a bar would be only as tall as itself: the span
  // around it is the line of text.
  return height ? bar : <span>{bar}</span>;
}

/** Bars, which fade in and out together. A screen reader gets only the label,
 *  which one skeleton on a page has. */
export function Skeleton({
  label,
  className,
  children,
}: {
  label?: string;
  className?: string;
  children: ReactNode;
}): React.JSX.Element {
  return (
    <div role={label ? "status" : undefined} className={className}>
      {label ? <span className={styles.srOnly}>{label}</span> : null}
      <div className={styles.skeleton} aria-hidden>
        {children}
      </div>
    </div>
  );
}

/** A different width for each row, so a list does not look ruled. */
export const vary = (row: number, ...widths: string[]): string => widths[row % widths.length];

export const rowsOf = (count: number): number[] => Array.from({ length: count }, (_, i) => i);

/** A reader: their picture, name, and email. */
export function WhoBones({ row }: { row: number }): React.JSX.Element {
  return (
    <span className={styles.who}>
      <Bone width="2rem" height="2rem" round />
      <span className={styles.whoText}>
        <span className={styles.whoName}>
          <Bone width={vary(row, "7rem", "5.5rem", "8rem")} />
        </span>
        <span className={styles.whoEmail}>
          <Bone width={vary(row, "10rem", "11.5rem", "9rem")} />
        </span>
      </span>
    </span>
  );
}

/** The search box over a list, as tall as the real one. */
export function SearchBones(): React.JSX.Element {
  return (
    <div className={styles.toolbar}>
      <span className={styles.search}>
        <Bone width="100%" height="2.125rem" />
      </span>
    </div>
  );
}

/** A row of tabs. */
export function TabBones({ widths }: { widths: string[] }): React.JSX.Element {
  return (
    <div className={styles.tabs}>
      {widths.map((width, i) => (
        <span key={i} className={styles.tab}>
          <Bone width={width} />
        </span>
      ))}
    </div>
  );
}

/** A history: a day, then its entries. */
export function EntryBones({
  label,
  rows = 8,
  who = false,
}: {
  label: string;
  rows?: number;
  /** For a list of several readers', whose entries name them. */
  who?: boolean;
}): React.JSX.Element {
  return (
    <Skeleton label={label} className={styles.spaced}>
      <h2 className={styles.dayTitle}>
        <Bone width="4rem" />
      </h2>
      <div className={styles.list}>
        {rowsOf(rows).map((row) => (
          <div key={row} className={styles.entry}>
            <span className={styles.entryTime}>
              <Bone width="3.25rem" />
            </span>
            <span className={styles.entryText}>
              <span className={styles.entryTitle}>
                <Bone width={vary(row, "13rem", "9rem", "16rem", "11rem")} />
              </span>
              <span className={styles.entryMeta}>
                {who ? <Bone width={vary(row, "6rem", "7.5rem", "5rem")} /> : null}
                <Bone width="2rem" />
                <Bone width={vary(row, "8rem", "10rem", "6.5rem")} />
              </span>
            </span>
            <span />
          </div>
        ))}
      </div>
    </Skeleton>
  );
}

/** Readers in a table on desktop, under its real headings, and in a list on
 *  phones. */
export function ReaderBones({
  label,
  head,
  cells,
  rows = 8,
  actions = false,
}: {
  label: string;
  /** The table's own heading row. */
  head: ReactNode;
  /** The cells after the reader's, one row's worth. */
  cells: (row: number) => ReactNode;
  rows?: number;
  /** Whether a row on a phone ends with buttons. */
  actions?: boolean;
}): React.JSX.Element {
  return (
    <Skeleton label={label}>
      <div className={clsx(styles.tableWrap, styles.desktopOnly)}>
        <table className={styles.table}>
          {head}
          <tbody>
            {rowsOf(rows).map((row) => (
              <tr key={row}>
                <td>
                  <WhoBones row={row} />
                </td>
                {cells(row)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={clsx(styles.phoneList, styles.phoneOnly)}>
        {rowsOf(Math.min(rows, 6)).map((row) => (
          <div key={row} className={styles.phoneRow}>
            <WhoBones row={row} />
            <span className={styles.phoneMeta}>
              <Bone width="4rem" />
              <Bone width={vary(row, "7rem", "6rem")} />
              <Bone width="5rem" />
              <Bone width={vary(row, "5rem", "8rem")} />
            </span>
            {actions ? (
              <span className={styles.actions}>
                <Bone width="5.5rem" />
                <Bone width="2.5rem" />
                <Bone width="4rem" />
                <Bone width="5rem" />
              </span>
            ) : null}
          </div>
        ))}
      </div>
    </Skeleton>
  );
}
