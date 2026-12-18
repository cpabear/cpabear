import React from "react";

/**
 * The icon on every button that opens or closes the Ask AI panel: a window
 * with a short bar inside its left edge. While the panel is open, the
 * buttons that close it show it flipped, with the bar inside the right edge,
 * where the panel sits. Lucide has no such icon, so it is drawn here on
 * lucide's 24-unit grid, with round caps and joins, to sit beside the lucide
 * icons in the navbar and the panel.
 */
export default function PanelIcon({
  size = 20,
  strokeWidth = 1.8,
  flipped = false,
  className,
}: {
  size?: number | string;
  strokeWidth?: number;
  /** Mirrored left to right: the bar inside the right edge. */
  flipped?: boolean;
  className?: string;
}): React.JSX.Element {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.5" y="4" width="19" height="16" rx="3" />
      {/* The window is centered on the grid, so mirroring it moves only the
          bar, from 7.25 to 24 - 7.25. */}
      <path d={flipped ? "M16.75 9.5v5" : "M7.25 9.5v5"} />
    </svg>
  );
}
