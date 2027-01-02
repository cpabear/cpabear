import React, { type ReactNode } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import styles from "./shelf.module.css";

/** One thing on a shelf: a picture that leads somewhere (a book, a clipboard,
 *  a stack of cards), over its name and what it holds. It is a list item, and
 *  the picture takes its whole width. */
export default function ShelfItem({
  to,
  picture,
  name,
  named = false,
  detail = [],
}: {
  to: string;
  /** As wide as the item. Its sizes are in em, a twelfth of that width. */
  picture: ReactNode;
  name: string;
  /** Shows the name under the picture at any size. Otherwise it is there only
   *  where the picture is too small to have the name on it. */
  named?: boolean;
  /** What it holds, a line for each: "39 chapters". */
  detail?: string[];
}): React.JSX.Element {
  return (
    <li className={styles.item}>
      <Link to={to} className={styles.link}>
        <span className={styles.picture}>{picture}</span>
        <span className={clsx(styles.caption, named && styles.named)}>{name}</span>
        {detail.length ? (
          <span className={styles.detail}>
            {detail.map((line) => (
              <span key={line}>{line} </span>
            ))}
          </span>
        ) : null}
      </Link>
    </li>
  );
}
