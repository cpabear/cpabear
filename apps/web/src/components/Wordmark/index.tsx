import React from "react";
import clsx from "clsx";

/** The name as it is set with the logo: one word in capitals, in Archivo
    (.cpab-wordmark in src/css/custom.css). Each place gives its own size. In
    a sentence, and for screen readers, the name is "CPA Bear". */
export default function Wordmark({ className }: { className?: string }): React.JSX.Element {
  return (
    <span
      className={clsx("cpab-wordmark", className)}
      role="img"
      aria-label="CPA Bear"
      translate="no"
    >
      CPABEAR
    </span>
  );
}
