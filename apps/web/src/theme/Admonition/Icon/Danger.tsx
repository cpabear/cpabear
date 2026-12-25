import React from "react";
import type { Props } from "@theme/Admonition/Icon/Danger";
import { OctagonAlert } from "lucide-react";

// Swizzled (ejected) admonition icon: lucide's OctagonAlert instead of the
// Docusaurus default. Size, stroke, and color come from the admonition
// styles in src/css/custom.css.
export default function AdmonitionIconDanger({
  className,
}: Props): React.JSX.Element {
  return <OctagonAlert className={className} aria-hidden="true" />;
}
