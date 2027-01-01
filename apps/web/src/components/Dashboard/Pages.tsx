import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { styles } from "./shared";
import { rowsOf } from "./Skeletons";
import css from "./pages.module.css";

// Links to the pages of a long list, for a list whose address says which page
// it is on: the slides of the videos, and the book's figures.

/** The pages to give links to: the first, the last, and those around this one,
 *  always as many, so that the links stay where they are. A 0 is a gap. */
function pageLinks(page: number, pages: number): number[] {
  if (pages <= 7) return rowsOf(pages).map((n) => n + 1);
  const from = Math.min(Math.max(page - 1, 3), pages - 4);
  if (page <= 4) return [1, 2, 3, 4, 5, 0, pages];
  if (page >= pages - 3) return [1, 0, ...rowsOf(5).map((n) => pages - 4 + n)];
  return [1, 0, from, from + 1, from + 2, 0, pages];
}

export default function Pages({
  page,
  pages,
  label,
  url,
}: {
  /** From 1. */
  page: number;
  pages: number;
  label: string;
  url: (page: number) => string;
}): React.JSX.Element | null {
  if (pages <= 1) return null;
  const step = (to: number, children: React.ReactNode) =>
    to >= 1 && to <= pages ? (
      <Link to={url(to)} className={clsx(styles.textButton, "cpab-tap")}>
        {children}
      </Link>
    ) : (
      <span className={clsx(styles.textButton, css.pageOff)} aria-hidden>
        {children}
      </span>
    );
  return (
    <nav className={css.pages} aria-label={label}>
      {step(
        page - 1,
        <>
          <ChevronLeft size={15} aria-hidden />
          Previous
        </>,
      )}
      <span className={css.pageOf}>
        Page {page} of {pages}
      </span>
      <ol className={clsx(styles.list, css.pageLinks)}>
        {pageLinks(page, pages).map((n, i) => (
          <li key={n || `gap ${i}`}>
            {n ? (
              <Link
                to={url(n)}
                className={clsx(styles.textButton, css.page)}
                aria-label={`Page ${n}`}
                aria-current={n === page ? "page" : undefined}
              >
                {n}
              </Link>
            ) : (
              <span className={css.page} aria-hidden>
                ...
              </span>
            )}
          </li>
        ))}
      </ol>
      {step(
        page + 1,
        <>
          Next
          <ChevronRight size={15} aria-hidden />
        </>,
      )}
    </nav>
  );
}
