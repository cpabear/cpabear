import React from "react";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import {
  useDoc,
  useDocsSidebar,
  useSidebarBreadcrumbs,
} from "@docusaurus/plugin-content-docs/client";
import { LibraryBig } from "lucide-react";
import { withCodes } from "@site/src/components/SectionCode";
import { placeOf } from "@site/src/components/seo";
import styles from "./styles.module.css";

// Swizzled (ejected) home breadcrumb. It shows lucide's library-big icon (a
// shelf of books) instead of the default house, which leads to the six sections
// of the textbook (/textbooks), or on a practice set to those of the practice
// pages (/practice), rather than to the home page. It also adds the exam section
// (FAR, AUD, REG, BAR, ISC, TCP) as a second crumb, so a chapter reads
// "FAR > Special Topics and Transactions > Revenue Recognition (ASC 606)".
// The section comes from the first item of the page's sidebar, which is the
// section's index page in sidebars.ts. That page's sidebar label spells out
// the name, as in "Financial Accounting and Reporting (FAR)", so the crumb
// shows only the abbreviation in parentheses. Docusaurus renders the rest of
// the breadcrumbs as usual.

// "Financial Accounting and Reporting (FAR)" becomes "FAR". A label without a
// trailing abbreviation is shown as it is.
function shortLabel(label: string): string {
  return /\(([^()]+)\)\s*$/.exec(label)?.[1] ?? label;
}

function useSectionCrumb(): { label: string; href: string } | null {
  const sidebar = useDocsSidebar();
  const breadcrumbs = useSidebarBreadcrumbs();
  const first = sidebar?.items[0];
  if (!first || first.type !== "link") return null;
  // On the section's own index page, the section is already the current crumb.
  if (breadcrumbs?.[0]?.href === first.href) return null;
  return { label: shortLabel(first.label), href: first.href };
}

export default function HomeBreadcrumbItem(): React.JSX.Element {
  const { practice } = placeOf(useDoc().metadata.permalink);
  const indexHref = useBaseUrl(practice ? "/practice" : "/textbooks");
  const section = useSectionCrumb();
  return (
    <>
      <li className="breadcrumbs__item">
        <Link
          aria-label={practice ? "Practice" : "Textbooks"}
          className="breadcrumbs__link"
          href={indexHref}
        >
          <LibraryBig
            size="0.95rem"
            strokeWidth={1.8}
            aria-hidden="true"
            className={styles.icon}
          />
        </Link>
      </li>
      {section && (
        <li className="breadcrumbs__item">
          <Link className="breadcrumbs__link" href={section.href}>
            {withCodes(section.label)}
          </Link>
        </li>
      )}
    </>
  );
}
