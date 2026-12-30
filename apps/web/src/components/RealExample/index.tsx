import type { ReactNode } from "react";
import Link from "@docusaurus/Link";
import { Building2 } from "lucide-react";

import type { Logo } from "@site/plugins/remark-real-examples";
import InfoTip from "@site/src/components/InfoTip";
import styles from "./styles.module.css";

type Props = {
  title: string;
  /** The logos, as JSON. */
  logos: string;
  /** What tells the example. */
  children: ReactNode;
};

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
 * An example about a real company: a label on a line that fades out, as over a
 * practice question, what the example shows, the companies' logos in a row
 * under it, the paragraphs that tell it, and more space than usual to end it.
 * A chapter writes <RealExample logos="costco" title="..."> around the
 * paragraphs, and plugins/remark-real-examples.ts finds the logos' files,
 * sizes, and owners.
 *
 * Each logo has a note beside it. The paragraphs name each company, so a
 * screen reader skips the logos themselves.
 */
export default function RealExample({ title, logos, children }: Props): ReactNode {
  return (
    <div className={styles.example}>
      <div className={styles.label}>
        <Building2 aria-hidden />
        Real-world example
      </div>
      <div className={styles.title}>{title}</div>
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
            <Note owner={owner} />
          </span>
        ))}
      </div>
      {children}
    </div>
  );
}
