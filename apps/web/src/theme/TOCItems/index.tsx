import React, { useMemo } from "react";
import TOCItems from "@theme-original/TOCItems";
import type { Props } from "@theme/TOCItems";
import { useContents } from "@site/src/components/Practice/contents";
import { markCodes } from "@site/src/components/SectionCode/codes";

// Swizzled (wrapped) links of a page's table of contents, on desktop and on
// phones alike. On a practice set they include the headings that came with its
// chapter's questions (src/components/Practice/contents.ts). A section's code in
// a heading is set in its own typeface, as in the chapter.

export default function TOCItemsWrapper(props: Props): React.JSX.Element {
  const contents = useContents() ?? props.toc;
  const toc = useMemo(
    () => contents.map((item) => ({ ...item, value: markCodes(item.value) })),
    [contents],
  );
  return <TOCItems {...props} toc={toc} />;
}
