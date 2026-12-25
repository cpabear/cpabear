import React, { Fragment, type ReactNode } from "react";
import { splitCodes } from "@cpabear/core/section-codes";

// An exam section's code, always in Archivo Expanded, wherever the site shows
// it (.cpab-code in src/css/custom.css). In the chapters,
// plugins/rehype-section-codes.ts does this.

/** One code: <SectionCode>FAR</SectionCode>. */
export default function SectionCode({ children }: { children: ReactNode }): React.JSX.Element {
  return <span className="cpab-code">{children}</span>;
}

/** A text with every code in it set the same way: "All of FAR and AUD". */
export function withCodes(text: string): ReactNode {
  return (
    splitCodes(text)?.map((piece, i) =>
      piece.code ? (
        <SectionCode key={i}>{piece.text}</SectionCode>
      ) : (
        <Fragment key={i}>{piece.text}</Fragment>
      ),
    ) ?? text
  );
}
