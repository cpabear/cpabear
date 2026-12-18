import React from "react";
import type { Props } from "@theme/Icon/Close";
import { X } from "lucide-react";

// Docusaurus's close icon, now used only by the close button in the phone
// navbar's drawer (the announcement bar has its own, in
// src/theme/AnnouncementBar/CloseButton): lucide's X at 20px, the size of
// the menu icon that opens the drawer (src/theme/Icon/Menu), in place of
// Docusaurus's thin 21px cross. custom.css styles the button.
export default function IconClose({
  width = 20,
  height = 20,
  color = "currentColor",
  strokeWidth = 2,
  ...restProps
}: Props): React.JSX.Element {
  return (
    <X
      width={width}
      height={height}
      color={color}
      strokeWidth={strokeWidth}
      aria-hidden="true"
      {...restProps}
    />
  );
}
