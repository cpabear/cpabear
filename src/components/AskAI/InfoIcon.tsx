import React from "react";

/**
 * A bare lowercase "i", with no circle around it, for the info button beside
 * the Ask AI panel's name. Lucide's info icons all sit in a circle or a
 * badge, so this one is drawn here on lucide's 24-unit grid, with round caps
 * and joins: a dot, then a stem with a short flag at its top and a foot, so
 * it reads as an "i" at small sizes.
 */
export default function InfoIcon({
  size = 24,
  strokeWidth = 2,
  className,
}: {
  size?: number | string;
  strokeWidth?: number;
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
      <circle cx="12" cy="5" r="1.6" fill="currentColor" stroke="none" />
      <path d="M9.5 10H12v9.5" />
      <path d="M9 19.5h6" />
    </svg>
  );
}
