import React from "react";
import type { Props } from "@theme/Admonition/Icon/Info";
import { Info } from "lucide-react";

// Swizzled (ejected) admonition icon: lucide's Info instead of the
// Docusaurus default. Size, stroke, and color come from the admonition
// styles in src/css/custom.css.
export default function AdmonitionIconInfo({
  className,
}: Props): React.JSX.Element {
  return <Info className={className} aria-hidden="true" />;
}
