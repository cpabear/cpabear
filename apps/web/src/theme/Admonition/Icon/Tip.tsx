import React from "react";
import type { Props } from "@theme/Admonition/Icon/Tip";
import { Lightbulb } from "lucide-react";

// Swizzled (ejected) admonition icon: lucide's Lightbulb instead of the
// Docusaurus default. Size, stroke, and color come from the admonition
// styles in src/css/custom.css.
export default function AdmonitionIconTip({
  className,
}: Props): React.JSX.Element {
  return <Lightbulb className={className} aria-hidden="true" />;
}
