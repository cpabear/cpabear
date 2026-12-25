import React from "react";
import clsx from "clsx";
import styles from "./styles.module.css";

/** An on and off switch, on the practice pages and in the flashcards' dock. A
 *  label names it, around it or by its ID. */
export default function Switch({
  id,
  on,
  onChange,
  disabled = false,
}: {
  id?: string;
  on: boolean;
  onChange: (on: boolean) => void;
  disabled?: boolean;
}): React.JSX.Element {
  return (
    <button
      type="button"
      role="switch"
      id={id}
      className={clsx(styles.switch, "cpab-tap")}
      aria-checked={on}
      disabled={disabled}
      onClick={() => onChange(!on)}
    />
  );
}
