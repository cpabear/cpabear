import React from "react";
import { useAskSide } from "./side";

/**
 * The icon on every button that opens or closes the Ask AI panel: a window
 * with a short bar inside one edge. While the panel is open, the bar is on
 * the side the panel sits on, the right unless the reader moved it (side.ts),
 * and otherwise on the other. Lucide has no such icon, so it is drawn here on
 * lucide's 24-unit grid, with round caps and joins, to sit beside the lucide
 * icons in the navbar and the panel.
 */
export default function PanelIcon({
  size = 20,
  strokeWidth = 1.8,
  open,
  className,
}: {
  size?: number | string;
  strokeWidth?: number;
  /** Whether the panel is open. */
  open: boolean;
  className?: string;
}): React.JSX.Element {
  const onRight = useAskSide() === "right" ? open : !open;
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
      <path d={onRight ? "M16.75 9.5v5" : "M7.25 9.5v5"} />
    </svg>
  );
}
