import type { ReactNode } from "react";
import Link from "@docusaurus/Link";

import type { Logo } from "@site/plugins/remark-logos";
import InfoTip from "@site/src/components/InfoTip";
import styles from "./styles.module.css";

/**
 * The logos of the real companies in the example under them. A chapter writes
 * <Logos of="costco, kay-jewelers" />, and plugins/remark-logos.ts finds the
 * files, their sizes, and their owners. The paragraph names each company, so a
 * screen reader skips the logos themselves. Beside each is a note that says
 * what the logo is there for, and what it does not mean. The license page
 * (src/pages/license.md) and videos/logos/README.md say the same, so change
 * them together.
 */
export default function Logos({ logos }: { logos: string }): ReactNode {
  return (
    <div className={styles.logos}>
      {(JSON.parse(logos) as Logo[]).map(({ owner, src, wide, tall }) => (
        <span key={src} className={styles.logo}>
          <img
            src={src}
            alt=""
            loading="lazy"
            decoding="async"
            style={{ width: `${wide}em`, height: `${tall}em` }}
          />
          <InfoTip label={`About this logo: ${owner}`} className={styles.info} popupClassName={styles.note}>
            <strong>{owner}</strong>
            <p>
              This logo is shown for educational purposes only, to identify who the example is about. It
              belongs to its owner, which is not affiliated with CPA Bear and does not sponsor or endorse it.
            </p>
            <Link to="/license#other-companies-names-and-logos">More about these logos</Link>
          </InfoTip>
        </span>
      ))}
    </div>
  );
}
