import React from "react";
import ThemePill from "@site/src/components/SiteNav/ThemePill";

// Swizzled (ejected) navbar color mode toggle. Docusaurus renders this
// component only in the header of the phone drawer (the desktop navbar's
// swizzled content leaves it out and shows the `custom-themePill` item
// instead), where it is the same light and dark pill as the navbar's
// (src/components/SiteNav/ThemePill.tsx).

export default function NavbarColorModeToggle({ className }: { className?: string }): React.JSX.Element {
  return <ThemePill className={className} />;
}
