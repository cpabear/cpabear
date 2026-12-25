import React from "react";
import clsx from "clsx";
import Translate from "@docusaurus/Translate";
import TOCItems from "@theme/TOCItems";
import type { Props } from "@theme/TOC";
import { TableOfContents } from "lucide-react";
import styles from "./styles.module.css";

// Swizzled (ejected) desktop table of contents. It adds an "On this page"
// heading with lucide's table-of-contents icon above the links, inside the
// sticky box so the heading stays with them as the page scrolls. The label
// reuses the translation Docusaurus gives the collapsible TOC on phones. The
// list's left border is turned off in styles.module.css.

// Using a custom className
// This prevents TOCInline/TOCCollapsible getting highlighted by mistake
const LINK_CLASS_NAME = "table-of-contents__link toc-highlight";
const LINK_ACTIVE_CLASS_NAME = "table-of-contents__link--active";

export default function TOC({ className, ...props }: Props): React.JSX.Element {
  return (
    <div className={clsx(styles.tableOfContents, "thin-scrollbar", className)}>
      <div className={styles.heading}>
        <TableOfContents
          size={16}
          strokeWidth={2}
          aria-hidden="true"
          className={styles.icon}
        />
        <Translate
          id="theme.TOCCollapsible.toggleButtonLabel"
          description="The label used by the button on the collapsible TOC component"
        >
          On this page
        </Translate>
      </div>
      <TOCItems
        {...props}
        linkClassName={LINK_CLASS_NAME}
        linkActiveClassName={LINK_ACTIVE_CLASS_NAME}
      />
    </div>
  );
}
