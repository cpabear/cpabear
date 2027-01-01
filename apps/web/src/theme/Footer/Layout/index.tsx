import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import ThemedImage from "@theme/ThemedImage";
import { ThemeClassNames, useThemeConfig } from "@docusaurus/theme-common";
import type { Props } from "@theme/Footer/Layout";
import { ProviderLogo } from "@site/src/components/Auth/ProviderLogo";
import PatternBand from "@site/src/components/PatternBand";
import Wordmark from "@site/src/components/Wordmark";
import styles from "./styles.module.css";

// The footer: a band of Tabbied's Mixtape pattern in quiet grays
// (src/components/PatternBand), then three columns on the page background.
// The first holds the logo, with the wordmark under it and then an icon for
// each of the project's pages elsewhere; the other two are the link columns
// from docusaurus.config.ts. All three share one grid, so their tops line up.

/** The project's pages elsewhere, each an icon in the text's color. */
const SOCIAL = [
  {
    label: "CPA Bear on GitHub",
    href: "https://github.com/cpabear/cpabear",
    icon: <ProviderLogo provider="github" />,
  },
];

export default function FooterLayout({ links }: Props): React.JSX.Element {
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
            <Wordmark />
          </Link>
          <ul className={styles.social}>
            {SOCIAL.map(({ label, href, icon }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={clsx("cpab-tap", styles.socialLink)}
                  aria-label={label}
                  title={label}
                >
                  {icon}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        {links}
      </div>
    </footer>
  );
}
