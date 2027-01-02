import React, { useId, type ReactNode } from "react";
import { Check } from "lucide-react";
import styles from "./pages.module.css";

export type Picture<T extends string> = {
  id: T;
  name: string;
  about: string;
  Thumbnail: () => ReactNode;
};

/** A choice between two screens, each a small picture with its name: the two
 *  views (views.tsx), on the practice pages and in the exam view's settings. */
export default function PictureChoice<T extends string>({
  options,
  value,
  onChange,
  ...label
}: {
  options: Picture<T>[];
  value: T;
  onChange: (value: T) => void;
  "aria-label"?: string;
  "aria-labelledby"?: string;
}): React.JSX.Element {
  const group = useId();
  return (
    <div className={styles.views} role="radiogroup" {...label}>
      {options.map(({ id, name, about, Thumbnail }) => (
        <label key={id} className={styles.view}>
          <input
            type="radio"
            name={group}
            checked={value === id}
            onChange={() => onChange(id)}
          />
          <span className={styles.thumbnail}>
            <Thumbnail />
            <span className={styles.viewMark} aria-hidden>
              <Check size={14} strokeWidth={3} />
            </span>
          </span>
          <span className={styles.viewName}>{name}</span>
          <span className={styles.viewAbout}>{about}</span>
        </label>
      ))}
    </div>
  );
}
