import React from "react";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { useThemeConfig } from "@docusaurus/theme-common";
import ThemedImage from "@theme/ThemedImage";
import Wordmark from "@site/src/components/Wordmark";

// The logo bear and the wordmark beside it, in the navbar and at the top of
// the phone drawer. Docusaurus's own takes the name as plain text
// (`navbar.title`), so this one puts the Wordmark in its place. The narrowest
// phones show the bear alone (custom.css), so the link has a label of its own.

export default function NavbarLogo(): React.JSX.Element {
  const { logo } = useThemeConfig().navbar;
  const light = useBaseUrl(logo?.src ?? "");
  const dark = useBaseUrl(logo?.srcDark ?? logo?.src ?? "");
  return (
    <Link to="/" className="navbar__brand" aria-label="CPA Bear">
      {logo && (
        <div className="navbar__logo">
          <ThemedImage
            alt=""
            sources={{ light, dark }}
            width={logo.width}
            height={logo.height}
          />
        </div>
      )}
      <Wordmark className="navbar__title" />
    </Link>
  );
}
