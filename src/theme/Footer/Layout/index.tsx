import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import ThemedImage from "@theme/ThemedImage";
import { ThemeClassNames, useThemeConfig } from "@docusaurus/theme-common";
import type { Props } from "@theme/Footer/Layout";
import PatternBand from "@site/src/components/PatternBand";
import styles from "./styles.module.css";

// The footer: a band of Tabbied's Mixtape pattern in quiet grays
// (src/components/PatternBand), then three columns on the page background.
// The first holds the logo, with the book's name under it; the other two are
// the link columns from docusaurus.config.ts. All three share one grid, so
// their tops line up.

export default function FooterLayout({ links }: Props): React.JSX.Element {
  const { siteConfig } = useDocusaurusContext();
  const logo = useThemeConfig().footer?.logo;
  const light = useBaseUrl(logo?.src ?? "");
  const dark = useBaseUrl(logo?.srcDark ?? logo?.src ?? "");
  return (
    <footer
      className={clsx(ThemeClassNames.layout.footer.container, "footer", styles.footer)}
    >
      <PatternBand
        pattern="mixtape"
        palette="neutral"
        cell={96}
        rows={3}
        className={styles.band}
      />
      <div className={clsx("container", styles.grid)}>
        <div>
          <Link to="/" className={styles.home}>
            {logo && (
              <ThemedImage className={styles.logo} alt="" sources={{ light, dark }} />
            )}
            {siteConfig.title}
          </Link>
        </div>
        {links}
      </div>
    </footer>
  );
}
