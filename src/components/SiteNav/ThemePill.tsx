import React from "react";
import clsx from "clsx";
import { useColorMode } from "@docusaurus/theme-common";
import { Moon, Sun } from "lucide-react";
import styles from "./styles.module.css";

/**
 * The light and dark switch, after Dataslope's ThemePillToggle: a gray pill
 * with a faint sun at its left end and a moon at its right, and a round
 * knob that sits on the sun in light mode and slides onto the moon in dark
 * mode, showing the current mode's glyph. The knob's place and glyph follow
 * data-theme on <html>, which Docusaurus sets before the page paints, so
 * they are right from the first frame. Used in the navbar, the phone
 * drawer's header, and the sign-in pages.
 */
export default function ThemePill({ className }: { className?: string }): React.JSX.Element {
  const { colorMode, setColorMode } = useColorMode();
  const dark = colorMode === "dark";
  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Dark mode"
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      className={clsx("cpab-tap", styles.pill, className)}
      onClick={() => setColorMode(dark ? "light" : "dark")}
    >
      <Sun size={13} aria-hidden className={clsx(styles.pillMarker, styles.pillMarkerSun)} />
      <Moon size={13} aria-hidden className={clsx(styles.pillMarker, styles.pillMarkerMoon)} />
      <span className={styles.pillKnob} aria-hidden>
        <Sun size={12} className={styles.pillGlyphSun} />
        <Moon size={12} className={styles.pillGlyphMoon} />
      </span>
    </button>
  );
}
