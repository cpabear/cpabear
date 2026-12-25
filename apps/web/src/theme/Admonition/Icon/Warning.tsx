import React from "react";
import type { Props } from "@theme/Admonition/Icon/Warning";
import { TriangleAlert } from "lucide-react";

// Swizzled (ejected) admonition icon: lucide's TriangleAlert instead of the
// Docusaurus default. Also used by :::caution. Size, stroke, and color come from the admonition
// styles in src/css/custom.css.
export default function AdmonitionIconWarning({
  className,
}: Props): React.JSX.Element {
  return <TriangleAlert className={className} aria-hidden="true" />;
}
