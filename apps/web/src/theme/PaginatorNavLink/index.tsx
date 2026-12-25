import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import type { Props } from "@theme/PaginatorNavLink";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { withCodes } from "@site/src/components/SectionCode";
import styles from "./styles.module.css";

// Swizzled (ejected) Previous and Next links at the bottom of each page. It
// adds lucide chevrons before "Previous" and after "Next", which replace
// Infima's << and >> (turned off in src/css/custom.css, where the rest of the
// pagination styles live).
export default function PaginatorNavLink(props: Props): React.JSX.Element {
  const { permalink, title, subLabel, isNext } = props;
  const Chevron = isNext ? ChevronRight : ChevronLeft;
  const chevron = (
    <Chevron
      size="1em"
      aria-hidden="true"
      className={clsx(styles.chevron, isNext ? styles.next : styles.prev)}
    />
  );
  return (
    <Link
      className={clsx(
        "pagination-nav__link",
        isNext ? "pagination-nav__link--next" : "pagination-nav__link--prev",
      )}
      to={permalink}
    >
      {subLabel && (
        <div className="pagination-nav__sublabel">
          {!isNext && chevron}
          {subLabel}
          {isNext && chevron}
        </div>
      )}
      <div className="pagination-nav__label">{typeof title === "string" ? withCodes(title) : title}</div>
    </Link>
  );
}
