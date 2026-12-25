import React from "react";
import clsx from "clsx";
import { translate } from "@docusaurus/Translate";
import type { Props } from "@theme/AnnouncementBar/CloseButton";
import { X } from "lucide-react";
import styles from "./styles.module.css";

// Swizzled (ejected) close button for the announcement bar. It draws lucide's
// X, like the book's other icons, in place of Docusaurus's heavier cross.
export default function AnnouncementBarCloseButton(
  props: Props,
): React.JSX.Element {
  return (
    <button
      type="button"
      aria-label={translate({
        id: "theme.AnnouncementBar.closeButtonAriaLabel",
        message: "Close",
        description: "The ARIA label for close button of announcement bar",
      })}
      {...props}
      className={clsx("clean-btn close", styles.closeButton, props.className)}
    >
      <X size={16} strokeWidth={2} aria-hidden="true" />
    </button>
  );
}
