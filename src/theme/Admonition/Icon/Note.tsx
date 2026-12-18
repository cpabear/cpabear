import React from "react";
import type { Props } from "@theme/Admonition/Icon/Note";
import { NotebookPen } from "lucide-react";

// Swizzled (ejected) admonition icon: lucide's NotebookPen instead of the
// Docusaurus default. Size, stroke, and color come from the admonition
// styles in src/css/custom.css.
export default function AdmonitionIconNote({
  className,
}: Props): React.JSX.Element {
  return <NotebookPen className={className} aria-hidden="true" />;
}
