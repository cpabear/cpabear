import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { useLocation } from "@docusaurus/router";
import { examSection } from "@site/src/components/sections";
import { useDrawerVariant } from "./DrawerSections";
import styles from "./styles.module.css";

// One exam section in the navbar's Textbook or Practice menu, registered as
// `custom-sectionLink` (src/theme/NavbarItem/ComponentTypes.tsx) and listed
// under each menu's `items` in docusaurus.config.ts. It shows the section's
// code and its full name, as the home page's section pickers do. The menus
// themselves are Docusaurus dropdowns, which open on hover on desktop and
// fold open in the phone drawer, where each section shows its code alone,
// three to a row, and the full name goes to screen readers. The drawer has
// a trial of other designs (DrawerSections.tsx).

type Props = {
  section: string;
  kind: "textbook" | "practice";
  mobile?: boolean;
  onClick?: () => void;
  /** Docusaurus passes these to dropdown items; the link works out its own
   *  active state. */
  isDropdownItem?: boolean;
  activeClassName?: string;
};

export default function SectionLinkNavbarItem({ section, kind, mobile = false, onClick }: Props): React.JSX.Element {
  const { pathname } = useLocation();
  const { code, name, icon: Icon, textbook, practice } = examSection(section);
  // The drawer trial's "icons" design puts each section's icon over its code
  const icons = useDrawerVariant() === "icons" && mobile;
  const to = kind === "textbook" ? textbook : practice;
  const path = pathname.replace(/\/+$/, "");
  // A section's practice page and its chapters' practice sets
  // (/practice/far/assets/inventory) count as its practice.
  const home = kind === "textbook" ? textbook : practice;
  const active = path === home || path.startsWith(`${home}/`);
  return (
    <li className={mobile ? clsx("menu__list-item", styles.drawerSection) : undefined}>
      <Link
        to={to}
        onClick={onClick}
        aria-current={active ? "page" : undefined}
        aria-label={mobile ? `${name} (${code})` : undefined}
        className={clsx(
          mobile ? "menu__link" : "dropdown__link",
          styles.sectionLink,
          active && (mobile ? "menu__link--active" : styles.sectionLinkActive),
          icons && styles.sectionLinkIcon,
        )}
      >
        {icons && <Icon className={styles.sectionIcon} aria-hidden />}
        <span className={styles.sectionCode}>{code}</span>
        {mobile ? null : <span className={styles.sectionName}>{name}</span>}
      </Link>
    </li>
  );
}
