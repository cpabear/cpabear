import type { ReactNode } from "react";

import type { Logo } from "@site/plugins/remark-logos";
import styles from "./styles.module.css";

/**
 * The logos of the real companies in the example under them. A chapter writes
 * <Logos of="costco, kay-jewelers" />, and plugins/remark-logos.ts finds the
 * files and their sizes. The paragraph names each company, so a screen reader
 * skips them.
 */
export default function Logos({ logos }: { logos: string }): ReactNode {
  return (
    <div className={styles.logos} aria-hidden="true">
      {(JSON.parse(logos) as Logo[]).map(({ src, wide, tall }) => (
        <img
          key={src}
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          style={{ width: `${wide}em`, height: `${tall}em` }}
        />
      ))}
    </div>
  );
}
