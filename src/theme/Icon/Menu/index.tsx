import React from "react";
import type { Props } from "@theme/Icon/Menu";
import { Menu } from "lucide-react";

// The phone navbar's drawer toggle (the hamburger): lucide's menu icon at
// 20px, the size of the navbar's other icons, in place of Docusaurus's 30px
// one. custom.css makes the toggle a 2rem round button like the others.
export default function IconMenu({
  width = 20,
  height = 20,
  ...restProps
}: Props): React.JSX.Element {
  return (
    <Menu
      width={width}
      height={height}
      strokeWidth={2}
      aria-hidden="true"
      {...restProps}
    />
  );
}
