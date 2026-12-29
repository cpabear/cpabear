import React, { type ReactNode } from "react";
import { Popover } from "@base-ui/react/popover";
import clsx from "clsx";
import { Info } from "lucide-react";
import styles from "./styles.module.css";

/**
 * A small "i" beside a name, with a short note in a popover, for the Ask AI
 * panel, the practice pages' options, and the companies' logos in the
 * chapters. The note opens on hover, and on a click or a tap, so it is there
 * without a mouse too.
 */
export default function InfoTip({
  label,
  className,
  popupClassName,
  children,
}: {
  /** What the note is about, for screen readers. */
  label: string;
  className?: string;
  popupClassName?: string;
  children: ReactNode;
}): React.JSX.Element {
  return (
    <Popover.Root>
      <Popover.Trigger
        className={clsx(styles.button, "cpab-tap", className)}
        aria-label={label}
        openOnHover
        delay={150}
      >
        <Info aria-hidden />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner
          className={styles.positioner}
          side="bottom"
          align="start"
          sideOffset={6}
          collisionPadding={12}
        >
          <Popover.Popup className={clsx(styles.popup, popupClassName)}>{children}</Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
