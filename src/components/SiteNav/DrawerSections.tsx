import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { EXAM_SECTIONS } from "@site/src/components/sections";
import { SECTION_KINDS, useCurrentSection } from "./kinds";
import styles from "./drawer.module.css";

/**
 * The six exam sections in the phone drawer, in place of the navbar's three
 * menus, which its stylesheet hides there: the textbook as six book covers in
 * the sections' colors, then practice and flashcards as six ruled index cards
 * each. This item, `custom-drawerSections` in docusaurus.config.ts, shows
 * only in the drawer.
 */
type Props = { mobile?: boolean; onClick?: () => void };

export default function DrawerSectionsNavbarItem({ mobile = false, onClick }: Props): React.JSX.Element | null {
  const current = useCurrentSection();
  if (!mobile) return null;
  return (
    <li className={clsx("menu__list-item", styles.drawerSections)}>
      {SECTION_KINDS.map(({ id: kind, label }) => (
        <React.Fragment key={kind}>
          <p className={styles.label}>{label}</p>
          <ul className={styles.shelf}>
            {EXAM_SECTIONS.map(({ id, code, name, icon: Icon, [kind]: to }) => (
              <li key={id}>
                <Link
                  to={to}
                  onClick={onClick}
                  aria-current={current.section === id && current.kind === kind ? "page" : undefined}
                  // Named in full for screen readers, since it shows the code alone.
                  aria-label={`${name} (${code}), ${kind}`}
                  className={kind === "textbook" ? styles.book : styles.card}
                  data-section={id}
                >
                  {kind === "textbook" ? <Icon className={styles.bookIcon} aria-hidden /> : null}
                  <span className={styles.code}>{code}</span>
                </Link>
              </li>
            ))}
          </ul>
        </React.Fragment>
      ))}
    </li>
  );
}
