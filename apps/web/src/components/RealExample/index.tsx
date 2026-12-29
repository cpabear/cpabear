import type { ReactNode } from "react";
import Link from "@docusaurus/Link";
import clsx from "clsx";

import type { Logo } from "@site/plugins/remark-real-examples";
import InfoTip from "@site/src/components/InfoTip";
import styles from "./styles.module.css";

/**
 * What a company's logo is there for, and what it does not mean. The license
 * page (src/pages/license.md) and videos/logos/README.md say the same, so
 * change them together.
 */
function Note({ owner }: { owner: string }): ReactNode {
  return (
    <InfoTip label={`About this logo: ${owner}`} className={styles.info} popupClassName={styles.note}>
      <strong>{owner}</strong>
      <p>
        This logo is shown for educational purposes only, to identify who the example is about. It
        belongs to its owner, which is not affiliated with CPA Bear and does not sponsor or endorse it.
      </p>
      <Link to="/license#other-companies-names-and-logos">More about these logos</Link>
    </InfoTip>
  );
}

/**
 * The heading of an example about a real company, over the paragraph that tells
 * it: what it is, a short title, and the company's logo. A chapter writes
 * <RealExample logos="costco" title="..." />, and
 * plugins/remark-real-examples.ts finds the logos' files, sizes, and owners.
 *
 * One logo stands beside the title, with its note after the label. Two or more
 * stand in a row under it, each with a note of its own. The paragraph names
 * each company, so a screen reader skips the logos themselves.
 */
export default function RealExample({ title, logos: data }: { title: string; logos: string }): ReactNode {
  const logos = JSON.parse(data) as Logo[];
  const several = logos.length > 1;
  return (
    <div className={clsx(styles.example, several && styles.several)}>
      <div className={styles.logos}>
        {logos.map(({ owner, src, wide, tall }) => (
          <span key={src} className={styles.logo}>
            <img
              src={src}
              alt=""
              loading="lazy"
              decoding="async"
              style={{ width: `${wide}em`, height: `${tall}em` }}
            />
            {several && <Note owner={owner} />}
          </span>
        ))}
      </div>
      <div className={styles.heading}>
        <div className={styles.label}>
          Real-world example
          {!several && <Note owner={logos[0].owner} />}
        </div>
        <div className={styles.title}>{title}</div>
      </div>
    </div>
  );
}
