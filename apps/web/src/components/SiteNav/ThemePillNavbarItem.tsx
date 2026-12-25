import React from "react";
import ThemePill from "./ThemePill";
import styles from "./styles.module.css";

/**
 * Navbar item registered as `custom-themePill`: the light and dark switch,
 * before the account control. The phone drawer leaves it out here, since
 * its header shows the same switch (src/theme/Navbar/ColorModeToggle).
 */
export default function ThemePillNavbarItem({ mobile = false }: { mobile?: boolean }): React.JSX.Element | null {
  if (mobile) return null;
  return (
    <div className={styles.navItem}>
      <ThemePill />
    </div>
  );
}
