import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { examSection } from "@site/src/components/sections";
import { useCurrentSection, type SectionKind } from "./kinds";
import styles from "./styles.module.css";

// One exam section in the navbar's Textbook, Practice, or Flashcards menu,
// registered as `custom-sectionLink` (src/theme/NavbarItem/ComponentTypes.tsx)
// and listed under each menu's `items` in docusaurus.config.ts. It shows the
// section's code and its full name, as the home page's section pickers do. The
// menus themselves are Docusaurus dropdowns, which open on hover. They are for
// desktop: the phone drawer hides them and shows the sections its own way
// (DrawerSections.tsx).

type Props = {
  section: string;
  kind: SectionKind;
  mobile?: boolean;
  onClick?: () => void;
  /** Docusaurus passes these to dropdown items; the link works out its own
   *  active state. */
  isDropdownItem?: boolean;
  activeClassName?: string;
};

export default function SectionLinkNavbarItem({
  section,
  kind,
  mobile = false,
  onClick,
}: Props): React.JSX.Element | null {
  const current = useCurrentSection();
  if (mobile) return null;
  const { code, name, [kind]: to } = examSection(section);
  const active = current.section === section && current.kind === kind;
  return (
    <li>
      <Link
        to={to}
        onClick={onClick}
        aria-current={active ? "page" : undefined}
        className={clsx("dropdown__link", styles.sectionLink, active && styles.sectionLinkActive)}
      >
        <span className={styles.sectionCode}>{code}</span>
        <span className={styles.sectionName}>{name}</span>
      </Link>
    </li>
  );
}
