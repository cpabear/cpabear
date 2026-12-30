import type { CSSProperties, ReactNode } from "react";

import styles from "./styles.module.css";

type Props = {
  src: string;
  /** Its size in ems. */
  wide: string;
  tall: string;
  /** The text beside it. */
  children: ReactNode;
};

/**
 * A picture for decoration, at the right of the text that flows around it. A
 * chapter writes <Picture name="half-bikes" /> over the text, and
 * plugins/remark-pictures.ts finds the file, its size, and the text.
 */
export default function Picture({ src, wide, tall, children }: Props): ReactNode {
  const size = { "--wide": wide, aspectRatio: `${wide} / ${tall}` } as CSSProperties;
  return (
    <div className={styles.beside}>
      <img src={src} alt="" loading="lazy" decoding="async" style={size} />
      {children}
    </div>
  );
}
